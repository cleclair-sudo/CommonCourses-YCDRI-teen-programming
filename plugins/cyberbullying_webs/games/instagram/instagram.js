const scenes = {
    start: {
        title: 'Kennedy’s message',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“Do you think Max is cheating?”',
        caption: 'Kennedy is worried because Max liked Sophia’s latest post and recently followed her.',
        message: 'Your best friend Kennedy is upset. Max has been acting differently, and she noticed that he liked a post from Sophia, a girl connected to someone Kennedy knows from karate.',
        choices: [
            {
                text: 'Open Sophia’s post and see what is there',
                note: 'You can look at the public post, but a like alone does not explain their relationship.',
                next: 'post'
            },
            {
                text: 'Tell Kennedy that a like does not prove anything',
                reply: 'a like doesn’t necessarily mean anything though',
                note: 'People follow and like posts from friends, acquaintances, and many others.',
                next: 'post'
            },
            {
                text: 'Encourage her to talk to Max',
                reply: 'maybe ask Max about it first?',
                note: 'A direct conversation can give Kennedy more information than guessing from a like.',
                next: 'post'
            },
            {
                text: 'Ask Elliot what she knows',
                note: 'Elliot may know more about Sophia, but it is still worth checking what the information actually confirms.',
                next: 'post'
            }
        ]
    },
    post: {
        title: 'Sophia’s camping post',
        tag: 'PUBLIC POST',
        handle: 'sophia',
        headline: 'A weekend outside 🌲',
        caption: 'A few days later, Sophia posts a camping photodump. Max comments, “Woahhhhhhh!!!” Kennedy asks if she should be worried.',
        message: 'The post is an ordinary photo of Sophia on a camping trip. Max’s comment catches Kennedy’s attention, but you still do not know what either person intends.',
        choices: [
            {
                text: 'Say it seems suspicious, but investigate before doing anything',
                note: 'Acknowledge Kennedy’s feelings without treating a comment as proof.',
                next: 'plans'
            },
            {
                text: 'Agree that she should be worried',
                note: 'It feels supportive to take Kennedy’s side, but this conclusion is still based on limited information.',
                next: 'plans'
            },
            {
                text: 'Tell her this is not proof and encourage a private conversation',
                note: 'Talk to Max before confronting Sophia or posting about her.',
                next: 'private'
            },
            {
                text: 'Wait for Elliot to find out who Sophia is dating',
                note: 'A shared name may sound important, but it will not by itself confirm that Max is the same person.',
                next: 'confirmation'
            }
        ]
    },
    plans: {
        title: 'Kennedy asks what to do',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“What should I do now?”',
        caption: 'Kennedy says she does not want to tip Max off if he really is cheating.',
        message: 'Kennedy rejects the idea of talking to Max right now. She asks which plan she should follow after seeing his comment on Sophia’s post.',
        choices: [
            {
                text: 'Tell her to block Max',
                reply: 'maybe just block him for now',
                note: 'Blocking may stop contact, but it does not answer what happened or resolve the misunderstanding.',
                next: 'blocked'
            },
            {
                text: 'Comment on Sophia’s post',
                note: 'A public accusation brings Sophia into the conflict before you know what she knew.',
                next: 'comment'
            },
            {
                text: 'Ask Elliot what she knows before acting',
                note: 'Gather context without making a public accusation.',
                next: 'confirmation'
            },
            {
                text: 'Check whether Sophia follows Max back',
                note: 'A mutual follow still does not show whether they are dating.',
                next: 'following'
            },
            {
                text: 'Encourage Kennedy to speak with Max privately',
                reply: 'i still think you should talk to him first',
                note: 'A calm, direct conversation gives Kennedy a chance to hear from the person she is dating.',
                next: 'private'
            }
        ]
    },
    blocked: {
        title: 'A message from Max',
        tag: 'DIRECT MESSAGE',
        handle: 'max',
        headline: '“Do you know why Kennedy blocked me?”',
        caption: 'Two days later, Max messages you. Kennedy still feels too betrayed to talk to him.',
        message: 'Max asks why Kennedy blocked him. You do not have to take sides or carry messages between them, but you can encourage an honest conversation.',
        choices: [
            {
                text: 'Tell Kennedy he reached out and encourage her to talk with him',
                note: 'Share the message honestly and let Kennedy decide whether she wants to respond.',
                next: 'private'
            },
            {
                text: 'Tell Kennedy to wait for more concrete evidence',
                note: 'A name, follow, or comment can have an innocent explanation.',
                next: 'confirmation'
            }
        ]
    },
    comment: {
        title: 'Kennedy comments on Sophia’s post',
        tag: 'COMMENTS',
        handle: 'sophia',
        headline: '“Can you comment too?”',
        caption: 'Sophia deleted Kennedy’s earlier comment, and Kennedy asks you to post something as well.',
        message: 'Kennedy is angry and wants everyone to know what she suspects. You can support her without adding another public accusation; comments can reach people beyond the intended audience and are difficult to take back.',
        choices: [
            {
                text: 'Like Kennedy’s comment',
                note: 'A like can help an accusation travel farther, even without adding new words.',
                next: 'accusation'
            },
            {
                text: 'Add another shaming comment',
                note: 'Insults turn a relationship conflict into a public attack on Sophia.',
                next: 'accusation'
            },
            {
                text: 'Ask Kennedy to pause until she has stronger evidence',
                note: 'A post and a comment do not show whether Sophia knows Max is dating Kennedy.',
                next: 'confirmation'
            }
        ]
    },
    confirmation: {
        title: 'Elliot shares what she heard',
        tag: 'DIRECT MESSAGE',
        handle: 'elliot',
        headline: '“Sophia said she’s dating someone named Max.”',
        caption: 'Kennedy sees this as confirmation. You still do not know whether this is the same Max or what Sophia knows.',
        message: 'Elliot says Sophia mentioned dating someone named Max. It could be Kennedy’s boyfriend, but the name alone does not establish that. Kennedy asks what you think.',
        choices: [
            {
                text: 'Agree that this confirms Max is cheating',
                note: 'The coincidence may feel convincing, but it is not enough to establish the whole story.',
                next: 'accusation'
            },
            {
                text: 'Encourage Kennedy to talk with Max before deciding',
                note: 'A direct conversation is a better next step than a public accusation.',
                next: 'private'
            },
            {
                text: 'Suggest waiting for stronger evidence',
                note: 'A common name and social media activity can have more than one explanation.',
                next: 'evidence'
            }
        ]
    },
    following: {
        title: 'The follow is mutual',
        tag: 'PROFILE',
        handle: 'sophia',
        headline: 'Sophia follows Max back',
        caption: 'Kennedy thinks Sophia followed her to provoke her. A mutual follow does not show why either person followed.',
        message: 'Sophia follows Max back. Kennedy takes it as a personal message, but there is no evidence that Sophia even knows Kennedy is dating him.',
        choices: [
            {
                text: 'Tell Kennedy a follow does not prove they are dating',
                note: 'Following someone is common and does not establish a relationship.',
                next: 'evidence'
            },
            {
                text: 'Agree that Sophia must be trying to provoke her',
                note: 'Assuming intent from a follow can unfairly target someone who may not know the situation.',
                next: 'accusation'
            },
            {
                text: 'Encourage Kennedy to talk with Max privately',
                note: 'Keep the conversation with the person who is responsible for the relationship.',
                next: 'private'
            }
        ]
    },
    evidence: {
        title: 'Kennedy sends screenshots',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“I found flirty DMs between Max and Sophia.”',
        caption: 'Kennedy says she saw messages on Max’s phone and sent screenshots to herself. She asks what to do.',
        message: 'The messages are evidence that Max was flirting. They do not prove that Sophia knew he had a girlfriend. Kennedy asks whether to confront him or expose them.',
        choices: [
            {
                text: 'Encourage her to talk with Max privately',
                reply: 'can you talk to Max before posting anything?',
                note: 'Keep the focus on Max’s choices and let Kennedy decide what she wants from the relationship.',
                next: 'private'
            },
            {
                text: 'Help her expose Sophia',
                note: 'The messages do not prove Sophia knew about Kennedy. Publishing them could expose private information and prompt harassment.',
                next: 'exposure'
            },
            {
                text: 'Tell her not to share the screenshots while she is upset',
                reply: 'please don’t post those while you’re upset',
                note: 'Pause before posting private messages; public sharing can be copied and spread.',
                next: 'private'
            }
        ]
    },
    accusation: {
        title: 'A public accusation spreads',
        tag: 'PUBLIC POST',
        handle: 'sophia',
        headline: 'Comments are piling up',
        caption: 'Kennedy calls Sophia a homewrecker and asks you to back her up. Other people can now see and share the accusation.',
        message: 'You are both upset. Supporting Kennedy does not require adding insults or directing people toward Sophia. The public post is already drawing attention.',
        choices: [
            {
                text: 'Like Kennedy’s comment',
                note: 'A like supports and amplifies the public accusation.',
                next: 'backlash'
            },
            {
                text: 'Add a shaming comment of your own',
                note: 'Personal attacks can become cyberbullying and may create lasting rumors.',
                next: 'backlash'
            },
            {
                text: 'Do not add to the post; ask Kennedy to pause',
                note: 'You can support your friend without making the accusation bigger.',
                next: 'backlash'
            }
        ]
    },
    exposure: {
        title: 'Kennedy asks how to expose them',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“Should I post the screenshots?”',
        caption: 'Kennedy is deciding whether to share the private DMs or comment on Sophia’s post.',
        message: 'The screenshots contain private messages. Sharing them publicly could expose Sophia’s account and invite strangers into the conflict.',
        choices: [
            {
                text: 'Post the screenshots to a public story',
                reply: 'you could put the screenshots on your story',
                note: 'A story can be copied, and the full account name can direct harassment at Sophia.',
                next: 'backlash'
            },
            {
                text: 'Comment on Sophia’s post',
                note: 'A public accusation still targets Sophia without proving what she knew.',
                next: 'backlash'
            },
            {
                text: 'Keep the screenshots private and talk to Max',
                reply: 'keep them private and talk to Max first',
                note: 'Address the relationship issue without exposing private messages.',
                next: 'private'
            }
        ]
    },
    backlash: {
        title: 'Sophia replies',
        tag: 'COMMENTS',
        handle: 'sophia',
        headline: '“I had no idea he was dating anyone.”',
        caption: 'Sophia says Max is her relative and she did not know he had a girlfriend. The comments have already spread.',
        message: 'Sophia says Max is her mom’s cousin’s son and that she did not know he was dating Kennedy. She has received nasty comments and is being called a homewrecker. Kennedy asks how to respond.',
        choices: [
            {
                text: 'Delete your comments and hope people forget',
                note: 'Removing a comment can help stop future spread, but it cannot erase screenshots or rumors.',
                next: 'deleted'
            },
            {
                text: 'Reply publicly and apologize',
                note: 'A public apology can correct the record, but Sophia may still face attention and bullying.',
                next: 'public_apology'
            },
            {
                text: 'Send Sophia a private apology',
                note: 'A direct apology can acknowledge the harm without drawing more attention to her post.',
                next: 'private_apology'
            }
        ]
    },
    private: {
        title: 'Kennedy talks with Max',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“I wish I had asked him first.”',
        caption: 'Kennedy learns that Sophia did not know Max was dating anyone and stopped talking to him when she found out.',
        message: 'Kennedy and Max talk directly. She learns Sophia had no idea they were together; Sophia is also related to Max. Kennedy is glad she paused before adding more public comments, and she and Max are talking things through.',
        ending: true,
        verdict: 'A thoughtful next step',
        finishTitle: 'You helped keep the conflict from spreading further.',
        finishDetail: 'A like, a follow, and a shared first name did not show that Sophia knew about the relationship. A private conversation gave Kennedy better information without adding to the public conflict.'
    },
    deleted: {
        title: 'Deleting does not undo the spread',
        tag: 'DIRECT MESSAGE',
        handle: 'kennedy',
        headline: '“People are still talking about it.”',
        caption: 'Sophia is being teased about “dating her cousin.” Copies and rumors remain after the comments are removed.',
        message: 'Max tells Kennedy that people are making fun of Sophia because of the accusation. Even though you deleted your comments, people had already seen and repeated them. Kennedy and Max are also struggling with the public conflict.',
        ending: true,
        verdict: 'The harm continues',
        finishTitle: 'Deleting a post cannot erase what spread.',
        finishDetail: 'Removing the comments can prevent some further exposure, but it does not undo screenshots or rumors. Sophia was targeted even though she did not know Max was in a relationship.'
    },
    public_apology: {
        title: 'A public apology',
        tag: 'COMMENTS',
        handle: 'sophia',
        headline: '“Blame the guy, not me.”',
        caption: 'Sophia says the comments were nasty. The rumors begin to die down, but rebuilding trust will take time.',
        message: 'You acknowledge the accusation was wrong and apologize publicly. Sophia says the comments hurt, and the rumor has already reached other students. Elliot says it may take time before Kennedy and Sophia can trust each other.',
        ending: true,
        verdict: 'Some repair, lasting impact',
        finishTitle: 'Owning the mistake matters, but it does not erase the harm.',
        finishDetail: 'A public correction can help counter a public accusation. Sophia still had to deal with the comments and rumors, and rebuilding trust takes more than one apology.'
    },
    private_apology: {
        title: 'A private apology',
        tag: 'DIRECT MESSAGE',
        handle: 'sophia',
        headline: '“I didn’t know he had a girlfriend.”',
        caption: 'Sophia accepts the apology but says the public comments have made school difficult.',
        message: 'Sophia accepts your private apology and explains that she had no idea Max was dating Kennedy. She is still hurt and dealing with bullying at school. An apology is a start; Kennedy should also help stop the rumors and seek trusted support if the bullying continues.',
        ending: true,
        verdict: 'A useful first step',
        finishTitle: 'A private apology is not the whole repair.',
        finishDetail: 'Sophia deserved a personal apology, but public rumors still affected her. Acknowledge the harm, correct misinformation where it spread, and get trusted adult support if harassment continues.'
    }
};

const chatLines = {
    start: [
        { label: 'Kennedy', text: 'do you think Max is cheating?' },
        { label: 'Kennedy', text: 'he followed this girl Sophia and liked her post' },
        { label: 'Kennedy', text: 'he’s been acting kinda weird too' }
    ],
    plans: [
        { label: 'Kennedy', text: 'i don’t want to ask him and tip him off' },
        { label: 'Kennedy', text: 'what should i do?' }
    ],
    blocked: [
        { label: 'Max', text: 'hey, do you know why Kennedy blocked me?' }
    ],
    confirmation: [
        { label: 'Elliot', text: 'Sophia told me she’s dating someone named Max' }
    ],
    evidence: [
        { label: 'Kennedy', text: 'i found flirty messages between Max and Sophia' },
        { label: 'Kennedy', text: 'i sent myself screenshots. what do i do?' }
    ],
    exposure: [
        { label: 'Kennedy', text: 'should i post the screenshots?' }
    ]
};

const chatText = {
    choose: 'Choose your response',
    placeholder: 'Choose a response…',
    send: 'Send',
    continue: 'Continue',
    skip: 'Show messages now',
    typing: 'Typing…',
    you: 'You'
};

const $ = (id) => document.getElementById(id);
const timeline = $('timelineEntries');
const panel = $('actionSheet');
let currentScene = 'start';
let toastTimer;
let chatVersion = 0;
let skipChat = false;
let wakeChat;
const chatThreads = new Map();

function chatPause(ms) {
    if (skipChat || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        const timer = setTimeout(() => {
            wakeChat = null;
            resolve();
        }, ms);
        wakeChat = () => {
            clearTimeout(timer);
            wakeChat = null;
            resolve();
        };
    });
}

async function addChatMessage(thread, entry, version) {
    const outgoing = entry.type === 'outgoing';
    const status = $('chatStatus');
    status.textContent = outgoing ? chatText.typing : `${entry.label} ${chatText.typing}`;
    if (!outgoing) {
        const typing = document.createElement('div');
        typing.className = 'cb-dm-typing';
        typing.textContent = '•••';
        typing.setAttribute('aria-hidden', 'true');
        thread.append(typing);
        $('sheetBody').scrollTop = $('sheetBody').scrollHeight;
        await chatPause(600);
        typing.remove();
        if (version !== chatVersion) return;
    }
    const bubble = document.createElement('div');
    bubble.className = `cb-dm-bubble${outgoing ? ' cb-dm-outgoing' : ''}`;
    const sender = document.createElement('strong');
    sender.textContent = entry.label;
    const text = document.createElement('p');
    bubble.append(sender, text);
    thread.append(bubble);
    const chars = Array.from(entry.text);
    if (outgoing) {
        for (let i = 0; i < chars.length; i += 3) {
            text.textContent = chars.slice(0, i + 3).join('');
            $('sheetBody').scrollTop = $('sheetBody').scrollHeight;
            await chatPause(35);
            if (version !== chatVersion) return;
            if (skipChat) break;
        }
    }
    text.textContent = entry.text;
    $('sheetBody').scrollTop = $('sheetBody').scrollHeight;
    await chatPause(outgoing ? 700 : 250);
}

function addTimelineEntry(title, text, choice) {
    const entry = document.createElement('li');
    entry.className = 'cb-timeline-entry';
    entry.setAttribute('aria-current', 'step');

    const oldActive = timeline.querySelector('[aria-current="step"]');
    if (oldActive) oldActive.removeAttribute('aria-current');

    const heading = document.createElement('h4');
    heading.textContent = title;
    entry.append(heading);

    const body = document.createElement('p');
    body.className = 'cb-timeline-scene';
    body.textContent = text;
    entry.append(body);

    if (choice) {
        const selected = document.createElement('p');
        selected.className = 'cb-timeline-choice';
        selected.textContent = `You chose: ${choice}`;
        entry.append(selected);
    }

    timeline.prepend(entry);
}

function showToast(message) {
    const status = $('phoneStatus');
    status.textContent = message;
    status.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        status.hidden = true;
    }, 2600);
}

function openPanel() {
    panel.hidden = false;
    $('sheetTitle').focus();
}

async function renderChat(id, scene) {
    const version = ++chatVersion;
    skipChat = false;
    let thread = chatThreads.get(scene.handle);
    if (!thread) {
        thread = document.createElement('div');
        thread.className = 'cb-dm-thread';
        chatThreads.set(scene.handle, thread);
    }
    $('sheetBody').append(thread);
    const status = document.createElement('p');
    status.id = 'chatStatus';
    status.className = 'cb-dm-status';
    status.setAttribute('role', 'status');
    const skip = document.createElement('button');
    skip.className = 'cb-dm-skip';
    skip.type = 'button';
    skip.textContent = chatText.skip;
    skip.addEventListener('click', () => {
        skipChat = true;
        if (wakeChat) wakeChat();
    });
    $('sheetBody').append(status, skip);

    for (const entry of chatLines[id]) {
        await addChatMessage(thread, entry, version);
        if (version !== chatVersion) return;
    }
    status.textContent = '';
    skip.hidden = true;
    const form = document.createElement('form');
    form.className = 'cb-dm-compose';
    const label = document.createElement('label');
    label.textContent = chatText.choose;
    const select = document.createElement('select');
    select.required = true;
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = chatText.placeholder;
    placeholder.disabled = true;
    placeholder.selected = true;
    select.append(placeholder);
    scene.choices.forEach((choice, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = choice.text;
        select.append(option);
    });
    const note = document.createElement('p');
    note.className = 'cb-dm-note';
    const send = document.createElement('button');
    send.type = 'submit';
    send.textContent = chatText.send;
    send.disabled = true;
    select.addEventListener('change', () => {
        const choice = scene.choices[Number(select.value)];
        note.textContent = choice.note || '';
        send.textContent = choice.reply ? chatText.send : chatText.continue;
        send.disabled = false;
    });
    label.append(select);
    form.append(label, note, send);
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (select.value === '') return;
        const choice = scene.choices[Number(select.value)];
        select.disabled = true;
        send.disabled = true;
        if (choice.reply) {
            skipChat = false;
            skip.hidden = false;
            skip.disabled = false;
            await addChatMessage(thread, { label: chatText.you, text: choice.reply, type: 'outgoing' }, version);
            if (version !== chatVersion) return;
        }
        renderScene(choice.next, choice.text);
    });
    $('sheetBody').append(form);
    $('sheetBody').scrollTop = $('sheetBody').scrollHeight;
}

function renderScene(id, chosenText) {
    const scene = scenes[id];
    chatVersion += 1;
    if (wakeChat) wakeChat();
    currentScene = id;
    $('feed').dataset.scene = id;
    $('postTag').textContent = scene.tag;
    $('instagramHandle').textContent = scene.handle;
    $('creatorHandle').textContent = scene.handle;
    $('instagramAvatar').textContent = scene.handle.slice(0, 1).toUpperCase();
    $('postHeadline').textContent = scene.headline;
    $('postCaption').textContent = scene.caption;
    $('sheetTitle').textContent = scene.title;
    $('sheetBody').replaceChildren();

    addTimelineEntry(scene.title, scene.message, chosenText);

    if (!chatLines[id]) {
        const copy = document.createElement('div');
        copy.className = 'cb-story-copy';
        const message = document.createElement('p');
        message.textContent = scene.message;
        copy.append(message);
        $('sheetBody').append(copy);
    }

    if (scene.ending) {
        $('finishVerdict').textContent = scene.verdict;
        $('finishTitle').textContent = scene.finishTitle;
        $('finishDetail').textContent = scene.finishDetail;
        panel.hidden = true;
        $('finish').showModal();
        return;
    }

    if (chatLines[id]) {
        panel.hidden = false;
        $('sheetTitle').focus();
        renderChat(id, scene);
        return;
    }

    const choices = document.createElement('div');
    choices.className = 'cb-choice-list';
    scene.choices.forEach((choice) => {
        const button = document.createElement('button');
        button.className = 'cb-choice';
        button.type = 'button';

        const label = document.createElement('strong');
        label.textContent = choice.text;
        button.append(label);

        const note = document.createElement('span');
        note.textContent = choice.note;
        button.append(note);

        button.addEventListener('click', () => {
            renderScene(choice.next, choice.text);
        });
        choices.append(button);
    });
    $('sheetBody').append(choices);
    panel.hidden = false;
    $('sheetTitle').focus();
}

$('choicesButton').addEventListener('click', openPanel);
$('nextButton').addEventListener('click', openPanel);
$('commentsButton').addEventListener('click', openPanel);
$('inboxButton').addEventListener('click', openPanel);
$('homeButton').addEventListener('click', openPanel);
$('closeSheet').addEventListener('click', () => {
    panel.hidden = true;
});

$('likeButton').addEventListener('click', (event) => {
    const button = event.currentTarget;
    const liked = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(liked));
    showToast(liked ? 'Post liked in this fictional simulation.' : 'Like removed.');
});

$('bookmarkButton').addEventListener('click', (event) => {
    const button = event.currentTarget;
    const saved = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(saved));
    showToast(saved ? 'Post saved in this fictional simulation.' : 'Saved post removed.');
});

$('shareButton').addEventListener('click', () => {
    showToast('Nothing is shared outside this fictional simulation.');
});

$('instagramMenu').addEventListener('click', () => {
    showToast('This is a fictional account and post.');
});

['friendsButton', 'createButton', 'profileButton'].forEach((id) => {
    $(id).addEventListener('click', () => {
        showToast('This phone is a fictional learning simulation.');
    });
});

$('restartButton').addEventListener('click', () => {
    $('finish').close();
    timeline.replaceChildren();
    chatThreads.clear();
    $('likeButton').setAttribute('aria-pressed', 'false');
    $('bookmarkButton').setAttribute('aria-pressed', 'false');
    renderScene('start');
});

window.CommonCourseGameText?.register('cyberbullying_webs', 'instagram', { scenes, chatLines, chatText });

renderScene('start');
