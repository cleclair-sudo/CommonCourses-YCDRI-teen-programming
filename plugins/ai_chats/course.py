from core.plugin_base import CoursePlugin


class AIChatsPlugin(CoursePlugin):
    def get_id(self):
        return 'ai_chats'

    def get_name(self):
        return 'AI Chats'

    def get_games(self):
        return {'/game/ai-chats': 'chat/chat.html'}

    def get_course(self):
        return {
            'id': 'ai_chats',
            'title': 'AI Chats',
            'subtitle': 'A made-up conversation. Real consequences.',
            'description': 'A funny AI rewrite becomes a fake conversation with your crush. When it reaches a school gossip account, choose how to respond, tell the truth, and respect the person affected.',
            'color': '#42685B',
            'icon': '\U0001f4ac',
            'modules': [
                {
                    'id': 'ai_chat_simulation',
                    'title': 'AI Chats',
                    'content': 'Move between a fictional AI chat, messages, and a social feed. Read each situation, explore the prewritten conversations, and choose what happens next. No real AI service or social account is used.',
                    'activity_type': 'game',
                    'game_url': '/game/ai-chats',
                    'button_text': 'Open AI Chats'
                }
            ]
        }
