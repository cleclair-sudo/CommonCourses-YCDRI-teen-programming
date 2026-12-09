from core.plugin_base import CoursePlugin


class FunnyPhotoPlugin(CoursePlugin):
    def get_id(self):
        return 'funny_photo'

    def get_name(self):
        return 'The Funny Photo'

    def get_games(self):
        return {'/game/funny-photo': 'messages/messages.html'}

    def get_course(self):
        return {
            'id': 'funny_photo',
            'title': 'The Funny Photo',
            'subtitle': 'A picture travels further than you meant it to.',
            'description': 'A private photo turns into a group-chat joke. Choose what to text, and see what happens when someone shares it again.',
            'color': '#800020',
            'icon': '📱',
            'modules': [
                {
                    'id': 'text_simulation',
                    'title': 'The Funny Photo',
                    'content': 'Read the texts and choose from the preloaded replies. You can try a different path after the conversation ends.',
                    'activity_type': 'game',
                    'game_url': '/game/funny-photo',
                    'button_text': 'Open Messages'
                }
            ]
        }
