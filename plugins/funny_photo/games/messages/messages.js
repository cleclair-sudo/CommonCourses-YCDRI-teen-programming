const $ = (id) => document.getElementById(id);
const photo = { photo: 'Zoomed-in screenshot of Alex from the group picture' };
const groupPhoto = { photo: 'Group picture Alex sent you' };

const story = {
    start: {
        thread: 'Alex',
        incoming: [
            { from: 'Alex', text: 'wait look at this group pic 😭' },
            { from: 'Alex', ...groupPhoto },
            { from: 'Alex', ...photo }
        ],
        prompt: 'Who do you share the screenshot with?',
        choices: [
            { label: 'SARAH', note: 'Sarah’s been sad recently since some people were bullying her over her acne. You figure she could use a laugh.', to: 'Sarah', photo: true, next: 'sarah' },
            { label: 'PARKER', note: 'You guys always accidentally send each other the same tik toks, memes, and reels. You know that he would find this funny too.', to: 'Parker', photo: true, next: 'parker' },
            { label: 'JAMIE', note: 'You remember that Jamie and Alex were in the school play together last spring, and bet that Jamie would also die with laughter over it, as he also knows Alex and how they’d never look like that normally.', to: 'Jamie', photo: true, next: 'jamie' },
            { label: 'BENJAMIN', note: 'You’ve been secretly crushing on him recently and have been trying to find excuses to talk to him.', to: 'Benjamin', photo: true, next: 'benjamin' }
        ]
    },
    sarah: {
        thread: 'Sarah',
        incoming: [{ from: 'Sarah', text: 'Wait does Alex know you sent me this?' }],
        prompt: 'What do you tell Sarah?',
        choices: [
            { label: 'SAY THAT THEY DID', text: 'Yeah, Alex knows.', next: 'sarah_lie' },
            { label: 'SAY THAT THEY DIDN’T', text: 'I didn’t ask, actually. Alex sent it to me and thought it was funny though.', next: 'sarah_truth' }
        ]
    },
    sarah_lie: {
        thread: 'Sarah',
        incoming: [
            { from: 'Sarah', text: 'Haha, okay, just checking. But yes, lmfaooooo, how did that even happen?' },
            { day: 'The next day' },
            { from: 'Alex', text: 'You sent that picture to Sarah without asking me? I trusted you with it.' }
        ],
        prompt: 'Alex feels betrayed. What do you say?',
        choices: [
            { label: 'SAY YOU WERE JUST TRYING TO CHEER SARAH UP, IT’S NOT A BIG DEAL', text: 'I was just trying to cheer Sarah up. It’s not a big deal, chill.', next: 'alex_read' },
            { label: 'SAY YOU WERE JUST TRYING TO CHEER SARAH UP, BUT APOLOGIZE', text: 'I was trying to cheer Sarah up, but I should’ve asked you first. I’m sorry.', next: 'alex_apology' }
        ]
    },
    sarah_truth: {
        thread: 'Sarah',
        incoming: [{ from: 'Sarah', text: 'You should tell them incase they aren’t cool with it/ask next time before.' }],
        prompt: 'What do you do now?',
        choices: [
            { label: 'TELL ALEX YOU SENT IT WITHOUT THINKING TO CHECK', to: 'Alex', text: 'I sent your picture to Sarah without thinking to check with you first. Sorry. I should’ve asked.', next: 'alex_owns_up' },
            { label: 'HEART SARAH’S MESSAGE, BUT DON’T TEXT ALEX', text: '❤️', next: 'sarah_heart' }
        ]
    },
    sarah_heart: {
        thread: 'Alex',
        incoming: [
            { day: 'The next day' },
            { from: 'Alex', text: 'You sent that picture to Sarah without asking me? I trusted you with it.' }
        ],
        prompt: 'Alex found out anyway. What do you say?',
        choices: [
            { label: 'SAY YOU WERE JUST TRYING TO CHEER SARAH UP, IT’S NOT A BIG DEAL', text: 'I just wanted to cheer Sarah up. It’s not a big deal.', next: 'alex_read' },
            { label: 'SAY YOU WERE JUST TRYING TO CHEER SARAH UP, BUT APOLOGIZE', text: 'I wanted to cheer Sarah up, but I should’ve checked with you. I’m sorry.', next: 'alex_apology' }
        ]
    },
    alex_owns_up: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'I’m a little annoyed you shared it without asking, but at least it went to Sarah. I know she could use a laugh. Thanks for telling me.' }],
        ending: {
            title: 'You owned up to it',
            text: 'Even though the photo didn’t get into the wrong hands/Sarah didn’t end up making fun of Alex, the possibility was still there the second the photo was sent without their consent. While you may not set out to cyberbully, you can accidentally contribute to it.'
        }
    },
    alex_read: {
        thread: 'Alex',
        incoming: [{ note: 'Read · Alex hasn’t replied.' }],
        prompt: 'Alex leaves you on read. What now?',
        choices: [
            { label: 'WAIT UNTIL THEY CAVE AND RESPOND TO YOU', notice: 'Just because you might not have taken the same amount of offense if you were in someone’s shoes doesn’t mean that their feelings aren’t valid. Is there a better response?', next: 'alex_read' },
            { label: 'REFLECT ON YOUR ACTIONS AND SEND A SECOND TEXT, APOLOGIZING', text: 'I’ve been thinking about it. I’m sorry I brushed you off. I should’ve asked before sending your picture.', next: 'alex_apology' },
            { label: 'ASK ALEX WHY IT’S BOTHERED THEM SO MUCH', text: 'I want to understand why it hurt you. Can you tell me?', next: 'alex_explains' }
        ]
    },
    alex_explains: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'I’m already self-conscious about how I look. People have teased me about it before. I sent it to you, not everybody else.' }],
        prompt: 'What do you say?',
        choices: [
            { label: 'APOLOGIZE TO ALEX', text: 'I get it now. I’m really sorry I shared it and then acted like your feelings didn’t matter.', next: 'alex_apology' }
        ]
    },
    alex_apology: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'Thanks for actually listening. I appreciate the apology.' }],
        ending: {
            title: 'Alex accepts your apology',
            text: 'It’s important to apologize for upsetting your friend. It is also important to be upfront about your mistakes when you realize them. This way, you can try to prevent further, additional harm from occuring as soon as possible.'
        }
    },
    benjamin: {
        thread: 'Benjamin',
        incoming: [{ from: 'Benjamin', text: 'Okay that picture is hilarious 😂' }],
        prompt: 'You and Benjamin keep texting. Do you tell Alex you sent him the photo?',
        choices: [
            { label: 'TEXT ALEX THANKING THEM FOR THE IN', to: 'Alex', text: 'Your photo gave me an in with Benjamin lol. We’ve been texting.', next: 'ben_now' },
            { label: 'WAIT TO TELL ALEX UNTIL YOU’VE SCORED A DATE', next: 'ben_later' }
        ]
    },
    ben_now: {
        thread: 'Alex',
        incoming: [
            { from: 'Alex', text: 'You shared my picture with Benjamin without asking me? wait, now you finally have to tell me who though' }
        ],
        prompt: 'Do you tell Alex who you like?',
        choices: [
            { label: 'TELL THEM YOUR CRUSH', text: 'It’s Benjamin. I like him.', next: 'ben_crush' },
            { label: 'REFUSE TO TELL THEM', text: 'I’m not telling you yet.', next: 'ben_later' }
        ]
    },
    ben_later: {
        thread: 'Alex',
        incoming: [
            { day: 'A few days later' },
            { from: 'Alex', text: 'You shared my photo with Benjamin???!!! How could you? He’s the last person I’d want seeing it...' }
        ],
        prompt: 'Why is Alex so upset?',
        choices: [
            { label: 'SAY YOU THOUGHT THEY WERE FRIENDS, WHAT’S THE HARM?', text: 'I thought you two were friends. What’s the harm?', next: 'ben_crush' },
            { label: 'ASK WHY IS HE THE LAST PERSON YOU’D WANT SEEING IT?', text: 'Why is he the last person you’d want seeing it?', next: 'ben_crush' }
        ]
    },
    ben_crush: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'What the hell, you’re joking, right? You know I like him. Did you share that to give him the ick?' }],
        prompt: 'Alex has a crush on Benjamin too. What do you say?',
        choices: [
            { label: 'TELL THEM YOU HAD NO IDEA AND APOLOGIZE', text: 'I had no idea. I’m sorry. I shouldn’t have sent your photo to anyone without asking you.', next: 'ben_repair' },
            { label: 'SAY THAT THEY WEREN’T CLEAR ABOUT WHO THEY LIKED, BUT APOLOGIZE', text: 'You never told me you liked him, so how was I supposed to know? Sorry though.', notice: 'There’s a difference between giving an excuse and an explanation. Regardless of who you shared the picture with, it is still wrong that you shared it without their permission. Is there anything additional you could do to repair the harm done?', next: 'ben_crush' },
            { label: 'TURN THE ARGUMENT BACK ON THEM', text: 'Wait, you like Benjamin? You knew I liked him!', notice: 'The conversation first started with how your actions hurt your friend, and you need to acknowledge that before you address the bigger issue. Is there a better response you can give Alex?', next: 'ben_crush' }
        ]
    },
    ben_repair: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'I’m still upset he saw it. I don’t want that picture going anywhere else.' }],
        prompt: 'How do you make it right?',
        choices: [
            { label: 'SEND ALEX AN UGLY PIC OF YOU TO SEND BENJAMIN SO YOU’RE EVEN', notice: 'While sharing your own embarrasing photo might make Alex feel better, Alex might not even want you to do that. Check in with them first.', next: 'ben_repair' },
            { label: 'OFFER TO TELL BENJAMIN YOU SHARED THE PICTURE WITHOUT ASKING/ASK HIM NOT TO SHARE IT', text: 'I can tell Benjamin I sent it without asking and ask him not to share it. Want to check what I say first?', next: 'ben_check' },
            { label: 'ASK ALEX WHAT WOULD MAKE THEM FEEL BEST', text: 'What would help right now? I don’t want to make another choice for you.', next: 'ben_end' }
        ]
    },
    ben_check: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'Yeah, let me see what you’re going to say first. And please don’t tell him I like him.' }],
        prompt: 'What do you say?',
        choices: [
            { label: 'LET ALEX CHOOSE WHAT HAPPENS NEXT', text: 'Of course. I won’t tell him anything you don’t want me to.', next: 'ben_end' }
        ]
    },
    ben_end: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'Thanks. Let’s figure it out together.' }],
        ending: {
            title: 'Check with Alex first',
            text: 'It’s always good to take responsibility for your actions. Asking Benjamin not to share the photo should hopefully dissuade him from sharing it with others. But it’s best to check in with Alex about how they want to move forward, even if it’s as simple as having them check the wording of your text.'
        }
    },
    parker: {
        thread: 'Jamie',
        incoming: [
            { from: 'Parker', text: 'LMFAOOO how did the camera glitch so badly' },
            { day: 'The next day' },
            { from: 'Jamie', text: 'LMAOO Parker showed me this photo, I’m dead. What were they even doing' }
        ],
        prompt: 'Jamie got the picture from Parker. What do you do?',
        choices: [
            { label: 'SAY, IDK, BUT I CAN’T STOP LAUGHING', text: 'Idk, but I can’t stop laughing.', next: 'meme' },
            { label: 'SAY IT’S GOTTA JUST BE HORRIBLE TIMING OR SOMETHING', text: 'It’s gotta just be horrible timing or something.', next: 'meme' },
            { label: 'ASK PARKER WHY HE SHARED IT WITH JAMIE', to: 'Parker', text: 'Why did you send Alex’s photo to Jamie?', next: 'parker_why' }
        ]
    },
    parker_why: {
        thread: 'Parker',
        incoming: [{ from: 'Parker', text: 'Idk, I thought it was really funny so I wanted to share it. Didn’t you do the same thing?' }],
        prompt: 'Parker has a point. What do you do?',
        choices: [
            { label: 'LET IT GO AND CONTINUE WITH THE CONVO', text: 'Yeah, fair enough.', next: 'meme' },
            { label: 'TELL PARKER NOT TO SHARE IT WITH ANYONE ELSE AFTER JAMIE', text: 'Please don’t send it to anyone else.', next: 'meme' },
            { label: 'TELL PARKER NOT TO SHARE IT FURTHER AND TELL ALEX', text: 'Please don’t share it again. I’m going to tell Alex I sent it to you.', next: 'parker_confess' }
        ]
    },
    parker_confess: {
        thread: 'Alex',
        incoming: [
            { from: 'Alex', text: 'You sent it to Parker? He sent it to Jamie. Jamie and I had a huge falling out. I’m really worried about what they’ll do with it.' },
            { day: 'A little later', thread: 'Spanish Class' },
            { from: 'Jamie', thread: 'Spanish Class', text: 'Me when I can’t remember the pluperfect of ir.' },
            { from: 'Classmate', thread: 'Spanish Class', text: 'dude, why do you look so ugly here' },
            { from: 'Alex', text: 'It’s everywhere now. I only sent that picture to you.' }
        ],
        prompt: 'How do you respond to Alex?',
        choices: [
            { label: 'COME CLEAN AND APOLOGIZE TO ALEX, SAYING YOU HAD NO IDEA ABOUT JAMIE', text: 'I’m so sorry. I had no idea you and Jamie had fallen out. I shouldn’t have sent it to Parker without asking you.', next: 'repair' },
            { label: 'SAY YOU’RE SORRY, BUT THEY’RE BEING DRAMATIC AND IT SHOULD BLOW OVER', text: 'Sorry, but I think you’re being dramatic. It’ll blow over.', notice: 'Not only is it insensitive to tell them that they’re being dramatic, but there’s a strong chance that it discourages them from sharing how they’re feeling. What can you do to help repair the situation?', next: 'parker_confess' }
        ]
    },
    jamie: {
        thread: 'Jamie',
        incoming: [{ from: 'Jamie', text: 'LMFAOOOO, why the hell does Alex look like that? What were they even doing' }],
        prompt: 'What do you text back?',
        choices: [
            { label: 'SAY, IDK, BUT I CAN’T STOP LAUGHING', text: 'Idk, but I can’t stop laughing.', next: 'meme' },
            { label: 'SAY IT’S GOTTA JUST BE HORRIBLE TIMING OR SOMETHING', text: 'It’s gotta just be horrible timing or something.', next: 'meme' }
        ]
    },
    meme: {
        thread: 'Alex',
        incoming: [
            { day: 'A few days later', thread: 'Spanish Class' },
            { from: 'Jamie', thread: 'Spanish Class', text: 'Me when I can’t remember the pluperfect of ir.' },
            { from: 'Jamie', thread: 'Spanish Class', photo: 'Reaction sticker made from Alex’s screenshot' },
            { from: 'Classmate', thread: 'Spanish Class', text: 'dude, why do you look so ugly here' },
            { from: 'Alex', text: 'I only shared that picture with you. How did Jamie get it? We had a huge falling out.' }
        ],
        prompt: 'The picture is turning into a meme. What do you tell Alex?',
        choices: [
            { label: 'COME CLEAN AND APOLOGIZE TO ALEX', text: 'I sent it without asking. I didn’t know about Jamie, but I should’ve checked with you. I’m really sorry.', next: 'repair' },
            { label: 'SAY YOU’RE SORRY, BUT THEY’RE BEING DRAMATIC AND IT SHOULD BLOW OVER', text: 'Sorry, but you’re being dramatic. It should blow over soon.', notice: 'Apologizing for being part of the problem is a good step, but to repair the harm that you’ve done, you need to take Alex’s feelings and desires into account. What can you do to help?', next: 'meme' }
        ]
    },
    repair: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'Your apology doesn’t make up for it getting to Jamie and now everybody using my face as a meme.' }],
        prompt: 'What do you do to fix the situation?',
        choices: [
            { label: 'MESSAGE JAMIE', to: 'Jamie', text: 'You need to stop sharing Alex’s photo and apologize.', notice: 'While it’s good to call someone out, they might double down and make the situation worse. Ask Alex what they would be comfortable with first. If things escalate, talk with a trusted adult.', next: 'repair' },
            { label: 'DEFEND ALEX TO GROUP', to: 'Spanish Class', text: 'Not too much on Alex guys. Can we stop sharing this?', notice: 'Trying to stop the harm from spreading is a good idea. But sometimes the person being targeted feels even more embarrassed for “making a big deal.” Check in with Alex first.', next: 'repair' },
            { label: 'MAKE A MEME OF A BAD PICTURE OF YOURSELF TO SHARE WITH GROUP', notice: 'Alex might not even want you to do that. You want to check in with them to see what would make them feel best before unnecessarily embarrassing yourself.', next: 'repair' },
            { label: 'CHANGE THE TOPIC IN THE GROUP TEXT', to: 'Spanish Class', text: 'So... did anybody understand that Spanish test?', notice: 'Changing the subject might help, but it may not stop the picture spreading. Check in with Alex about what they want and be ready to do more.', next: 'repair' },
            { label: 'ASK ALEX WHAT THEY WANT YOU TO DO', text: 'I’m sorry I started this. What would help? I won’t do anything else behind your back.', next: 'repair_end' }
        ]
    },
    repair_end: {
        thread: 'Alex',
        incoming: [{ from: 'Alex', text: 'Thanks for asking. Can you help me get people to stop sharing it? Let’s decide what to say together.' }],
        ending: {
            title: 'Let Alex lead',
            text: 'The best way to repair the harm you’ve done is to check in with the victim to see what would make them feel better. Asking their permission before trying to repair the harm is an important way to show them that you respect their wishes and have learned from the situation.'
        }
    }
};

const chats = {};
const timeline = [];
const unread = {};
const activity = {};
let currentThread = 'Alex';
let inboxOpen = false;
let typingThread = '';
let alexMood = 'amused';
let messageOrder = 0;
let scene = 'start';
let generation = 0;
let busy = false;
let modalAction;
const readingDelay = 10000;

function pause(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function recordTimeline(entry) {
    timeline.push(entry);
    const current = $('timelineCurrent');
    const list = $('timelineEntries');
    current.replaceChildren();
    list.replaceChildren();
    current.style.counterReset = `story-step ${timeline.length + 1}`;
    list.style.counterReset = `story-step ${timeline.length}`;
    $('timelineHistory').hidden = timeline.length < 2;
    [...timeline].reverse().forEach((step, index) => {
        const item = document.createElement('li');
        item.className = 'timeline-entry';
        if (index === 0) item.setAttribute('aria-current', 'step');
        if (step.outcome) item.dataset.outcome = step.outcome;
        const type = document.createElement('p');
        type.className = 'timeline-type';
        type.textContent = step.type;
        const title = document.createElement('h3');
        title.textContent = step.title;
        item.append(type, title);
        for (const line of step.lines || []) {
            const detail = document.createElement('p');
            detail.textContent = line;
            item.append(detail);
        }
        if (step.feedback) {
            const feedback = document.createElement('p');
            feedback.className = 'timeline-feedback';
            feedback.textContent = step.feedback;
            item.append(feedback);
        }
        if (step.prompt) {
            const prompt = document.createElement('p');
            prompt.className = 'timeline-next';
            prompt.textContent = step.prompt;
            item.append(prompt);
        }
        (index === 0 ? current : list).append(item);
    });
}

function describeIncoming(message, thread) {
    if (message.day || message.note) return message.day || message.note;
    const who = message.thread && message.thread !== thread
        ? `${message.from} · ${message.thread}` : message.from;
    return `${who}: ${message.text || `[${message.photo}]`}`;
}

const moods = {
    amused: { label: 'amused', mouth: 'M32 53Q40 61 48 53', brows: ['M25 33Q30 30 35 33', 'M45 33Q50 30 55 33'], eyes: 2, tear: false },
    uneasy: { label: 'uneasy', mouth: 'M34 55Q40 53 46 55', brows: ['M25 31Q30 28 35 33', 'M45 33Q50 28 55 31'], eyes: 3, tear: false },
    hurt: { label: 'hurt', mouth: 'M32 58Q40 51 48 58', brows: ['M25 30Q30 29 35 34', 'M45 34Q50 29 55 30'], eyes: 3, tear: false },
    upset: { label: 'upset', mouth: 'M33 59Q40 48 47 59', brows: ['M25 29Q30 29 35 35', 'M45 35Q50 29 55 29'], eyes: 3.5, tear: true },
    relieved: { label: 'relieved', mouth: 'M32 53Q40 60 48 53', brows: ['M25 33Q30 31 35 33', 'M45 33Q50 31 55 33'], eyes: 2.5, tear: false }
};

const sceneMoods = {
    start: 'amused', sarah: 'amused', sarah_lie: 'hurt', sarah_truth: 'amused',
    sarah_heart: 'hurt', alex_owns_up: 'relieved', alex_read: 'hurt',
    alex_explains: 'hurt', alex_apology: 'relieved', benjamin: 'amused',
    ben_now: 'hurt', ben_later: 'upset', ben_crush: 'upset',
    ben_repair: 'hurt', ben_check: 'uneasy', ben_end: 'relieved',
    parker: 'amused', parker_why: 'amused', parker_confess: 'upset',
    jamie: 'amused', meme: 'upset', repair: 'hurt', repair_end: 'relieved'
};

function paintAlex() {
    const mood = moods[alexMood];
    const character = $('alexCharacter');
    character.dataset.mood = alexMood;
    character.setAttribute('aria-label', `Alex feels ${mood.label}`);
    character.querySelector('.mouth').setAttribute('d', mood.mouth);
    character.querySelector('.brow-left').setAttribute('d', mood.brows[0]);
    character.querySelector('.brow-right').setAttribute('d', mood.brows[1]);
    character.querySelector('.eye-left').setAttribute('ry', mood.eyes);
    character.querySelector('.eye-right').setAttribute('ry', mood.eyes);
    character.querySelector('.tear').hidden = !mood.tear;
    $('alexFeeling').textContent = mood.label[0].toUpperCase() + mood.label.slice(1);
}

function setAlexMood(mood) {
    alexMood = mood;
    paintAlex();
}

function renderInbox() {
    const list = $('conversationList');
    list.replaceChildren();
    Object.keys(chats).sort((a, b) => activity[b] - activity[a]).forEach((name) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'conversation-row';
        const avatar = document.createElement('span');
        avatar.className = 'avatar';
        avatar.textContent = name === 'Spanish Class' ? 'S' : name[0];
        const info = document.createElement('span');
        info.className = 'conversation-info';
        const title = document.createElement('strong');
        title.textContent = name;
        const preview = document.createElement('small');
        const latest = chats[name][chats[name].length - 1];
        preview.textContent = typingThread === name ? `${name} is typing…`
            : latest ? latest.text || latest.photo || latest.note || latest.day : 'No messages yet';
        preview.classList.toggle('typing-preview', typingThread === name);
        info.append(title, preview);
        row.append(avatar, info);
        if (unread[name]) {
            const badge = document.createElement('span');
            badge.className = 'unread';
            badge.textContent = unread[name];
            badge.setAttribute('aria-label', `${unread[name]} unread messages`);
            row.append(badge);
        }
        const arrow = document.createElement('span');
        arrow.className = 'chevron';
        arrow.textContent = '›';
        arrow.setAttribute('aria-hidden', 'true');
        row.append(arrow);
        row.addEventListener('click', () => showThread(name));
        list.append(row);
    });
}

function showInbox() {
    inboxOpen = true;
    $('conversation').hidden = true;
    $('inbox').hidden = false;
    renderInbox();
    showChoices();
}

function showThread(name) {
    currentThread = name;
    if (!chats[name]) chats[name] = [];
    if (!activity[name]) activity[name] = ++messageOrder;
    unread[name] = 0;
    updateUnreadCount();
    inboxOpen = false;
    $('inbox').hidden = true;
    $('conversation').hidden = false;
    $('contact').textContent = name;
    $('contactDetail').textContent = name === 'Spanish Class' ? 'Group iMessage' : 'iMessage';
    $('avatar').textContent = name === 'Spanish Class' ? 'S' : name[0];
    $('messages').replaceChildren();
    chats[name].forEach(renderMessage);
    if (typingThread === name) showTyping(name);
    $('messages').scrollTop = $('messages').scrollHeight;
    showChoices();
}

function updateUnreadCount() {
    const count = Object.values(unread).reduce((total, value) => total + value, 0);
    $('inboxCount').hidden = count === 0;
    $('inboxCount').textContent = count;
}

function showTyping(name) {
    const indicator = document.createElement('div');
    indicator.className = 'bubble in typing';
    indicator.setAttribute('role', 'status');
    indicator.setAttribute('aria-label', `${name} is typing`);
    indicator.innerHTML = '<i></i><i></i><i></i>';
    $('messages').append(indicator);
    $('messages').scrollTop = $('messages').scrollHeight;
}

function renderMessage(message) {
    const bubble = document.createElement('div');
    bubble.className = message.day ? 'day' : `bubble ${message.note ? 'note' : message.out ? 'out' : 'in'}`;
    if (message.photo) {
        bubble.classList.add('photo-card');
        const art = document.createElement('span');
        art.className = 'photo-art';
        art.textContent = '▧';
        art.setAttribute('aria-hidden', 'true');
        const caption = document.createElement('span');
        caption.className = 'photo-caption';
        caption.textContent = message.photo;
        bubble.append(art, caption);
    } else {
        bubble.textContent = message.day || message.note || message.text;
    }
    if (currentThread === 'Spanish Class' && message.from) {
        bubble.setAttribute('aria-label', `${message.from}: ${message.text || message.photo}`);
        const sender = document.createElement('small');
        sender.textContent = message.from;
        sender.style.display = 'block';
        sender.style.marginBottom = '3px';
        bubble.prepend(sender);
    }
    $('messages').append(bubble);
    $('messages').scrollTop = $('messages').scrollHeight;
}

function addMessage(thread, message) {
    if (!chats[thread]) chats[thread] = [];
    chats[thread].push(message);
    activity[thread] = ++messageOrder;
    if (inboxOpen || currentThread !== thread) {
        if (!message.day && !message.note && !message.out) unread[thread] = (unread[thread] || 0) + 1;
        updateUnreadCount();
        if (inboxOpen) renderInbox();
    } else {
        renderMessage(message);
    }
}

function showChoices() {
    const node = story[scene];
    const available = !busy && !inboxOpen && currentThread === node.thread && !node.ending;
    $('options').replaceChildren();
    $('prompt').textContent = available ? node.prompt : '';
    $('nextChat').textContent = node.thread;
    $('away').hidden = busy || inboxOpen || currentThread === node.thread || Boolean(node.ending);
    if (!available) return;
    if (scene === 'start') {
        showRecipients(node.choices);
        return;
    }
    const form = document.createElement('form');
    form.className = 'reply-composer';
    const label = document.createElement('label');
    label.textContent = 'Choose your response';
    const select = document.createElement('select');
    select.required = true;
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Choose a response…';
    placeholder.disabled = true;
    placeholder.selected = true;
    select.append(placeholder);
    node.choices.forEach((choice, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = choice.label;
        select.append(option);
    });
    const send = document.createElement('button');
    send.type = 'submit';
    send.textContent = 'Send';
    send.disabled = true;
    select.addEventListener('change', () => { send.disabled = false; });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (select.value !== '') choose(node.choices[Number(select.value)]);
    });
    label.append(select);
    form.append(label, send);
    $('options').append(form);
}

function showRecipients(choices) {
    const form = document.createElement('form');
    form.className = 'reply-composer recipient-composer';
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = story.start.prompt;
    fieldset.append(legend);
    const send = document.createElement('button');
    send.type = 'submit';
    send.textContent = 'Send';
    send.disabled = true;
    choices.forEach((choice, index) => {
        const label = document.createElement('label');
        label.className = 'recipient-choice';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'recipient';
        input.value = String(index);
        input.required = true;
        const name = document.createElement('span');
        name.textContent = choice.label;
        const note = document.createElement('span');
        note.className = 'recipient-note';
        note.id = `recipientNote${index}`;
        note.textContent = choice.note;
        input.setAttribute('aria-describedby', note.id);
        label.append(input, name, note);
        fieldset.append(label);
    });
    form.addEventListener('change', () => { send.disabled = false; });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const selected = form.querySelector('input:checked');
        if (selected) choose(choices[Number(selected.value)]);
    });
    form.append(fieldset, send);
    $('options').append(form);
}

async function typeOutgoing(thread, text, version) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble out';
    if (!inboxOpen && currentThread === thread) $('messages').append(bubble);
    const chars = Array.from(text);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
        for (let i = 0; i < chars.length; i += 1) {
            bubble.textContent = chars.slice(0, i + 1).join('');
            $('messages').scrollTop = $('messages').scrollHeight;
            await pause(60);
            if (version !== generation) return;
        }
    }
    bubble.remove();
    addMessage(thread, { text, out: true });
}

function alertResult(title, text, label, action) {
    $('resultTitle').textContent = title;
    $('resultText').textContent = text;
    $('resultButton').textContent = label;
    modalAction = action;
    $('result').hidden = false;
    $('resultButton').focus();
}

async function enter(id) {
    const node = story[id];
    if (!node) throw new Error(`Unknown story scene: ${id}`);
    const version = generation;
    scene = id;
    busy = true;
    showChoices();
    for (const message of node.incoming || []) {
        if (version !== generation) return;
        if (message.day || message.note) {
            await pause(450);
            if (version !== generation) return;
            addMessage(message.thread || node.thread, message);
            continue;
        }
        const thread = message.thread || message.from || node.thread;
        typingThread = thread;
        if (!inboxOpen && currentThread === thread) {
            showTyping(thread);
        } else if (inboxOpen) {
            renderInbox();
        }
        await pause(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 240 : 850);
        if (version !== generation) return;
        if (!inboxOpen && currentThread === thread) $('messages').querySelector('.typing')?.remove();
        typingThread = '';
        addMessage(thread, message);
    }
    setAlexMood(sceneMoods[id]);
    const lines = node.incoming.map((message) => describeIncoming(message, node.thread));
    if (id === 'start') lines.unshift($('introText').textContent);
    recordTimeline({
        type: id === 'start' ? 'WHERE YOU START' : 'WHAT HAPPENS NEXT',
        title: id === 'start' ? 'Alex sends you a photo' : node.prompt || node.ending.title,
        lines,
        prompt: node.ending ? '' : 'What do you do?'
    });
    if (node.ending) {
        let saveFailed = false;
        saveProgress('funny_photo', 'text_simulation').catch((error) => {
            console.error('Failed to save course progress:', error);
            if (version !== generation) return;
            saveFailed = true;
            if (!$('result').hidden) {
                $('resultText').textContent += '\n\nProgress could not be saved. Check your connection and try again.';
            }
        });
        showThread(node.thread);
        await pause(readingDelay);
        if (version !== generation) return;
        recordTimeline({
            type: 'YOUR ENDING',
            title: node.ending.title,
            outcome: 'good',
            feedback: node.ending.text
        });
        alertResult(node.ending.title, node.ending.text, 'Start again', restart);
        if (saveFailed) {
            $('resultText').textContent += '\n\nProgress could not be saved. Check your connection and try again.';
        }
    } else {
        busy = false;
        showChoices();
    }
}

async function choose(choice) {
    if (busy || inboxOpen || $('result').hidden === false || currentThread !== story[scene].thread) return;
    busy = true;
    const version = generation;
    showChoices();
    const destination = choice.to || currentThread;
    const lines = [];
    if (choice.photo) lines.push(`Sent Alex's screenshot to ${destination}.`);
    if (choice.text) lines.push(`To ${destination}: ${choice.text}`);
    recordTimeline({
        type: 'YOUR CHOICE',
        title: choice.label,
        lines,
        feedback: choice.notice || '',
        prompt: choice.notice ? 'Try another reply.' : ''
    });
    if (choice.to) showThread(choice.to);
    if (choice.photo) addMessage(choice.to, { ...photo, out: true });
    if (choice.text) {
        await typeOutgoing(choice.to || currentThread, choice.text, version);
        if (version !== generation) return;
    }
    if (choice.notice) {
        if (choice.text || choice.photo) {
            await pause(readingDelay);
            if (version !== generation) return;
        }
        busy = false;
        scene = choice.next;
        alertResult('Think about that choice', choice.notice, 'Try another reply', () => {
            showChoices();
        });
        return;
    }
    await pause(350);
    if (version !== generation) return;
    enter(choice.next);
}

function restart() {
    generation++;
    Object.keys(chats).forEach((key) => delete chats[key]);
    Object.keys(unread).forEach((key) => delete unread[key]);
    Object.keys(activity).forEach((key) => delete activity[key]);
    timeline.length = 0;
    $('timelineCurrent').replaceChildren();
    $('timelineEntries').replaceChildren();
    $('timelineHistory').hidden = true;
    $('timelineHistory').open = false;
    messageOrder = 0;
    typingThread = '';
    alexMood = 'amused';
    paintAlex();
    scene = 'start';
    currentThread = 'Alex';
    busy = true;
    $('result').hidden = true;
    showThread('Alex');
    enter('start');
}

$('startButton').addEventListener('click', () => {
    $('intro').hidden = true;
    restart();
});
$('resultButton').addEventListener('click', () => {
    $('result').hidden = true;
    modalAction();
});
$('backButton').addEventListener('click', showInbox);

window.CommonCourseGameText?.register('funny_photo', 'messages', {
    story,
    photo,
    groupPhoto
}, {}, ['photo', 'groupPhoto']);

showThread('Alex');
paintAlex();
const startReadyAt = Date.now() + 30000;
const startTimer = setInterval(() => {
    const seconds = Math.ceil((startReadyAt - Date.now()) / 1000);
    if (seconds > 0) {
        $('startButton').textContent = `Open Messages (${seconds}s)`;
        return;
    }
    clearInterval(startTimer);
    $('startButton').textContent = 'Open Messages';
    $('startButton').disabled = false;
}, 250);
