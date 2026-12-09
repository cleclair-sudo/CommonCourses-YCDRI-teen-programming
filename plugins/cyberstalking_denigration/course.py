from core.plugin_base import CoursePlugin


class CyberstalkingDenigrationPlugin(CoursePlugin):
    def get_id(self):
        return 'cyberstalking_denigration'

    def get_name(self):
        return 'Cyberstalking and Denigration'

    def get_version(self):
        return '1.0.0'

    def get_games(self):
        return {'/game/cyberstalking-phone': 'cyberstalking/phone.html'}

    def get_course(self):
        return {
            'id': 'cyberstalking_denigration',
            'title': 'Cyberstalking and Denigration',
            'subtitle': 'When a trend turns into pressure',
            'description': 'A creator keeps asking a star to join a trend, even after she says no. See how your likes, comments, and reposts can change what happens.',
            'color': '#800020',
            'icon': '📱',
            'modules': [
                {
                    'id': 'creator_series_path',
                    'title': 'When the Trend Keeps Going',
                    'content': 'Use the feed controls to choose what you do as the creator keeps posting.',
                    'activity_type': 'game',
                    'game_url': '/game/cyberstalking-phone',
                    'button_text': 'Open the Feed'
                }
            ]
        }
