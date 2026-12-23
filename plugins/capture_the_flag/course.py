from core.plugin_base import CoursePlugin


class CaptureTheFlagPlugin(CoursePlugin):
    def get_id(self):
        return 'capture_the_flag'

    def get_name(self):
        return 'Capture the Flag: Play Your Way'

    def get_games(self):
        return {'/game/capture-the-flag': 'arena/arena.html'}

    def get_course(self):
        return {
            'id': 'capture_the_flag',
            'title': 'Capture the Flag: Play Your Way',
            'subtitle': 'Win the flag. Keep your boundaries.',
            'description': 'Play a block-world capture-the-flag game while navigating trash talk, team pile-ons, and griefing. Practice setting boundaries, blocking, reporting, and leaving an uncomfortable game.',
            'color': '#800020',
            'icon': '\U0001f3c1',
            'modules': [
                {
                    'id': 'play_your_way',
                    'title': 'More Than a Game',
                    'content': 'Follow the griefing and harassing story from Cyberbullying Webs (7). The current situation appears above your response options at the bottom of the game. Hover over an option or focus it to read the reason for choosing it. Includes descriptions of harassment; you can leave and get help at any time.',
                    'activity_type': 'game',
                    'game_url': '/game/capture-the-flag',
                    'button_text': 'Enter the Arena'
                }
            ]
        }
