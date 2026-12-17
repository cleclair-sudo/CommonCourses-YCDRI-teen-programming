# Plugin game editors

Start CommonCourse through this plugin launcher so the individual editor pages are registered. On Windows, run `plugins\_game_editor\start.bat`. To use port 5001 instead, run:

```powershell
.\plugins\_game_editor\start.bat --port 5001
```

With a regular Python installation and the project dependencies installed, you can also run `python -m plugins._game_editor.run --port 5001` from the project root.

Open `/course/<plugin_id>/editor`, for example `/course/cyberbullying_webs/editor`, and sign in using the existing CommonCourse admin account. Each page edits only that plugin's games. Select a scene to see its text and branching choices; save after editing. Game text is saved in `data/game-text.json`, separately from the plugin source. Reset controls restore plugin defaults.

The launcher is required for the editor and saved game text overrides. Starting the unmodified CommonCourse app directly still runs the original games without those overrides.
