from hashlib import sha256
from pathlib import Path

from flask import Blueprint, request


def source_version(folder, version, shared):
    digest = sha256()
    files = [folder / 'course.py', *sorted((folder / 'games').rglob('*')), *shared]
    for path in files:
        if not path.is_file() or '__pycache__' in path.parts:
            continue
        digest.update(path.relative_to(folder.parent).as_posix().encode('utf-8'))
        digest.update(path.read_bytes())
    return f'{version}-{digest.hexdigest()[:8]}'


def init_app(app, store, loader):
    folder = Path(__file__).parent
    app.register_blueprint(Blueprint(
        'plugin_game_versions', __name__,
        template_folder='templates', static_folder='static',
        static_url_path='/game-versions/static', root_path=str(folder)
    ))
    shared = [
        *sorted(folder.rglob('*')),
        loader.dir / '_game_editor' / 'static' / 'game-text.js'
    ]
    versions = {
        plugin_id: source_version(loader.dir / plugin_id, plugin.get_version(), shared)
        for plugin_id, plugin in loader.get_all_plugins().items()
        if plugin.get_games()
    }

    @app.context_processor
    def game_version_context():
        if request.blueprint not in versions:
            return {}
        return {'game_version': versions[request.blueprint]}
