# Plugin System Documentation

This education platform uses a plugin system to load courses. Any course can be added by creating a new plugin!

## Creating a New Course Plugin

### 1. Create a Plugin Folder

Copy `plugins/_template/` to a new folder like `plugins/my_course/`. The loader picks up any `plugins/<name>/course.py` (folders starting with `_` are ignored).

```
plugins/my_course/
├── course.py          # required - the course data
└── games/             # optional - html/js/css for any games
```

Everything in `core/` is the built-in platform - you shouldn't need to touch it.

### 2. Extend CoursePlugin

```python
from core.plugin_base import CoursePlugin


class MyCoursPlugin(CoursePlugin):
    
    def get_id(self):
        """Return a unique course ID (lowercase, with underscores)"""
        return 'my_course'
    
    def get_name(self):
        """Return a human-readable plugin name"""
        return 'My Awesome Course'
    
    def get_version(self):
        """Optional: Return plugin version"""
        return '1.0.0'
    
    def get_course(self):
        """Return the full course data structure"""
        return {
            'id': 'my_course',
            'title': 'My Awesome Course',
            'subtitle': 'Learn something cool',
            'description': 'A longer description of what students will learn',
            'color': '#800020',  # Hex color for the course card
            'icon': '🚀',        # Emoji icon
            'modules': [
                {
                    'id': 'module_1',
                    'title': 'Module Title',
                    'content': 'Content/description of the module',
                    'activity_type': 'scenario',  # or 'resource_simulator'
                    'question': 'The question to ask',
                    'options': [
                        {
                            'text': 'Option 1',
                            'correct': True,
                            'explanation': 'Why this is correct'
                        },
                        {
                            'text': 'Option 2',
                            'correct': False,
                            'explanation': 'Why this is incorrect'
                        }
                    ]
                }
                # Add more modules...
            ]
        }
    
    def on_module_complete(self, user_id, module_id, answers):
        """
        Optional hook - called when a user completes a module
        Use this for custom scoring, achievements, analytics, etc.
        """
        print(f"User {user_id} completed {module_id}")
```

### 3. Activity Types

#### Scenario (Multiple Choice)
```python
{
    'id': 'module_1',
    'title': 'Module Title',
    'content': 'Content text',
    'activity_type': 'scenario',
    'question': 'The question?',
    'options': [
        {'text': 'Answer 1', 'correct': True, 'explanation': 'Why'},
        {'text': 'Answer 2', 'correct': False, 'explanation': 'Why'},
    ]
}
```

#### Resource Simulator
See `plugins/using_ai_safely/course.py` for a full example. This is for interactive simulations with resources and feedback.

#### Game (own page)
Put the game's files in `plugins/my_course/games/<game>/` and tell the loader which URL to serve:

```python
def get_games(self):
    return {'/game/my_game': 'my_game/my_game.html'}
```

The module just links to it with `'activity_type': 'game'` and `'game_url': '/game/my_game'`. Inside the html, load your own js/css with `url_for('.static', filename='my_game/my_game.js')` - the `.` means "this plugin's folder". See `plugins/using_ai_safely/games/mayor/` for the city sim.

### 4. That's It!

Once your folder is in `plugins/`, it will automatically load when the app starts. The course will appear on the homepage and be available via the API.

## Plugin Hooks

### `on_module_complete(user_id, module_id, answers)`
Called when a user finishes a module. Override to:
- Calculate scores
- Award badges/achievements
- Log analytics
- Trigger notifications
- Update leaderboards

## Best Practices

1. **Use clear IDs**: Use lowercase with underscores (e.g., `critical_thinking`, `python_basics`)
2. **Choose colors wisely**: Make sure text will be readable on your chosen background
3. **Write explanations**: Every option should have a clear explanation of why it's right/wrong
4. **Test locally**: Run the app and verify your course appears and works
5. **Keep content concise**: Each module should focus on one concept
6. **Use emojis**: Visual icons help students quickly identify courses

## Examples

### McArthur Library colors

The shared base template loads `core/static/css/library.css` after page and plugin styles. It supplies the maroon (`#800020`), rose, and warm-neutral palette for course pages and all game interfaces, including buttons, timelines, message replies, and focus states. The included plugins and new-course template use the same maroon course color. Light and dark themes remain supported; safety outcomes and recognizable simulated app details keep their meaningful colors. Logos have not been added.

### Included plugins

See the included courses for examples:
- `plugins/capture_the_flag/` - **Capture the Flag: Play Your Way**, a standalone block-world game based on the griefing and harassing flowchart in **Cyberbullying Webs (7)**. Launch at `/game/capture-the-flag` or from its new course card after restarting the app. Use WASD/arrows or hold the direction buttons to take the red flag back to the blue base. Red players can tag you in red territory; jail automatically releases after four seconds, and teammates can rescue you. Focus the arena and press Space near a jailed teammate to rescue them. The story covers the 1 v 1, team pile-on, rescue/ambush, repeated griefing, escalation, and next-day paths.

  The opening is a real, playable round: the first capture determines its winner, with no preset loss or premature rematch prompt. The scoreboard's round-end event triggers the matching result scene and pauses for **Play again**. @Bluemymind says **gg** only after the learner actually wins that opening round; a red win gets a separate, non-congratulatory response. Winning is not required: either result continues the program, and **Leave & get help** remains available throughout. Later narration does not claim that the learner has never won, concede a lead that may not exist, or invent a next-day team victory. Every actual round result is recorded in History.

  The game fills the viewport, with no external chat column or permanent sidebar. Player messages appear one at a time in speaker-labeled speech bubbles above the matching avatar, including the learner's own replies. Fictional server messages appear inside the arena without a speech tail; gameplay notices stay at the top. Response buttons overlay the bottom of the arena itself, immediately above the blue situation/notes panel, rather than appearing inside that panel. The response overlay scrolls internally on smaller screens and hides while the conversation is advancing. The match automatically pauses whenever story choices are ready: movement, bots, tags, scores, jail timers, and spawn protection all stop until a choice is selected. Choosing an ordinary response clears held movement and resumes the match for at least 3.5 seconds before the next situation, unless the learner has already left the match. Leaving, blocking, reporting, and finishing take effect immediately without a gameplay delay. A later choice pauses the match again. Opening History or hiding the page never overrides a reply pause or a deliberate break.

  Situation text and notes stay in the compact blue panel below the arena. **Notes & controls** expands the current learning note and instructions, while **History** opens a paused, newest-first record of reached messages, choices, situations, and feedback. Consecutive incoming messages advance automatically after a reading delay, but story choices wait indefinitely for the learner. Conversation timers pause while History is open or the page is hidden, and are cleared when leaving, restarting, or finishing.

  Matches use skilled opponents rather than slow roaming targets: bots navigate around the same walls as the learner, periodically predict movement, defend their territory, and attempt flag runs. Team mode is 3 v 3, with a red runner and two defenders; blue teammates defend, escort, and attempt rescues. The duel opponent switches between offense and nearby threats. Normal movement is 5 units/second for the learner, 5.1 for the duel opponent, 4.8 for red team players, and 4.25 for blue teammates; both flag carriers slow to 4.1. Tags require both players to be in the defending team's territory. Respawns have 1.5 seconds of mutual no-tag protection, labeled **SAFE**, and each capture resets positions and returns both flags without resetting the story or score. Difficulty never gates course completion or the safety choices.

  Opponent difficulty comes from tactics, not further speed increases. Red players use risk-weighted routes in blue territory and compare possible steering directions against predicted tagging threats, rather than running straight into the learner. Interceptions estimate a meeting point using observed movement and the existing speeds; predictions stop at walls. The duel opponent guards the midfield approach instead of being easily lured across the boundary. Team defenders prioritize a stolen flag, briefly retain chase assignments to avoid swapping roles every frame, and split between pursuit and cutting off the route home. Nearby threats trigger more frequent decisions without changing movement speeds, tag range, respawn protection, or controls.

  **Leave & get help** is always available. Blocking hides fictional players and their chat in this page, while the private timeline preserves reached learning material. Reporting is explicitly local practice, not a real report. Learning notes clarify that real blocking is not a guarantee of server separation, moderation takes time, and harassment is never the learner's fault. Slurs and self-harm-directed messages are described rather than reproduced. Endings save only course/module completion through the existing progress API, with an explicit error and retry on failure; movement, messages, and choices remain in page memory. Restarting clears the practice session but retains saved completion. The plugin has no dependency on other plugins, external assets, Roblox accounts, multiplayer services, or additional packages.
- `plugins/disabling_ai/course.py` - Basic scenario-based course
- `plugins/disabling_ai/course.py` - Multi-module scenario course
- `plugins/using_ai_safely/course.py` - Advanced, with the data center city sim game
- `plugins/cyberstalking_denigration/` - Social-feed simulation about a creator pressuring a celebrity after she says no; making your own trend video leads through classmates' comments, a repost, and a friend-advice scene where the comment choice is available in the phone's comments panel. Scenes with only a scroll choice automatically play a short feed of local stock photos. PDF-marked "bring back to options" outcomes require a return to the choices on first visit; revisiting the same outcome shows the normal ending controls.
- `plugins/survival_chat/` - **Survival Chat**, based on the "Creepy adult talking to minor in chat room" diagram in Cyberbullying Webs (5). Launch at `/game/survival-chat`. A large, isometric Roblox-style arena sits beside a narrow, newest-first timeline on the far left. The page fits within the viewport: the arena/phone and reply controls stay on screen, while the timeline, context, replies, and phone content can scroll internally. On smaller screens, **Timeline** opens a drawer instead of extending the page below the game. Focus the arena to move with WASD/arrow keys, tap open ground, or hold the on-screen direction buttons. Collect five supply crates and reach the blue extraction pad to start another round; roaming zombies return you to camp without losing supplies or story progress. Your fictional teammate moves around too, and both players' game-chat replies appear in large, high-contrast overhead bubbles with speaker labels. The conversation remains playable without completing a round.

  Characters use larger block models with perspective-aligned eyes, brows and smiles, separate shoes/soles, collars, and layered clothing. The learner starts in a library hoodie, bright sneakers, and a propeller cap, with a maroon silhouette outline and name badge distinguishing them from the teammate and zombies. **Change look**, at the top right of the arena HUD, opens a live-preview appearance editor with independent **he/him**, **she/her**, and **they/them** pronouns, five hairstyles (including bald), hair colors, outfits, silly hats, and skin tones. Pronouns appear on the learner's name badge and do not restrict hair, clothing, or story paths. Avatar references in replies use neutral wording rather than assuming pronouns from appearance. **Surprise me** randomizes clothing and headwear without changing pronouns, hair, or skin tone. Changes apply immediately and survive rounds and story restarts within the page; reloading restores the default look. Movement and story timers pause while the editor is open; **Back to game** or Escape closes it. WASD/arrow keys work throughout the game view, including after clicking a reply, without refocusing the canvas. Movement shortcuts do not capture typing, modified shortcuts, timeline navigation, dialogs, or the simulated phone view.

  The story covers age/account questions, avatar assumptions, family and location disclosures, gifts, repeated requests for a number, a studio post, cross-platform threats, selfie excuses, and meeting requests. Choosing a prefab reply automatically sends it and advances the story after a short reading delay; consecutive incoming messages also arrive automatically, without **Continue** or **Next message** buttons. The story waits indefinitely for the learner to choose a reply. Timers pause when the page is hidden, the appearance editor is open, or the small-screen timeline drawer is open, and are cleared on restart or ending. The latest learning note remains available in the context panel, and the timeline preserves every reached context, message, choice, teaching note, and ending without revealing unreached branches. **Leave & get help** is available throughout. Other plugins retain their existing story pacing.

  The studio discovery and later DM-threat branch automatically switch to Instagram. The phone directly reuses the existing `cyberstalking_denigration` plugin's phone/Instagram stylesheet, with matching story rings, account header, white feed, and phone frame; keep that plugin installed. The studio post is an original illustration, not a real person's photo. Instagram Home/Messages buttons switch between the fictional studio post and the message-request view without changing the story. Other branches show logged-out game notifications or text messages when the diagram leaves the game. No live Roblox/Instagram connection, multiplayer service, redeemable gift card, typed personal information, external assets, or new dependencies are used.

  Endings save only course/module completion through the existing progress API, with an explicit error and retry if saving fails. Chats, movement, and choices stay in page memory. **Play another path** resets the arena, phone, and timeline, but not already-saved course completion. Educational notes paraphrase the source and clarify that sharing a phone number alone does not grant access to photos or accounts; threats are never the learner's fault.
- `plugins/funny_photo/` - iPhone-style text-message simulation based on the Funny Photo diagram. Open it from the course page; the initial iPhone alert explains the situation. Choose a friend to share Alex's screenshot with, then use preloaded replies as messages arrive with a typing indicator. A full-body illustrated Alex stands outside the phone and changes expression and pose with the story; the phone uses ordinary contact initials. Use **‹ Messages** to open the inbox and tap a conversation to read it; incoming messages in other chats stay there with unread badges rather than switching threads automatically. Conversations with Sarah, Parker, Jamie, Benjamin, Alex, and the Spanish Class group branch based on your choices. A numbered, newest-first timeline beside the phone records reached situations and their messages, each choice, feedback, and the ending; the current entry is highlighted, and restarting clears the timeline. On narrow screens Alex and the timeline sit below the phone. The screenshot is a placeholder rather than a real person's photo; nothing is sent to actual contacts. The diagram's quoted messages and choice labels are used where supplied, with fictional conversational text filling the gaps. Endings save module progress and offer a restart.
- `plugins/cyberbullying_accountability/` - TikTok-style practice phone with all controls inside the device. Learners can comment/reply, like comments, delete their comment, save evidence, screen-record within the simulation, repost, forward, report comments/posts, block, publish fictional posts, and message fictional contacts. The left column is informational only. Nothing is sent to real social accounts; entered text stays in page memory and resets on reload/restart.
- `plugins/cyberbullying_webs/` - Instagram-style branching story about helping a friend respond to suspected cheating without amplifying unverified public accusations. It follows the supplied PDF's Kennedy, Max, Sophia, and Elliot scenario; choices and messages remain inside the fictional simulation.

The phone follows the supplied **Accountability vs Doxing** adventure diagram, rather than a linear feed:

| Scene | Phone action | Next scene / ending |
| --- | --- | --- |
| Original clip | Send to Field Hockey group / repost | Teammate's stitch |
| Original clip | Like the identifying school comment | Follow-up video the next day |
| Original clip | Post a comment | Notification replies |
| Original clip | Keep scrolling | Good: avoid amplifying an uncertain identity |
| Follow-up video | Stop and save a screen recording | Good: keep evidence private |
| Follow-up video | Post a comment / repost | Notification replies / teammate's stitch |
| Notification replies | Like identifying replies | Harmful: amplify doxing |
| Notification replies | Report exposing comments | Good: flag dangerous details |
| Notification replies | Delete your comment / reply to commenters | Not best alone: copies may remain / private details stay visible |
| Teammate's stitch | Repost / keep scrolling | Harmful: amplify attacks / leave the escalation unaddressed |
| Teammate's stitch | Privately message teammate / report post | Good: private conversation / flag harmful content |

This yields 22 complete routes to the diagram's 10 endings. Other phone tools let learners explore without inventing extra story branches. The scroll arrow/swipe resolves the document's "keep scrolling" action only in scenes that have that branch. Names, account links, addresses, and personal insults are withheld; the school name is scenario context from the document, not identification of the stock-photo subject.

Public comments and replies use casual, full-text prefab options only; there is no custom comment field. Select one and tap **Post comment**. Each option has an explicit rating and explanation, shown with the posted comment and in the final recap; typed text is not classified. Scene-specific options identify the field hockey team in the original/follow-up posts or warn about doxing in the notification replies. Public posting/reply controls appear only where the document has a corresponding path. The teammate stitch shows existing comments with a notice that comments are turned off; learners can repost, keep scrolling, privately message their teammate, or report the stitch. Private messages and fictional post captions retain their separate composers. **Keep scrolling** remains a labeled phone button and post-menu action in the original-clip and teammate-stitch scenes, preserving their different document endings.

The phone's **Story actions** menu lists the document's choices for the current scene and opens the corresponding phone controls. **Keep scrolling** immediately takes that branch. In the notification replies, liking three different identifying comments or deleting your comment shows a confirmation for two seconds before the ending. Likes can be removed before the third comment is liked. In the stitch scene, a learner must choose and send a relevant prefab private message to reach the good private-conversation ending. The comment-report ending identifies whether all or only some exposing replies were selected, without suggesting that unreported replies were flagged.

The entire read-only left column is a numbered timeline with the newest entries at the top. It preserves the PDF's situation text, choice labels, and yellow choice descriptions, alongside post likes and bookmarks (including removals) and the diagram's **Why good**, **Why bad**, or **Why not best** explanations. The explanation prose is written for the game because the PDF only labels those outcomes. The active situation asks **What do you do?**; unreached situations/endings are not revealed. New active situations, actions, and endings slide in and remain highlighted in dark blue until the next event. Endings appear in a large dialog with options to restart or return to the course menu. Restarting returns to the opening entry. The phone stays alongside the growing timeline on desktop.

The **Story actions** menu and hover/focus hints use the PDF's yellow choice descriptions for all 16 scene-specific choices. Hints work from the initial page load and on matching phone controls; they describe the learner's intention without revealing the ending. Actions execute directly without a confirmation box. Simply opening a menu or selecting a prefab does not commit an action. Escape, clicking, scrolling, or leaving the control/pop-up dismisses the hints.

After commenting on the original or follow-up video, the phone automatically scrolls through three unrelated posts before showing the comment and new replies. Reposting on a story branch also scrolls through three posts before the next scene or ending. Liking the identifying comment in the original clip scrolls through six posts before continuing to the next scene. A five-second message appears before each sequence starts. Posts are sampled without repeating topics and have randomized headlines/counts. These are visual transitions, not new adventure paths. Controls pause during the sequence; reduced-motion settings disable the sliding animations for the feed and timeline.

The phone plugin includes `games/phone/portrait.jpg`, a stock portrait by [Joseph Gonzalez on Unsplash](https://unsplash.com/photos/iFgRcqHznqg), downloaded under the [Unsplash License](https://unsplash.com/license). Original image: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d`. The portrait is unrelated to the fictional events, and the simulation labels it accordingly. Only course/module completion is sent to the platform's progress API; comments, messages, and simulated posts are not transmitted or persisted.

Additional stock photos are downloaded under the same license and served locally from `games/phone/`, with no runtime requests to Unsplash:

| Asset | Use | Original image |
| --- | --- | --- |
| `cafe.jpg` | Next-day follow-up | https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb |
| `phone.jpg` | Teammate's stitch | https://images.unsplash.com/photo-1511707171634-5f897ff02aa9 |
| `coffee.jpg` | Coffee feed post | https://images.unsplash.com/photo-1509042239860-f550ce710b93 |
| `cat.jpg` | Cat feed post | https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba |
| `forest.jpg` | Walking feed post | https://images.unsplash.com/photo-1441974231531-c6227db76b6e |
| `noodles.jpg` | Food feed post | https://images.unsplash.com/photo-1569718212165-3a8278d5f624 |
| `books.jpg` | Books feed post | https://images.unsplash.com/photo-1507842217343-583bb7270b66 |
| `art.jpg` | Art feed post | https://images.unsplash.com/photo-1513364776144-60967b0f800f |

All stock imagery is illustrative and unrelated to the fictional incident, people, or location.

## Troubleshooting

If your plugin doesn't load:
1. Check the console output for error messages
2. Verify the class extends `CoursePlugin`
3. Make sure `get_id()`, `get_name()`, and `get_course()` are defined
4. Check for Python syntax errors in your plugin file

## Sharing Plugins

To share your plugin with others:
1. Put your course folder in `plugins/`
2. Commit to git: `git add plugins/your_course/`
3. Share your repository!

Others can clone the repo and your plugin will automatically load. 🚀
