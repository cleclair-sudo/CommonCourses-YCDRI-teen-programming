# Plugin game editors

The editor starts automatically with CommonCourse whenever this plugin is installed. No separate activation or server is needed: start the app normally with `python app.py`, a Flask CLI command, or a WSGI server.

The existing launcher still works. On Windows, run `plugins\_game_editor\start.bat`. To use port 5001 instead, run:

```powershell
.\plugins\_game_editor\start.bat --port 5001
```

With a regular Python installation and the project dependencies installed, you can also run `python -m plugins._game_editor.run --port 5001` from the project root.

Open `/course/<plugin_id>/editor`, for example `/course/cyberbullying_webs/editor`, and sign in using the existing CommonCourse admin account. Each page edits only that plugin's games. Select a scene to see its text and branching choices; save after editing. Game text is saved in `data/game-text.json`, separately from the plugin source. Reset controls restore plugin defaults.

Unsaved changes autosave every 60 seconds while the editor is open; browsers may delay the timer in background tabs. The Save button still saves immediately without waiting for autosave. Autosave does not reload the editor or interrupt typing. The status shows the last successful save time or an error. Changes typed during a save remain unsaved until the next save, and overlapping saves are prevented. Invalid speed settings pause autosave until corrected. If the login expires, edits stay open so you can sign in in another tab and retry. Leaving with unsaved changes triggers the browser's warning. Autosave uses the same server storage as manual saving; persistent deployment storage is still required.

Survival Chat also has a **Game settings** section for player and zombie base speeds. Both accept values from 1 to 12 world units per second; zombie types move at different multiples of the base speed and get faster at checkpoints. Save the settings with the game text. Resetting the game restores both its text and speed defaults.

Shared text changes also apply to copies made when a game starts: Survival Chat's learning notes, Funny Photo's photo captions, and Cyberstalking's story text, action labels, and feed templates. A separately edited scene field takes precedence over its shared text. The editor shows inherited text without saving it as an individual override, so future shared edits still propagate.

Survival Chat keeps the location and meetup conversation in game chat; phone texting begins only after a number is shared. Scripted dance and dating exchanges appear with both speakers in the left game-chat history, and the selfie request returns to game chat before his reply. The Instagram-post preview and always-available help exit are retained.

The other player's speech-bubble outline and tail are gray; the player's remain blue. Each zombie-triggered respawn shows "you died" and "Zombies got you for the 5th time" with the current ordinal count in green for two seconds. Counts continue across health refills and completed objective routes, and reset when starting another path. The notice does not pause play or replace objective instructions.

Learning notes do not appear during live play. An ending first shows its final message, with a **Learn what other decisions you made that may have put you in danger** button. That button opens a centered review of the actual choices taken, in order, with the conversation, selected reply, and the choice's existing learning note verbatim, including saved editor overrides. Choices without a note do not get replacement explanations. Next advances one choice at a time. Closing the review or advancing past the last choice returns to the final message. Review does not rerun gameplay or submit course progress again. The successful-save confirmation is omitted, while saving and save-error/retry behavior remain. Restarting clears the recorded path.

Phone-number warnings describe the risks without implying that a number alone grants access to photos or accounts. Existing message paths are retained for editor overrides; new two-speaker dialogue uses separate `openingMessages` entries with editable `text` and structural `from` values. Deaths and objective routes keep the chase going; conversation endings stop it.

Run the story-branch checks with `node --test plugins\survival_chat\tests\story.test.cjs`.

AI Chats shows only the current situation beside the phone, with larger text and a collapsed **Your story so far** history. Expanded history is chronological, starting at step 1. Choice notes retain their existing wording and appear before selection as yellow hover/focus tips; touch devices show those notes directly. Selecting an option switches to its recipient and types/sends it, without a separate reply preview. AI prompts stay in the AI composer rather than appearing as messages to Amiyah.

The opening AI examples have no stock photos or descriptive rewrite labels. Amiyah's supplied reaction appears in her text thread immediately before the crush suggestion, outside the AI example. Classmate display names are editable under `handles`; their structural sender IDs remain unchanged. The reposted DM displays Jessica's supplied request rather than the fake Samantha conversation. The specified betrayal ending shows Samantha's supplied message in her thread. Ending takeaways appear at the top of the left panel and are brought into view automatically. The in-game editor shortcut is removed; editor text overrides still load.

Accountability vs Doxing follows the revised flowchart in *Cyberbullying Webs (11)*. Its nine wrong-person reveal scenes appear before their corresponding explanations and remain in the timeline. The teammate's Like action advances the story, and the notifications reply branch reinforces the mistaken identification. The selective-likes choice excludes the address; deleting your own comment leaves the identifying replies visible. Full explanations are retained alongside, rather than replaced by, practice-report status. Reveals and explanations are editable with the other game text. Messages, evidence notes, and reports remain simulations.

Run its story checks with `node --test plugins\cyberbullying_accountability\tests\story.test.cjs`.

The plugin's `plugin.py` startup hook registers the editor routes before requests are served. Its presence does not change the admin account or add editor-specific behavior to installations without this plugin. Restart the server after installing or updating it.

Capture the Flag exposes its situations, choices, player replies (`reply`), yellow hover explanations (`hint`),
chat messages, and ending text under `CTF_STORY` and `CTF_ENDINGS`. A separate panel
below the arena shows the current scene's edited situation above the options
without covering the game. Editing a choice in one scene does not change the same
choice in another scene. Player movements, timing, and layout remain in the game source.

Each spoken message normally stays visible for ten active seconds while the arena
remains playable. Messages and story events advance automatically, without Next message
or Continue story pauses. Help dialogs and hidden tabs do not consume message
time. The game pauses when response options are ready, with a "Make a choice at
the bottom" popup, but not between messages. The popup stays hidden during help
and ending dialogs.
Spoken replies appear above the player's head before the next event starts.
Speaking choices include an editable `reply`, including jokes, explanations,
apologies, call-outs, and rescue requests. Movement, waiting, and other non-chat
choices leave `reply` empty instead of posting their action labels as messages.
The read-only chat history keeps spoken messages and quoted player replies in
order, using the same editor-managed text. It sits beside the canvas at the top
left, or above it on narrow screens, without covering the arena. New messages
scroll into view unless the player has scrolled up to read older messages.
The player's chat name includes a bold blue `YOU` label.
Scenes can also have editable `chatter` lines. Two different lines are picked
randomly during each ten-second message window, at three and seven active seconds,
and added to history and a three-active-second bubble above the sender, without
adding pauses. A sender's extra bubble temporarily hides their main bubble to
avoid stacking two messages over the same head; the story message stays in history.
Only active, unblocked players can send these lines. Each scene has its own text
copies; editing one scene's chatter does not change another. Scenes without
chatter, including the successful humor branches, do not add background remarks.
Blocking hides that sender's history, and Play another path clears the log.
Team colors come from team membership, and contact/tagging applies in both story
mode and regular play. The opening one-on-one opponent is deliberately uncatchable
to preserve the story's losing streak; team matches keep normal tagging.
Red bots patrol fixed waypoints at their normal speeds instead of creeping after
slowly moving patrol targets.
The first ignored-rescue capture lasts 15 active seconds and releases the player
automatically. Blue teammates circle away from jail instead of rescuing the
player, while a teammate carries the red flag home and adds to blue's score.
Scoring does not reset player positions or the jail timer. Story-related ambush
captures also use a 15-second window; ordinary tags respawn after four seconds.
After asking for rescue following the first ambush, the two teammates' existing
replies appear two seconds apart during the jail countdown, rather than after
release. Story dialogue retains its existing
editor paths, with new opening and follow-up lines editable as message text.
Repeated random filler is suppressed within the current playthrough. Ending
dialog borders are green for safer choices, orange for caution, and red for risk.
