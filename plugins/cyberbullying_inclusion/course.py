from core.plugin_base import CoursePlugin


class CyberbullyingInclusionPlugin(CoursePlugin):
    def get_id(self):
        return 'cyberbullying_inclusion'

    def get_name(self):
        return 'Cyberbullying Webs: Including Jordan'

    def get_version(self):
        return '1.0.0'

    def get_games(self):
        return {'/game/including-jordan': 'inclusion/inclusion.html'}

    def get_course(self):
        return {
            'id': 'cyberbullying_inclusion',
            'title': 'Cyberbullying Webs: Including Jordan',
            'subtitle': 'Make room for everyone in the conversation',
            'description': 'Follow a soccer team through a group chat and decide how to include a teammate who cannot use Instagram.',
            'color': '#76519a',
            'icon': '⚽',
            'modules': [
                {
                    'id': 'including_jordan',
                    'title': 'Including Jordan',
                    'content': 'Explore how jokes and shared videos can leave a teammate out, and decide what to do next.',
                    'activity_type': 'game',
                    'game_url': '/game/including-jordan',
                    'button_text': 'Start the story'
                }
            ]
        }
