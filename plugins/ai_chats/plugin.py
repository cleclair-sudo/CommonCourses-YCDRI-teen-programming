import json
from pathlib import Path

from flask import request


def init_app(app, store, loader):
    path = Path(__file__).parent / 'games' / 'chat' / 'story.json'
    story = json.loads(path.read_text(encoding='utf-8'))

    @app.context_processor
    def ai_chats_context():
        if request.blueprint != 'ai_chats':
            return {}
        return {'ai_chats_story': story}
