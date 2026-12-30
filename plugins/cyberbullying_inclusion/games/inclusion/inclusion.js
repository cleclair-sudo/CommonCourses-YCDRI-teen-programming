const ui = {
    series: 'Cyberbullying Webs',
    gameTitle: 'Including Jordan',
    gameIntro: 'A story about friendship, group chats, and making sure everyone is included.',
    historyTitle: 'Your story so far',
    historyIntro: 'Your choices can shape what happens next.',
    fictionLabel: 'Team chat',
    accountName: 'soccer team',
    accountDetail: 'Soccer team',
    openChoices: 'Open story',
    reflectionNotice: 'See the timeline for feedback on your choice.',
    replyLabel: 'Choose your response',
    replyPlaceholder: 'Choose a response…',
    sendReply: 'Send',
    skipMessages: 'Show messages now',
    typing: 'Typing…',
    yourMessage: 'Typing your message…',
    you: 'You',
    jordanName: 'Jordan',
    messagesTitle: 'Messages',
    messagesPrompt: 'Tap to return to the conversation',
    imessageLabel: 'iMessage',
    instagramLabel: 'Instagram',
    switcherTitle: 'Recent apps',
    skipSwitch: 'Continue',
    switcherEmpty: 'No messages yet',
    restart: 'Start again',
    backToCourse: 'Back to course',
    saving: 'Saving your course progress…',
    saved: 'Course progress saved.',
    saveError: 'Progress could not be saved. Check your connection and try again.',
    retrySave: 'Try saving again'
};

const scenes = {
    start: {
        title: 'The team chat',
        tag: 'Instagram',
        context: 'Instagram team chat',
        message: 'You and your soccer teammates are all pretty friendly and have a lot of fun joking around at practice. One of the midfielders, Marcus, makes a group chat on Instagram to send you and the rest of your teammates a funny soccer-themed video comparing different types of players to animals.',
        messages: [
            { label: 'Marcus', text: 'made a chat for the team' },
            { label: 'Marcus', text: 'this is literally us 😂' },
            { label: 'Marcus', text: '[Shared a reel: soccer players as animals]' },
            { label: 'Matthias', text: 'the goalie one is so accurate' }
        ],
        choices: [
            { text: 'Reply with an emoji', reply: '😂', next: 'game' },
            { text: 'Like the video', next: 'game' },
            { text: 'Respond', reply: 'this is so accurate 😂', next: 'game' }
        ]
    },
    game: {
        title: 'After the game',
        tag: 'Team group text',
        message: 'A few days go by and your team just won a game. Your friend Jordan got his first goal of the season. Later that night in the team group text, as you and your teammates are rehashing the best moments of the game, the goalie Matthias texts, “Jordan’s the wild boar frr.” Everyone starts chiming in and agreeing.\n\nJordan responds confused, and Matthias says, “Remember the reel?” Jordan says that his parents won’t let him get Instagram until he’s 13. You didn’t realize that he wasn’t in the Insta chat. How do you respond?',
        messages: [
            { label: 'Marcus', text: 'that goal was so good Jordan!!' },
            { label: 'Jordan', text: 'thanks!! finally got one lol' },
            { label: 'Matthias', text: 'Jordan’s the wild boar frr' },
            { label: 'Marcus', text: 'he really is 😂' },
            { label: 'Jordan', text: 'wait what does that mean?' },
            { label: 'Matthias', text: 'remember the reel?' },
            { label: 'Jordan', text: 'what reel? my parents won’t let me get insta til i’m 13' }
        ],
        choices: [
            {
                text: 'Make a joke about him being a momma’s boy',
                note: 'Don’t his parents want him to fit in? You joke about him always listening to his parents, hoping to encourage him to get an account.',
                reply: 'momma’s boy 😂 just get insta already',
                next: 'teasing'
            },
            {
                text: 'Say never mind / forget about it',
                note: 'It feels like too much effort to explain the whole video, and it’s awkward that nobody realized he wasn’t in the Instagram group.',
                reply: 'oh nvm, forget it',
                next: 'worried'
            },
            {
                text: 'Describe the video to Jordan',
                note: 'You’re all talking about him, so you want him to know that it’s a good comparison.',
                reply: 'it’s a video comparing soccer players to animals. the boar one is a compliment!',
                next: 'new_reel'
            }
        ]
    },
    teasing: {
        title: 'The joke goes too far',
        tag: 'Team group text',
        message: 'Your other teammates start ragging on Jordan. They call him a baby for not having the app, listening to his parents, and paying attention to the coach. He defends himself at first, but eventually stops responding. You feel bad that your initial joke turned into him actually being bullied. What do you do?',
        openingMessages: [
            { label: 'Ethan', text: 'Aw, he needs his hand held everywhere' },
            { label: 'Noah', text: 'Do you need a diaper change jordan?' },
            { label: 'Liam', text: 'Put him back in little kickers.' }
        ],
        messages: [
            { label: 'Marcus', text: 'bro still has to ask his mom 😂' },
            { label: 'Jordan', text: 'i just can’t get it yet' },
            { label: 'Matthias', text: 'he listens to everything the coach says too' },
            { label: 'Jordan', text: 'okay? we’re supposed to listen' },
            { label: 'Marcus', text: 'relax we’re kidding' }
        ],
        choices: [
            {
                text: 'Text Jordan privately apologizing',
                note: 'You didn’t mean to make Jordan feel bad, so you decide to apologize privately.',
                next: 'private_apology'
            },
            {
                text: 'Message the Instagram group without Jordan and ask them to calm down',
                note: 'Some teammates might still think it’s just joking. You want to talk to them without Jordan seeing and feeling worse.',
                next: 'group_message'
            },
            {
                text: 'Apologize in the group text and tell your teammates to stop',
                note: 'You feel bad for starting the thread and apologize to Jordan in front of everyone, hoping they’ll realize things went too far.',
                next: 'public_apology'
            }
        ]
    },
    private_apology: {
        title: 'A private apology',
        tag: 'Reflection',
        context: 'Jordan',
        reflection: true,
        message: 'It’s important to apologize for hurting someone’s feelings. You might have been teasing, but you can’t always anticipate how your actions affect or influence others. Your teammates took the joke and ran with it, and Jordan took it to heart.\n\nA private apology is a good way to start making things right, but it doesn’t stop the continued taunting. Is there something else you can do to stop the harassment? Keep playing to find a way to make sure Jordan isn’t teased further for not having social media.',
        messages: [
            { label: 'You', text: 'hey, i’m sorry for that joke. i shouldn’t have said it', type: 'outgoing' }
        ],
        choices: [{ text: 'Continue the story', next: 'new_reel' }]
    },
    group_message: {
        title: 'Talking to the team',
        tag: 'Reflection',
        context: 'Instagram team chat',
        reflection: true,
        message: 'It’s a great thing to call out your own actions as well as others’, especially when they are actively making someone feel bad. If some teammates argue back, you can have that conversation without Jordan seeing it and feeling worse.\n\nThe goal is to both stop the behavior and apologize. Encourage your teammates to apologize and stop teasing Jordan. Even if they don’t react how you would like, you should still apologize yourself. Keep playing to find a way to make sure Jordan isn’t teased further.',
        messages: [
            { label: 'You', text: 'guys, i started it but that went too far. can we stop?', type: 'outgoing' }
        ],
        choices: [{ text: 'Continue the story', next: 'new_reel' }]
    },
    public_apology: {
        title: 'Owning the mistake',
        tag: 'Reflection',
        context: 'Team group text',
        reflection: true,
        message: 'It’s a great thing to call out your own actions as well as others’ when they are actively making someone feel bad. The goal is to both stop the behavior and apologize. Since you started this thread of teasing, you have a responsibility to own up to it and apologize.\n\nHopefully, your public apology will help your teammates realize they took the teasing too far and encourage them to apologize too. Keep playing to find a way to make sure Jordan isn’t teased further.',
        messages: [
            { label: 'You', text: 'Jordan, sorry. i shouldn’t have made that joke. guys can we stop?', type: 'outgoing' }
        ],
        choices: [{ text: 'Continue the story', next: 'new_reel' }]
    },
    worried: {
        title: 'Jordan is worried',
        tag: 'Private text',
        context: 'Jordan',
        message: 'Jordan texts you privately saying that he’s worried the boar reference is related to his weight, or that people are making fun of him.',
        messages: [
            { label: 'Jordan', text: 'hey, was that boar thing about my weight?' },
            { label: 'Jordan', text: 'are they making fun of me?' }
        ],
        choices: [
            {
                text: 'Tell him he’s being dramatic / it’s obviously a compliment',
                note: 'You don’t know why he’s taking this so seriously or thinks everyone is out to get him, so you tell him that.',
                reply: 'you’re being dramatic, it’s obviously a compliment',
                next: 'past_bullying'
            },
            {
                text: 'Describe the video to Jordan',
                note: 'You didn’t realize that not knowing would make him think even more about the comment, not less.',
                reply: 'no, it’s a video comparing soccer players to animals. the boar is meant to be a good player',
                next: 'new_reel'
            }
        ]
    },
    past_bullying: {
        title: 'Jordan explains',
        tag: 'Private text',
        context: 'Jordan',
        message: 'Jordan responds that people on his team in his old town used to bully him, so he’s really scared of the same thing happening again.',
        messages: [
            { label: 'Jordan', text: 'people on my old team used to make fun of me a lot' },
            { label: 'Jordan', text: 'i just don’t want that happening again' }
        ],
        choices: [
            {
                text: 'Describe the video to Jordan',
                note: 'You feel bad for assuming things and reassure Jordan that the video was making a good comparison for the boar.',
                reply: 'i’m sorry. the boar in the video is a good player, they weren’t talking about your weight',
                next: 'new_reel'
            },
            {
                text: 'Download or screen record the reel and text it to him',
                note: 'You send Jordan the original video so he can see for himself that the comparison was meant as a compliment.',
                reply: 'i’m sorry. here’s the video\n[Sent the reel]',
                next: 'new_reel'
            }
        ]
    },
    new_reel: {
        title: 'Another reel',
        tag: 'Instagram team chat',
        message: 'A few days later someone else from your team sends another soccer-related reel to the Instagram chat. You know Jordan would find it really funny and relatable, but he isn’t in the chat. What do you do?',
        messages: [
            { label: 'Marcus', text: '[Shared a reel: goal celebrations]' },
            { label: 'Marcus', text: 'we have to do this next time someone scores' },
            { label: 'Matthias', text: 'i’m doing the last one 😂' }
        ],
        choices: [
            {
                text: 'Like the reel',
                note: 'It’s funny, but it’s kind of annoying to send it off the app, so you just like the video and move on.',
                next: 'after_practice'
            },
            {
                text: 'Ask the group to download and send videos to the group text now and in the future',
                note: 'You want Jordan to be included in the conversations and encourage your teammates to do the same.',
                next: 'suggest_group'
            },
            {
                text: 'Text him that there’s a funny video and you wish he had Instagram',
                note: 'His parents won’t let him have Instagram, but you think he’s missing out and hope he’ll ask again, or make an account without telling them.',
                next: 'missing_out'
            },
            {
                text: 'Download or screen record the reel and text it to Jordan',
                note: 'You want Jordan to be in the know if another reference comes up in the group text or at practice.',
                next: 'share_jordan'
            },
            {
                text: 'Download or screen record the reel and send it to the group text',
                note: 'Jordan can’t use Instagram yet, but that doesn’t mean he can’t see the funny reels at all.',
                next: 'share_group'
            }
        ]
    },
    after_practice: {
        title: 'After practice',
        tag: 'Private text',
        context: 'Jordan',
        message: 'A few days later, after practice, Jordan texts you saying that some of the guys were dancing around after he scored a goal and he wasn’t sure if they were making fun of him or if it was from another video on social media. Since he has been bullied by teammates in his past, he says he worries that the same thing might happen, so he wants to be sure.\n\nIt feels like situations like this might keep coming up since you and the other players are constantly seeing and sending internet trends and other funny videos.',
        messages: [
            { label: 'Jordan', text: 'hey, why were they dancing after my goal today?' },
            { label: 'Jordan', text: 'was that another video or were they making fun of me?' },
            { label: 'Jordan', text: 'sorry, stuff like that happened with my old team. just wanted to check' }
        ],
        choices: [
            {
                text: 'Download or screen record the reel and text it to him',
                note: 'You want Jordan to be kept in the know if another reference comes up.',
                next: 'share_jordan'
            },
            {
                text: 'Ask the group to send videos to the group text now and in the future',
                note: 'You want Jordan to feel included, so you encourage your teammates to keep discussions where everyone can see and join in.',
                next: 'suggest_group_private'
            },
            {
                text: 'Tell him he’s missing funny videos and should just get Instagram',
                note: 'You think he’s missing out and hope he’ll ask his parents again, or make an account without telling them.',
                next: 'missing_out_practice'
            }
        ]
    },
    missing_out: {
        title: 'Feeling left out',
        tag: 'Reflection',
        context: 'Jordan',
        reflection: true,
        message: 'You might have good intentions here, but you’re most likely making him feel worse. He already knows that he’s missing out on interactions and jokes, both from the team’s Instagram group chat and social media in general. Telling him that a video exists but not even explaining it or sharing it just reinforces what he’s missing.\n\nAdditionally, apps have age restrictions and parents have rules for a reason: they are trying to keep kids safe. It’s hard to monitor online interactions, which can spiral into unsafe or upsetting situations quickly. Is there another option you could choose that respects his parents’ wishes and still includes him?',
        messages: [
            { label: 'You', text: 'there’s a really funny video in the insta chat. wish you had it', type: 'outgoing' },
            { label: 'Jordan', text: 'yeah, me too' }
        ],
        choices: [{ text: 'Go back to the options', next: 'new_reel' }]
    },
    missing_out_practice: {
        title: 'Respecting Jordan’s situation',
        tag: 'Reflection',
        context: 'Jordan',
        reflection: true,
        message: 'You might have good intentions here, but you’re most likely making him feel worse. He already knows that he’s missing out on interactions and jokes, both from the team’s Instagram group chat and social media in general.\n\nAdditionally, apps have age restrictions and parents have rules for a reason: they are trying to keep kids safe. It’s hard to monitor online interactions, which can spiral into unsafe or upsetting situations quickly. It’s totally normal and reasonable for Jordan’s parents (and him!) to not want him to be on social media.\n\nIs there another option you could choose that respects his parents’ wishes and still includes him?',
        messages: [
            { label: 'You', text: 'there are so many videos you’re missing. you should just get insta', type: 'outgoing' },
            { label: 'Jordan', text: 'i already told you my parents said no' }
        ],
        choices: [{ text: 'Go back to the options', next: 'after_practice' }]
    },
    share_jordan: {
        title: 'Keeping Jordan in the know',
        tag: 'Reflection',
        context: 'Jordan',
        reflection: true,
        message: 'Even though it’s not purposeful, your team is excluding Jordan when you have conversations on Instagram, since everyone but him is on there. Sure, the conversation might start with a reel, but it often extends from that, or as you’ve seen in this example, that reel or joke is referenced outside of the Insta group message.\n\nIt’s a great idea to send videos to Jordan so he can see them and be in on the jokes and in both the current and future conversations regarding them. It might take slightly longer to share, but it will mean a lot to Jordan that you are including him.',
        messages: [
            { label: 'You', text: 'here’s the video they were talking about!', type: 'outgoing' },
            { label: 'You', text: '[Sent the reel]', type: 'outgoing' }
        ],
        ending: true
    },
    suggest_group: {
        title: 'A more inclusive group chat',
        tag: 'Reflection',
        context: 'Instagram team chat',
        reflection: true,
        message: 'Even though it’s not purposeful, your team is excluding Jordan when you have conversations on Instagram, since everyone but him is on there. Sure, the conversation might start with a reel, but it often extends from that, or as you’ve seen in this example, that reel or joke is referenced outside of the Insta group message.\n\nIt’s a great idea to send future videos to the full group text so he can be included in both the current and future conversations regarding them. You’re being a good friend to Jordan by suggesting this to the group. It might take slightly longer to share, but it will mean a lot to Jordan that you are including him.',
        messages: [
            { label: 'You', text: 'can we send the videos in the team text too? Jordan can see them there', type: 'outgoing' }
        ],
        ending: true
    },
    suggest_group_private: {
        title: 'Including Jordan while respecting his trust',
        tag: 'Reflection',
        context: 'Instagram team chat',
        reflection: true,
        message: 'Even though it’s not purposeful, your team is excluding Jordan when you have conversations on Instagram, since everyone but him is on there. Sure, the conversation might start with a reel, but it often extends from that, or as you’ve seen in this example, that reel or joke is referenced outside of the Insta group message.\n\nIt’s a great idea to send future videos to the full group text so he can be included in both the current and future conversations regarding them. You’re being a good friend to Jordan by suggesting this to the group. Just be sure that you’re not betraying Jordan’s trust by explaining why he’s so worried about being excluded, and instead frame it as something that’s just good to do.\n\nIt might take slightly longer to share, but it will mean a lot to Jordan that you are including him.',
        messages: [
            { label: 'You', text: 'we should send the videos in the team text so everyone can see them', type: 'outgoing' }
        ],
        ending: true
    },
    share_group: {
        title: 'Sharing with everyone',
        tag: 'Reflection',
        context: 'Team group text',
        reflection: true,
        message: 'Even though it’s not purposeful, your team is excluding Jordan when you have conversations on Instagram, since everyone but him is on there. Sure, the conversation might start with a reel, but it often extends from that, or as you’ve seen in this example, that reel or joke is referenced outside of the Insta group message.\n\nBy taking the initiative to transfer the video and conversation to a group text that everyone is in, you’re making sure to include Jordan and you’re paving the way for the rest of your teammates to do the same. Jordan’s happy reaction to being included might be more impactful in encouraging your teammates to share future videos in the group text rather than if you just asked them outright.\n\nIf people follow suit, Jordan can be included in both the current and future conversations regarding these videos. It might take slightly longer to share, but it will mean a lot to Jordan that you are including him.',
        messages: [
            { label: 'You', text: '[Sent the reel]', type: 'outgoing' },
            { label: 'You', text: 'we’re doing these after the next goal 😂', type: 'outgoing' },
            { label: 'Jordan', text: 'the last one 😭 i’m doing that' }
        ],
        ending: true
    }
};

const reactions = {
    start: { emotion: 'neutral', text: 'Jordan isn’t in the Instagram chat.' },
    game: { emotion: 'worried', text: 'Jordan might feel confused and left out of the joke.' },
    teasing: { emotion: 'sad', text: 'Jordan might feel hurt when the teasing keeps going.' },
    private_apology: { emotion: 'sad', text: 'An apology matters, but the teasing hasn’t stopped yet.' },
    group_message: { emotion: 'worried', text: 'Jordan may still need an apology and support.' },
    public_apology: { emotion: 'relieved', text: 'Jordan may feel supported when someone speaks up.' },
    worried: { emotion: 'worried', text: 'Jordan is worried the joke is about his weight.' },
    past_bullying: { emotion: 'sad', text: 'Jordan is afraid of being bullied again.' },
    new_reel: { emotion: 'neutral', text: 'Jordan can’t see the video in the Instagram chat.' },
    after_practice: { emotion: 'worried', text: 'Jordan isn’t sure if the team is making fun of him.' },
    missing_out: { emotion: 'sad', text: 'Jordan may feel even more left out.' },
    missing_out_practice: { emotion: 'sad', text: 'Jordan may feel like his concerns weren’t heard.' },
    share_jordan: { emotion: 'relieved', text: 'Jordan can see the video and understand the joke.' },
    suggest_group: { emotion: 'relieved', text: 'Sharing in the group text can help Jordan feel included.' },
    suggest_group_private: { emotion: 'relieved', text: 'Jordan can be included without sharing what he told you privately.' },
    share_group: { emotion: 'happy', text: 'Jordan can join in with the rest of the team.' }
};

const faces = {
    neutral: ['M71 75Q81 78 91 75', 'M58 44Q64 41 71 44', 'M90 44Q96 41 103 44'],
    happy: ['M69 72Q81 87 93 72Z', 'M58 42Q64 37 71 41', 'M90 41Q96 37 103 42'],
    worried: ['M72 77Q81 71 90 77', 'M58 46Q64 44 71 40', 'M90 40Q96 44 103 46'],
    sad: ['M70 79Q81 69 92 79', 'M58 47Q64 45 71 40', 'M90 40Q96 45 103 47'],
    relieved: ['M70 73Q81 83 92 73', 'M58 43Q64 40 71 43', 'M90 43Q96 40 103 43']
};

const channels = {
    start: 'instagram', game: 'team', teasing: 'team', private_apology: 'jordan',
    group_message: 'instagram', public_apology: 'team', worried: 'jordan',
    past_bullying: 'jordan', new_reel: 'instagram', after_practice: 'jordan',
    missing_out: 'jordan', missing_out_practice: 'jordan', share_jordan: 'jordan',
    suggest_group: 'instagram', suggest_group_private: 'instagram', share_group: 'team'
};

const $ = (id) => document.getElementById(id);
let sessionVersion = 0;
let currentScene;
let currentChannel;
let playbackVersion = 0;
let skipPlayback = false;
let wakePlayback;
const threads = new Map();
const seenScenes = new Set();

function setReaction(id) {
    const reaction = reactions[id];
    const face = faces[reaction.emotion];
    const avatar = $('jordanAvatar');
    avatar.dataset.mood = reaction.emotion;
    avatar.querySelector('.cb-avatar-mouth').setAttribute('d', face[0]);
    avatar.querySelector('.cb-avatar-brow-left').setAttribute('d', face[1]);
    avatar.querySelector('.cb-avatar-brow-right').setAttribute('d', face[2]);
    $('jordanFeeling').textContent = reaction.text;
    avatar.setAttribute('aria-label', `${ui.jordanName}: ${reaction.text}`);
}

function pause(ms) {
    if (skipPlayback || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        const timer = window.setTimeout(() => {
            wakePlayback = null;
            resolve();
        }, ms);
        wakePlayback = () => {
            window.clearTimeout(timer);
            wakePlayback = null;
            resolve();
        };
    });
}

function scrollMessages() {
    $('sheetBody').scrollTop = $('sheetBody').scrollHeight;
}

function appCard(channel, title) {
    const isText = channel !== 'instagram';
    const card = document.createElement('div');
    card.className = 'inclusion-app-card';
    card.dataset.platform = isText ? 'imessage' : 'instagram';

    const name = document.createElement('div');
    name.className = 'inclusion-app-name';
    const icon = document.createElement('span');
    icon.className = 'inclusion-app-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = isText ? '●' : '◎';
    name.append(icon, document.createTextNode(isText ? ui.messagesTitle : ui.instagramLabel));

    const preview = document.createElement('div');
    preview.className = 'inclusion-app-preview';
    const heading = document.createElement('strong');
    heading.textContent = title;
    const messages = document.createElement('div');
    messages.className = 'inclusion-app-preview-messages';
    const thread = threads.get(channel);
    const bubbles = thread ? Array.from(thread.querySelectorAll('.inclusion-message')).slice(-3) : [];
    if (!bubbles.length) {
        const empty = document.createElement('p');
        empty.textContent = ui.switcherEmpty;
        messages.append(empty);
    }
    bubbles.forEach((bubble) => {
        const text = document.createElement('p');
        text.textContent = bubble.querySelector('p').textContent;
        if (bubble.dataset.type === 'outgoing') text.dataset.type = 'outgoing';
        messages.append(text);
    });
    preview.append(heading, messages);
    card.append(name, preview);
    return card;
}

async function switchApps(fromChannel, toChannel, nextTitle) {
    if (skipPlayback || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $('switcherTrack').replaceChildren(
        appCard(fromChannel, $('sheetTitle').textContent),
        appCard(toChannel, nextTitle)
    );
    const screens = [$('actionSheet'), $('instagramApp'), $('textHome')];
    screens.forEach((screen) => { screen.inert = true; });
    $('appSwitcher').hidden = false;
    $('skipSwitch').focus();
    try {
        await pause(1500);
    } finally {
        $('appSwitcher').hidden = true;
        screens.forEach((screen) => { screen.inert = false; });
    }
}

async function deliverMessage(entry, version) {
    const messages = $('sheetBody').querySelector('.inclusion-messages');
    const outgoing = entry.type === 'outgoing';
    $('typingStatus').textContent = outgoing ? ui.yourMessage : `${entry.label} ${ui.typing}`;

    if (!outgoing) {
        const typing = document.createElement('div');
        typing.className = 'inclusion-typing';
        typing.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 3; i += 1) typing.append(document.createElement('span'));
        messages.append(typing);
        scrollMessages();
        await pause(600);
        typing.remove();
        if (version !== playbackVersion) return;
    }

    const bubble = document.createElement('div');
    bubble.className = 'inclusion-message';
    if (outgoing) bubble.dataset.type = 'outgoing';
    const sender = document.createElement('strong');
    sender.textContent = entry.label;
    const text = document.createElement('p');
    bubble.append(sender, text);
    messages.append(bubble);
    if (outgoing && !skipPlayback && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const chars = Array.from(entry.text);
        for (let i = 0; i < chars.length; i += 3) {
            text.textContent = chars.slice(0, i + 3).join('');
            scrollMessages();
            await pause(35);
            if (version !== playbackVersion) return;
            if (skipPlayback) break;
        }
    }
    text.textContent = entry.text;
    scrollMessages();
    await pause(outgoing ? 700 : 250);
}

function addHistory(scene, choice) {
    const item = document.createElement('li');
    item.className = 'cb-timeline-entry';
    item.setAttribute('aria-current', 'step');
    const active = $('timelineEntries').querySelector('[aria-current="step"]');
    if (active) active.removeAttribute('aria-current');

    const title = document.createElement('h4');
    title.textContent = scene.title;
    item.append(title);
    const message = document.createElement('p');
    message.className = 'cb-timeline-scene';
    message.textContent = scene.message;
    item.append(message);
    if (choice) {
        const selected = document.createElement('p');
        selected.className = 'cb-timeline-choice';
        selected.textContent = `You chose: ${choice}`;
        item.append(selected);
    }
    $('timelineEntries').prepend(item);
}

function showChoices(scene) {
    const choices = $('replyChoices');
    choices.replaceChildren();
    scene.choices.forEach((choice, index) => {
        const label = document.createElement('label');
        label.className = 'inclusion-choice';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'reply';
        input.value = String(index);
        input.required = true;
        const text = document.createElement('span');
        text.textContent = choice.text;
        label.append(input, text);
        if (choice.note) {
            const note = document.createElement('span');
            note.className = 'inclusion-choice-note';
            note.id = `replyNote${index}`;
            note.textContent = choice.note;
            input.setAttribute('aria-describedby', note.id);
            label.append(note);
        }
        choices.append(label);
    });
    $('sendReply').disabled = true;
}

async function saveCompletion(version) {
    $('progressStatus').textContent = ui.saving;
    $('retrySave').hidden = true;
    try {
        await saveProgress('cyberbullying_inclusion', 'including_jordan');
        if (version === sessionVersion) $('progressStatus').textContent = ui.saved;
    } catch (error) {
        console.error('Failed to save course progress:', error);
        if (version === sessionVersion) {
            $('progressStatus').textContent = ui.saveError;
            $('retrySave').hidden = false;
        }
    }
}

async function showScene(id, choice, showImmediately = false) {
    const version = ++playbackVersion;
    skipPlayback = showImmediately;
    const scene = scenes[id];
    const channel = channels[id];
    const conversation = scene.context || scene.tag;
    if (currentChannel && (currentChannel === 'instagram') !== (channel === 'instagram')) {
        await switchApps(currentChannel, channel, conversation);
        if (version !== playbackVersion) return;
    }
    currentScene = scene;
    $('postTag').textContent = scene.tag;
    $('postHeadline').textContent = scene.title;
    const isText = channel !== 'instagram';
    $('actionSheet').dataset.platform = isText ? 'imessage' : 'instagram';
    $('instagramApp').hidden = isText;
    $('textHome').hidden = !isText;
    $('chatPlatform').textContent = isText ? ui.imessageLabel : ui.instagramLabel;
    $('chatAvatar').textContent = isText ? (channel === 'jordan' ? 'J' : 'M J') : '⚽';
    $('homeAvatar').textContent = channel === 'jordan' ? 'J' : 'M J';
    $('homeConversation').textContent = conversation;
    $('sheetTitle').textContent = conversation;
    $('sheetSubtitle').textContent = scene.title;
    $('composer').hidden = true;
    $('playback').hidden = false;
    $('skipMessages').disabled = false;
    if (!threads.has(channel)) {
        const messages = document.createElement('div');
        messages.className = 'inclusion-messages';
        threads.set(channel, messages);
    }
    $('sheetBody').replaceChildren(threads.get(channel));
    currentChannel = channel;
    $('actionSheet').hidden = false;
    scrollMessages();
    $('sheetTitle').focus();

    if (!seenScenes.has(id)) {
        for (const entry of [...(scene.openingMessages || []), ...scene.messages]) {
            await deliverMessage(entry, version);
            if (version !== playbackVersion) return;
        }
        seenScenes.add(id);
    }
    $('playback').hidden = true;
    $('typingStatus').textContent = '';
    if (!scene.ending) addHistory(scene, choice);
    setReaction(id);

    if (scene.reflection && !scene.ending) {
        const notice = document.createElement('p');
        notice.className = 'inclusion-reflection';
        const link = document.createElement('a');
        link.href = '#historyTitle';
        link.textContent = ui.reflectionNotice;
        notice.append(link);
        $('sheetBody').append(notice);
        scrollMessages();
    }

    if (scene.ending) {
        if (choice) {
            const selected = document.createElement('p');
            selected.className = 'cb-timeline-choice';
            selected.textContent = `You chose: ${choice}`;
            $('timelineEntries').firstElementChild?.append(selected);
        }
        $('endingTitle').textContent = scene.title;
        $('endingMessage').textContent = scene.message;
        $('endingDialog').showModal();
        $('endingTitle').focus();
        saveCompletion(sessionVersion);
    } else {
        $('composer').hidden = false;
        showChoices(scene);
    }
}

function openSheet() {
    $('actionSheet').hidden = false;
    $('sheetTitle').focus();
}

$('choicesButton').addEventListener('click', openSheet);
$('homeButton').addEventListener('click', openSheet);
$('inboxButton').addEventListener('click', openSheet);
$('textConversation').addEventListener('click', openSheet);
$('closeSheet').addEventListener('click', () => {
    $('actionSheet').hidden = true;
    if (currentChannel === 'instagram') $('choicesButton').focus();
    else $('textConversation').focus();
});
$('replyChoices').addEventListener('change', () => {
    $('sendReply').disabled = false;
});
$('composer').addEventListener('submit', async (event) => {
    event.preventDefault();
    const selected = $('replyChoices').querySelector('input:checked');
    if (!selected) return;
    const choice = currentScene.choices[Number(selected.value)];
    if (choice.reply) {
        const version = ++playbackVersion;
        skipPlayback = false;
        $('composer').hidden = true;
        $('playback').hidden = false;
        $('skipMessages').disabled = false;
        await deliverMessage({ label: ui.you, text: choice.reply, type: 'outgoing' }, version);
        if (version !== playbackVersion) return;
    }
    showScene(choice.next, choice.text, Boolean(choice.reply) && skipPlayback);
});
$('skipMessages').addEventListener('click', () => {
    skipPlayback = true;
    $('skipMessages').disabled = true;
    if (wakePlayback) wakePlayback();
});
$('skipSwitch').addEventListener('click', () => {
    if (wakePlayback) wakePlayback();
});
$('appSwitcher').addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && wakePlayback) wakePlayback();
});
$('retrySave').addEventListener('click', () => saveCompletion(sessionVersion));
$('endingDialog').addEventListener('cancel', (event) => event.preventDefault());
$('restart').addEventListener('click', () => {
    $('endingDialog').close();
    sessionVersion += 1;
    currentChannel = null;
    threads.clear();
    seenScenes.clear();
    $('timelineEntries').replaceChildren();
    $('progressStatus').textContent = '';
    showScene('start');
});

window.CommonCourseGameText?.register('cyberbullying_inclusion', 'inclusion', { scenes, ui, reactions });

$('series').textContent = ui.series;
$('historyTitle').textContent = ui.historyTitle;
$('historyIntro').textContent = ui.historyIntro;
$('phone').setAttribute('aria-label', ui.gameTitle);
$('fictionLabel').textContent = ui.fictionLabel;
$('accountName').textContent = ui.accountName;
$('accountDetail').textContent = ui.accountDetail;
$('postAccount').textContent = ui.accountName;
$('postCaption').textContent = ui.gameIntro;
$('choicesButton').textContent = ui.openChoices;
$('replyLabel').textContent = ui.replyLabel;
$('sendReply').textContent = ui.sendReply;
$('skipMessages').textContent = ui.skipMessages;
$('jordanName').textContent = ui.jordanName;
$('textHomeLabel').textContent = ui.imessageLabel;
$('textHomeTitle').textContent = ui.messagesTitle;
$('homePrompt').textContent = ui.messagesPrompt;
$('switcherTitle').textContent = ui.switcherTitle;
$('skipSwitch').textContent = ui.skipSwitch;
$('restart').textContent = ui.restart;
$('retrySave').textContent = ui.retrySave;
$('backToCourse').textContent = ui.backToCourse;
setReaction('start');
showScene('start');
