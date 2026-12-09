from core.plugin_base import CoursePlugin


class CyberbullyingWebsPlugin(CoursePlugin):
    def get_id(self):
        return 'cyberbullying_webs'

    def get_name(self):
        return 'Cyberbullying Webs'

    def get_version(self):
        return '1.0.0'

    def get_games(self):
        return {'/game/cyberbullying-webs': 'instagram/instagram.html'}

    def get_course(self):
        return {
            'id': 'cyberbullying_webs',
            'title': 'Cyberbullying Webs',
            'subtitle': 'Support a friend without escalating online harm',
            'description': 'Help Kennedy respond to relationship worries, separate evidence from assumptions, and consider the impact of public accusations.',
            'color': '#7B5C9E',
            'icon': '📱',
            'modules': [
                {
                    'id': 'cheating_boyfriend',
                    'title': 'Cheating Boyfriend',
                    'content': 'Use the Instagram-style simulation to choose how you support Kennedy as the situation unfolds.',
                    'activity_type': 'game',
                    'game_url': '/game/cyberbullying-webs',
                    'button_text': 'Open Instagram'
                }
            ]
        }
