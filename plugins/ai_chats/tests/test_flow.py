import json
import unittest
from pathlib import Path


GAME = Path(__file__).resolve().parents[1] / 'games' / 'chat'
DATA = json.loads((GAME / 'story.json').read_text(encoding='utf-8'))
SCENES = DATA['scenes']


class AIChatsFlowTests(unittest.TestCase):
    def walk(self, choices):
        scene_id = 'start'
        visited = [scene_id]
        for index in choices:
            scene_id = SCENES[scene_id]['choices'][index]['next']
            visited.append(scene_id)
        return scene_id, visited

    def test_all_arrows_and_previews_have_real_destinations(self):
        for scene_id, scene in SCENES.items():
            with self.subTest(scene=scene_id):
                choices = scene.get('choices', [])
                if scene.get('ending'):
                    self.assertFalse(choices)
                    self.assertTrue(scene.get('detail'))
                    self.assertTrue(scene.get('feedback'))
                else:
                    self.assertTrue(choices)
                for choice in choices:
                    self.assertIn(choice['next'], SCENES)
                if 'preview' in scene:
                    self.assertIn(scene['preview'], DATA['previews'])
                if 'image' in scene:
                    self.assertTrue((GAME / scene['image']).is_file())
                    self.assertTrue(scene.get('imageAlt'))

    def test_no_unreachable_scenes_or_trapped_branches(self):
        reachable = set()
        pending = ['start']
        while pending:
            scene_id = pending.pop()
            if scene_id in reachable:
                continue
            reachable.add(scene_id)
            pending.extend(choice['next'] for choice in SCENES[scene_id].get('choices', []))
        self.assertEqual(reachable, set(SCENES))

        can_finish = {key for key, scene in SCENES.items() if scene.get('ending')}
        while True:
            previous = len(can_finish)
            can_finish.update(
                key for key, scene in SCENES.items()
                if any(choice['next'] in can_finish for choice in scene.get('choices', []))
            )
            if len(can_finish) == previous:
                break
        self.assertEqual(can_finish, set(SCENES))

    def test_both_tv_choices_rejoin_before_the_crush_conversation(self):
        for partner in (0, 1):
            with self.subTest(partner=partner):
                destination, visited = self.walk([partner, 0, 0])
                self.assertEqual(destination, 'crush_chat')
                self.assertEqual(visited[-2], 'rewrite_result')

    def test_pdf_paths_keep_truth_timing_and_consequences_separate(self):
        opening = [0, 0, 0, 0, 0]
        cases = [
            ('DM, first-question honesty, public correction', [0, 0, 0], 'early_public'),
            ('Joke, first-question honesty, shared reply', [1, 0, 2], 'collaborative_reply'),
            ('Ignore, then tell the truth, then wait', [2, 0, 1], 'honest_wait'),
            ('DM, retract the first lie, public correction', [0, 1, 0, 0], 'early_public'),
            ('Joke, retract the first lie, shared reply', [1, 1, 0, 2], 'collaborative_reply'),
            ('Ignore until the relationship is affected, then confess', [2, 1, 2], 'late_private'),
            ('DM, deny, wait, wait, public confession', [0, 1, 2, 1, 0], 'late_public'),
            ('DM, deny, defend, wait, keep waiting', [0, 1, 1, 0, 1, 2], 'exposed_waiting'),
            ('Joke, deny, cover story, wait, fabricate more', [1, 1, 1, 0, 1, 2, 0], 'exposed_fabrication'),
            ('Joke, deny, ignore, meddle, like shipping comments', [1, 1, 2, 0, 3], 'liked_comments'),
            ('Ignore, keep quiet, meddle, keep waiting', [2, 1, 0, 2], 'exposed_meddling')
        ]
        for title, choices, expected in cases:
            with self.subTest(path=title):
                destination, _ = self.walk(opening + choices)
                self.assertEqual(destination, expected)
                self.assertTrue(SCENES[destination]['ending'])

    def test_drama_detours_return_to_the_same_decision_not_a_shared_menu(self):
        detours = set()
        for source_id, source in SCENES.items():
            for choice in source.get('choices', []):
                target_id = choice['next']
                target = SCENES[target_id]
                if target['kind'] != 'feedback':
                    continue
                with self.subTest(source=source_id, detour=target_id):
                    self.assertNotIn(target_id, detours)
                    detours.add(target_id)
                    self.assertFalse(target.get('ending', False))
                    self.assertEqual(len(target['choices']), 1)
                    self.assertEqual(target['choices'][0]['next'], source_id)
        self.assertTrue(detours)

    def test_simulated_replies_match_the_selected_actions(self):
        examples = [
            ('posted', 'amiyah', 'Amiyah', 'Why would you send our fake texts'),
            ('amiyah', 'dm_repost', 'Drama of SMS', "Please take this down. This doesn't sound"),
            ('amiyah', 'joke_reply', 'Instagram comments', 'Dancing with the Stars'),
            ('dm_repost', 'dm_denial', 'Samantha', 'just trying to defend you'),
        ]
        for scene_id, destination, recipient, text in examples:
            with self.subTest(scene=scene_id, destination=destination):
                choice = next(choice for choice in SCENES[scene_id]['choices']
                              if choice['next'] == destination)
                self.assertEqual(choice['to'], recipient)
                self.assertIn(text, choice['reply'])
        ignore = next(choice for choice in SCENES['amiyah']['choices']
                      if choice['next'] == 'ignore_panic')
        self.assertNotIn('reply', ignore)

    def test_amiyah_reacts_in_her_own_thread_before_the_crush_suggestion(self):
        for partner in ('elijah', 'theodore'):
            with self.subTest(partner=partner):
                preview = DATA['previews'][partner]
                self.assertFalse(preview['detail'])
                self.assertNotIn('Amiyah', [message['from'] for message in preview['messages']])
        scene = SCENES['rewrite_result']
        self.assertEqual(scene['kind'], 'messages')
        self.assertIn('AMIYAH', scene['tag'])
        messages = scene['openingMessages'] + scene['messages']
        self.assertEqual(messages[0], {
            'from': 'Amiyah', 'text': 'Parker would SO not say that'
        })
        self.assertEqual(messages[1], {
            'from': 'Amiyah',
            'text': 'Okay but imagine it writing a conversation with your actual crush.'
        })
        self.assertEqual(scene['choices'][0]['to'], 'AI chat')
        self.assertFalse(any('image' in scene for scene in SCENES.values()))

    def test_reposted_dm_matches_the_message_sent_from_jessicas_account(self):
        request = next(choice for choice in SCENES['amiyah']['choices']
                       if choice['next'] == 'dm_repost')
        post = SCENES['dm_repost']['post']
        self.assertEqual(post['messages'], [{
            'from': 'Jessica.Marie', 'text': request['reply']
        }])
        self.assertFalse(post['notice'])
        self.assertEqual(SCENES['exposed_fabrication']['app'], 'messages')
        self.assertEqual(SCENES['exposed_fabrication']['messages'][0]['from'], 'Samantha')

    def test_classmate_handles_are_shared_by_all_of_their_comments(self):
        used = set()
        for scene in SCENES.values():
            for comment in scene.get('post', {}).get('comments', []):
                sender = comment['from']
                if sender.startswith('classmate.'):
                    self.assertIn(sender, DATA['handles'])
                    self.assertNotEqual(DATA['handles'][sender], sender)
                    used.add(sender)
        self.assertEqual(used, set(DATA['handles']))


if __name__ == '__main__':
    unittest.main()
