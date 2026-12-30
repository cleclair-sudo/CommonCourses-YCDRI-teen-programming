# Including Jordan

This course is a separate adaptation of the Cyberbullying Webs soccer-team scenario. It does not replace the existing Cyberbullying Webs course.

The Instagram team chat, team group text, and Jordan's private texts are separate conversations. The text conversations use an iMessage-style interface; each keeps its own messages during the story. Switching between Instagram and Messages shows a skippable app-switcher animation, except when reduced motion is enabled.

Choice explanations appear when an option is hovered or focused and remain visible on touch devices. After the final messages play, the ending reflection appears in a centered dialog instead of the timeline.

Open `/course/cyberbullying_inclusion/editor` and sign in with the CommonCourse admin account to edit the story, chat messages and sender names, typed replies, choices, timeline explanations, avatar reactions, and game labels. Changes are saved by the game editor in `data/game-text.json`; the branch destinations and avatar expressions remain in the plugin source. Resetting the game text restores the defaults.

The phone layout reuses styles from the `cyberstalking_denigration` and `cyberbullying_webs` plugins, which must also be installed. The `_game_editor` plugin must be installed for text editing and saved overrides. Restart the server after installing the course plugin.
