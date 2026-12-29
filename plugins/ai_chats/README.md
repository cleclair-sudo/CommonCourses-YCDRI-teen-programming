# AI Chats

A self-contained CommonCourse course based on the **AI Chats** web in the supplied
*Cyberbullying Webs (9).pdf*. No changes to the platform base or other courses are
needed. Restart the server after installing the plugin.

- Course: `/course/ai_chats`
- Activity: `/game/ai-chats`
- Dialogue editor, when installed: `/course/ai_chats/editor`

The activity uses local, prewritten conversations. It does not send prompts to an
AI service, contact social accounts, send messages, or ask learners for personal
information. Reaching an ending saves the `ai_chat_simulation` module through the
existing progress API. A failed save is displayed with a retry button.

## Story and editing

`games/chat/story.json` contains the scene graph, text previews, and takeaways.
The plugin's automatically discovered `plugin.py` hook loads this data at server
startup and supplies it to the activity template. It is rendered safely as JSON
and registered synchronously, so the existing editor can read its catalog when
the activity frame finishes loading. Restart after changing the default JSON;
saved text overrides still apply when the page loads.

Every choice has an explicit `next` scene. Preview buttons are optional pop-ups,
not alternate branches. The timeline shows the current scene and earlier choices,
with the newest scene first. The takedown caveat is a separate pop-up before the
DM outcome.

Choices appear inside the phone. When a reply is available, choose a response
and send it; the prewritten message is typed into the simulated composer before
the story continues. Incoming messages appear in sequence and can be shown at
once. Instagram DMs and iMessage use different bubble colors. When a different
conversation opens, the phone shows a brief transition through the message list.
Other choices, such as ignoring a post, advance without inventing a message.
Animations are skipped with reduced-motion settings.
Choice notes appear below each action button, or below the reply preview after
selecting a response. These notes use the saved editor text.

The flow keeps these distinctions:

- Elijah and Theodore have different preview conversations and rejoin at the
  same rewrite-result scene.
- The DM, joking-comment, and ignoring routes remain separate until a shared
  consequence genuinely applies.
- Immediate honesty, admitting an initial denial, and confessing after the
  relationship is affected are separate scenes.
- A mutually chosen joking reply after honesty differs from secretly extending
  the cover story or manufacturing more messages.
- Public and private late confessions, continued silence, exploiting the
  relationship conflict, and liking romantic speculation retain their own
  outcomes.
- Every attempt to submit someone else's drama leads to feedback and returns
  to the exact decision that opened it. These detours do not complete the course.

The opening AI-style transcripts and short connective messages are original
practice dialogue: the web requests "SHOW TEXTS" but does not supply those
transcripts. Obvious spelling errors and incomplete sentences in the source are
cleaned up rather than displayed as broken text. The waiting-after-honesty outcome
remains uncertain, as described in the web; it is not presented as guaranteed
success. Practical debriefs also encourage consent, reporting, and trusted-adult
support without adding extra story choices.

The existing game-text editor can change the story's text, replies, notes, previews, and
takeaways. It cannot change the `next` destinations. Overrides stay in
`data/game-text.json`, separate from plugin defaults.

## Stock photos

These are locally stored setting images, not portraits of the fictional students.
The activity does not need a third-party image request at runtime.

| File | Photographer | Original |
| --- | --- | --- |
| `games/chat/ruins.jpg` | cottonbro studio | [Pexels 9950574](https://www.pexels.com/photo/a-historical-building-on-the-mountain-9950574/) |
| `games/chat/mountains.jpg` | Simon Berger | [Pexels 30560968](https://www.pexels.com/photo/snowy-mountain-landscape-in-karnten-austria-30560968/) |
| `games/chat/cafe.jpg` | Julia Schmidt | [Pexels 16817038](https://www.pexels.com/photo/interior-of-cafe-16817038/) |

Downloaded December 18, 2026, at a maximum width of 1,000 pixels, under the
[Pexels license](https://www.pexels.com/license/). Credits are also available in the
activity footer.

## Focused flow checks

From the project root, using the bundled interpreter:

```powershell
.\python\python.exe .\plugins\ai_chats\tests\test_flow.py
```

Checks cover destinations, previews, asset references, reachability, paths to
endings, source-derived consequence paths, and corrective return arrows.
