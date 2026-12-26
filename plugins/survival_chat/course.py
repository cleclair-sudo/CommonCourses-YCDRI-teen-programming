from core.plugin_base import CoursePlugin


class SurvivalChatPlugin(CoursePlugin):
    def get_id(self):
        return 'survival_chat'

    def get_name(self):
        return 'Survival Chat'

    def get_games(self):
        return {'/game/survival-chat': 'survival/survival.html'}

    def get_course(self):
        return {
            'id': 'survival_chat',
            'title': 'Survival Chat',
            'subtitle': 'You survived the zombies. Who is on your team?',
            'description': 'Explore a Roblox-style survival game and a branching chat about online trust, personal information, boundaries, and getting help.',
            'color': '#800020',
            'icon': '\U0001f3ae',
            'modules': [
                {
                    'id': 'survival_chat_path',
                    'title': 'Behind the Avatar',
                    'content': 'Explore an endless zombie chase with skibidi: find fuel, restore power, and call for rescue on randomized routes. Getting tagged respawns you. Choose your replies as the story moves from game chat to Instagram.',
                    'activity_type': 'game',
                    'game_url': '/game/survival-chat',
                    'button_text': 'Join the Game'
                }
            ]
        }
