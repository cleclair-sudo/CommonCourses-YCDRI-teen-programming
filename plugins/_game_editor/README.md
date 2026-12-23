# Plugin game editors

The editor starts automatically with CommonCourse whenever this plugin is installed. No separate activation or server is needed: start the app normally with `python app.py`, a Flask CLI command, or a WSGI server.

The existing launcher still works. On Windows, run `plugins\_game_editor\start.bat`. To use port 5001 instead, run:

```powershell
.\plugins\_game_editor\start.bat --port 5001
```

With a regular Python installation and the project dependencies installed, you can also run `python -m plugins._game_editor.run --port 5001` from the project root.

Open `/course/<plugin_id>/editor`, for example `/course/cyberbullying_webs/editor`, and sign in using the existing CommonCourse admin account. Each page edits only that plugin's games. Select a scene to see its text and branching choices; save after editing. Game text is saved in `data/game-text.json`, separately from the plugin source. Reset controls restore plugin defaults.

The plugin's `plugin.py` startup hook registers the editor routes before requests are served. Its presence does not change the admin account or add editor-specific behavior to installations without this plugin. Restart the server after installing or updating it.

Capture the Flag exposes its situations, choices, player replies (`reply`), yellow hover explanations (`hint`),
chat messages, and ending text under `CTF_STORY` and `CTF_ENDINGS`. A separate panel
below the arena shows the current scene's edited situation above the options
without covering the game. Editing a choice in one scene does not change the same
choice in another scene. Player movements, timing, and layout remain in the game source.

Each spoken message leaves the arena playable for three active seconds before it
pauses for reading or a choice. Help dialogs and hidden tabs do not consume that
time. A "Make a choice at the bottom" popup appears whenever play is paused for
response options or an enabled Continue/Next message button, but not during help
or ending dialogs.
Spoken replies appear above the player's head before the next event starts.
Team colors come from team membership, and contact/tagging applies in both story
mode and regular play. The opening one-on-one opponent is deliberately uncatchable
to preserve the story's losing streak; team matches keep normal tagging.
Red bots patrol fixed waypoints at their normal speeds instead of creeping after
slowly moving patrol targets.
Scripted captures keep their two-minute jail window; ordinary tags respawn after
four seconds.
