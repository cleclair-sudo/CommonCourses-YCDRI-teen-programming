import argparse
import json
import os
from pathlib import Path
from threading import Lock

from flask import Blueprint, Response, abort, jsonify, render_template, request, session


ROOT = Path(__file__).resolve().parents[2]
TEXT_FILE = ROOT / 'data' / 'game-text.json'
lock = Lock()


def read_text():
    if not TEXT_FILE.exists():
        return {}
    with TEXT_FILE.open(encoding='utf-8') as file:
        return json.load(file)


def save_text(plugin_id, game_id, texts):
    with lock:
        data = read_text()
        games = data.setdefault(plugin_id, {})
        if texts:
            games[game_id] = texts
        else:
            games.pop(game_id, None)
        if not games:
            data.pop(plugin_id, None)
        TEXT_FILE.parent.mkdir(parents=True, exist_ok=True)
        temp = TEXT_FILE.with_suffix('.tmp')
        with temp.open('w', encoding='utf-8') as file:
            json.dump(data, file, indent=2, ensure_ascii=False)
        os.replace(temp, TEXT_FILE)


def game_list(loader, plugin_id):
    plugin = loader.get_plugin(plugin_id)
    if not plugin:
        abort(404)
    course = loader.get_course(plugin_id)
    return [{
        'plugin_id': plugin_id,
        'plugin_name': course['title'],
        'game_id': template.rsplit('/', 1)[-1].rsplit('.', 1)[0],
        'url': url,
    } for url, template in plugin.get_games().items()]


def make_editor(store, loader):
    bp = Blueprint(
        'plugin_game_editor', __name__,
        template_folder='templates', static_folder='static',
        static_url_path='/game-editor/static'
    )

    @bp.app_context_processor
    def editor_context():
        return {'game_editor_enabled': True}

    @bp.route('/course/<plugin_id>/editor')
    def editor(plugin_id):
        games = game_list(loader, plugin_id)
        if not games:
            abort(404)
        if session.get('admin') != store.username():
            return render_template('game-editor-login.html', course=loader.get_course(plugin_id))
        return render_template(
            'game-text.html', games=games, course=loader.get_course(plugin_id),
            username=store.username()
        )

    @bp.route('/course/<plugin_id>/editor/text.js')
    def text_script(plugin_id):
        game_list(loader, plugin_id)
        with lock:
            texts = read_text().get(plugin_id, {})
        content = 'window.commonCourseGameTextOverrides = ' + json.dumps(texts, ensure_ascii=True) + ';'
        response = Response(content, mimetype='application/javascript')
        response.headers['Cache-Control'] = 'no-store'
        return response

    @bp.route('/course/<plugin_id>/editor/text/<game_id>', methods=['PUT', 'DELETE'])
    def edit_text(plugin_id, game_id):
        if session.get('admin') != store.username():
            return jsonify({'error': 'login required'}), 401
        if game_id not in {game['game_id'] for game in game_list(loader, plugin_id)}:
            abort(404)
        if request.method == 'DELETE':
            save_text(plugin_id, game_id, {})
            return jsonify({'ok': True})
        if not request.is_json:
            return jsonify({'error': 'json only'}), 415
        data = request.get_json()
        if not isinstance(data, dict) or not isinstance(data.get('texts'), dict):
            return jsonify({'error': 'texts must be an object'}), 400
        texts = data['texts']
        if len(texts) > 5000:
            return jsonify({'error': 'too many text entries'}), 400
        for key, value in texts.items():
            if not isinstance(key, str) or not isinstance(value, str) or len(value) > 20000:
                return jsonify({'error': 'invalid text entry'}), 400
            try:
                path = json.loads(key)
            except json.JSONDecodeError:
                return jsonify({'error': 'invalid text path'}), 400
            if not isinstance(path, list) or not path or any(
                not isinstance(part, (str, int)) or isinstance(part, bool) for part in path
            ):
                return jsonify({'error': 'invalid text path'}), 400
        save_text(plugin_id, game_id, texts)
        return jsonify({'ok': True})

    return bp


def main():
    parser = argparse.ArgumentParser(description='Run CommonCourse with plugin game editors')
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=5000)
    args = parser.parse_args()

    import app as commoncourse

    commoncourse.app.register_blueprint(make_editor(commoncourse.store, commoncourse.loader))
    commoncourse.app.run(host=args.host, port=args.port, debug=False, use_reloader=False)


if __name__ == '__main__':
    main()
