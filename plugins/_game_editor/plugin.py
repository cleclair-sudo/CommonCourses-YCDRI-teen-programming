from plugins._game_editor.run import make_editor


def init_app(app, store, loader):
    app.register_blueprint(make_editor(store, loader))
