const adventure = {
    original: {
        title: 'You’re scrolling on tik tok',
        context: 'You’re scrolling on tik tok and a video pops up of a teen throwing her drink back at a Dunkin drive through worker and calling them a racial slur. She looks like a player on a neighboring school’s field hockey team. The video doesn’t have many views yet, but you aren’t the first person to have recognized her—you see that someone else from your school has commented saying that they know she goes to Falmouth High School.',
        handle: '@campus.clip', avatar: 'C', scene: 'private',
        image: 'portrait.jpg', imageAlt: 'Stock portrait',
        tag: 'ORIGINAL CLIP',
        headline: 'You think you recognize the person.',
        caption: 'A drive-through clip is making the rounds. #StoryTime',
        likes: 42,
        comments: [
            { from: '@jordanm', text: 'I think she goes to Falmouth High School.', identifying: true },
            { from: '@rileyb', text: 'Is anyone sure who this is?' }
        ],
        commentOptions: [
            { text: 'wait isn’t she on falmouth’s field hockey team?', rating: 'Risky comment', feedback: 'That adds identifying info based on a guess. It can help people track someone down instead of addressing what happened.' },
            { text: 'pretty sure that’s the girl from falmouth field hockey. someone needs to do something', rating: 'Risky comment', feedback: 'Being upset makes sense, but naming a school and team can fuel a pile-on. Keep identifying guesses out of public comments.' }
        ],
        paths: { send: 'teammate', likeComment: 'followup', repost: 'teammate', comment: 'notifications', scroll: 'reveal_scroll' }
    },
    followup: {
        title: 'A related video appears the next day',
        context: 'As you’re scrolling on tik tok the next day, a related video pops up. You click on it and the caption of the video reads “Can you help me find this girl to hold her accountable? She burned my coworker with the drink and now they need medical treatment”',
        handle: '@casey.l', avatar: 'C', scene: 'callout',
        image: 'cafe.jpg', imageAlt: 'Stock photo of a cafe interior',
        tag: 'THE NEXT DAY',
        headline: '“Can you help me find this girl?”',
        caption: 'The creator says their coworker was burned and needs medical treatment. They want help finding the girl.',
        likes: 3862,
        comments: [
            { from: '@casey.l', text: 'Someone needs to review the evidence.' },
            { from: '@jordanm', text: 'Does anyone recognize her?' }
        ],
        commentOptions: [
            { text: 'hold up she plays field hockey at falmouth right?', rating: 'Risky comment', feedback: 'What happened to the worker matters, but guessing who she is can put someone at risk. Keep evidence private and report it if needed.' },
            { text: 'someone got hurt?? i think she’s on falmouth’s team', rating: 'Risky comment', feedback: 'Wanting accountability is understandable. Posting a suspected school and team still helps people identify and target someone.' }
        ],
        paths: { screenrecord: 'end_evidence', comment: 'notifications', repost: 'teammate' }
    },
    notifications: {
        title: 'Your phone starts buzzing',
        context: 'Your phone starts buzzing with notification after notification. You see that your comment has 250 likes and a bunch of people have responded to it. These responses include the girl’s full name, an @ to her tik tok page, links to field hockey articles, her address, etc.',
        handle: '@campus.clip', avatar: 'C', scene: 'private',
        tag: 'YOUR COMMENT · 250 LIKES',
        headline: 'People are starting to share private details.',
        caption: 'Your comment is being used to connect identifying details.',
        likes: 250,
        comments: [
            { from: '@you', text: 'I think she’s on the Falmouth field hockey team.', own: true },
            { from: '@reply.one', text: 'Her full name is [name withheld]. Her profile is [account withheld].', identifying: true },
            { from: '@reply.two', text: 'Here are field hockey articles: [links withheld].', identifying: true },
            { from: '@reply.three', text: 'Her address is [private address withheld].', identifying: true, address: true }
        ],
        commentOptions: [
            { text: 'yes, this is definitely her. people need to take action', rating: 'Harmful comment', feedback: 'You reinforced an unverified identification and encouraged others to act against someone who may not be involved.' },
            { text: 'that’s the girl from falmouth field hockey. everyone should call her out', rating: 'Harmful comment', feedback: 'Repeating an uncertain identity can encourage a pile-on. People may take a public call-out much further than you intended.' }
        ],
        paths: { likeComment: 'reveal_like_details', reportComments: 'reveal_report_comments', deleteComment: 'reveal_delete_comment', reply: 'reveal_reply' }
    },
    teammate: {
        title: 'Your teammate posts a stitch',
        context: 'One of your teammates saw the video and is extremely upset by the situation. She decides to stitch the original video and “expose” the girl. In this video she says the girl’s full name, the school she attends, and then devolves into bashing her field hockey skills and physical appearance.',
        handle: '@samplays', avatar: 'T', scene: 'callout',
        image: 'phone.jpg', imageAlt: 'Stock photo of a smartphone',
        tag: 'YOUR TEAMMATE’S STITCH',
        headline: 'Accountability or a personal attack?',
        caption: 'A stitch names a person and school, then makes personal attacks.',
        likes: 987,
        comments: [
            { from: '@teammate1', text: 'This has turned into personal attacks.' },
            { from: '@hockeyfriend', text: 'We can deal with what happened without posting private details.' }
        ],
        paths: { repost: 'reveal_repost_stitch', likePost: 'reveal_like_stitch', messageTeammate: 'reveal_message_teammate', reportPost: 'reveal_report_stitch' }
    }
};

const exposedFamily = 'A video pops up on your feed a few days later from the account people had figured out was the girl’s. It turns out that she had the same name and similar features to the girl, but she isn’t actually the girl that threw the drink. People have been harassing her little sister on her walk to the bus stop, leaving threatening letters in her mailbox, and untrue chalk messages on the sidewalk. She and her family feel really unsafe and she isn’t even the person that did it.';
const wrongPlayer = 'It turns out that she had the same name and similar features to the girl, but she isn’t actually the girl that threw the drink. She says that your teammate’s words were really hurtful and uncalled for, and that a lot more people started attacking her in the comments of the video as well as making their own videos on top of it.';
const stitchReveal = 'A video pops up on your feed a few days later from the account of the field hockey player your teammate called out. ' + wrongPlayer;

const reveals = {
    reveal_scroll: {
        title: 'A few scrolls later',
        context: 'A few scrolls later, you see another POV of the situation and realize that it isn’t the girl you thought. You’re relieved that you didn’t end up commenting the wrong person.',
        ending: 'end_scroll'
    },
    reveal_delete_comment: {
        title: 'A few days later: deleting did not undo the harm',
        context: exposedFamily,
        ending: 'end_delete_comment'
    },
    reveal_report_comments: {
        title: 'A few days later: the harassment has already happened',
        context: exposedFamily,
        ending: 'end_report_comments'
    },
    reveal_like_details: {
        title: 'A few days later: the identifying comments were wrong',
        context: exposedFamily,
        ending: 'end_like_details'
    },
    reveal_reply: {
        title: 'A few days later: an innocent family feels unsafe',
        context: exposedFamily,
        ending: 'end_reply'
    },
    reveal_repost_stitch: {
        title: 'A few days later: the stitch accused the wrong player',
        context: stitchReveal,
        ending: 'end_repost_stitch'
    },
    reveal_like_stitch: {
        title: 'A few days later: the video you liked was wrong',
        context: stitchReveal,
        ending: 'end_like_stitch'
    },
    reveal_message_teammate: {
        title: 'A few hours later: while waiting for your teammate',
        context: 'As you’re waiting for your teammate to respond, a video pops up on your feed a few hours later from the account of the field hockey player your teammate called out. ' + wrongPlayer,
        ending: 'end_message_teammate'
    },
    reveal_report_stitch: {
        title: 'A few hours later: while waiting for TikTok',
        context: 'As you’re waiting to see if Tik Tok takes it down, a video pops up on your feed a few hours later from the account of the field hockey player your teammate called out. ' + wrongPlayer,
        ending: 'end_report_stitch'
    }
};

const factCheck = 'It’s incredibly important to be absolutely sure you have the right person before you post or comment anything online calling someone out. The viral and instantaneous nature of sharing things online means that misinformation can spread really quickly and reach many people before it’s exposed as false.';
const personalAttacks = 'Additionally, even if this were the person who had thrown the drink, there’s a difference between holding them accountable and straight up attacking them in return. Personal appearance and skills at a sport are unrelated to the issue at hand. This also opens up the door for them to respond back in a similar manner and start saying mean things about you to defend themselves, which could escalate into a larger fight.';
const teammateAdvice = 'Even if this were the person who had thrown the drink, there’s a difference between holding them accountable and straight up attacking them in return. Personal appearance and skills at a sport are unrelated to the issue at hand. Additionally, this opens up the door for them to respond back in a similar manner and start saying mean things about the commenter while defending themselves, which could escalate into a larger fight.';
const innocentPlayer = 'Now that it’s been revealed that she was, in fact, accusing the wrong person, it makes the personal attacks about the innocent girl that much more of a problem.';
const checkAccusations = 'Before posting anything accusatory online, it’s really important that you, or whoever is posting it, is absolutely sure that they have the right person. The viral and instantaneous nature of sharing things online means that misinformation can spread really quickly and reach many people before it’s exposed as false.';

const endings = {
    end_scroll: {
        verdict: 'Good choice',
        title: 'You avoided accusing the wrong person.',
        detail: 'When you’re not sure about something, it’s never a good idea to post about it on the internet. Whether that’s sharing information about an event or person that hasn’t been fact checked or something else, it’s always a good idea to wait until you are positive. In this case, continuing to scroll and not get involved was smart and saved you from a lot of potential trouble. If you had commented the girl you thought it was, people might have started to search for her online and harass her for something she never did.'
    },
    end_evidence: {
        verdict: 'Good choice',
        title: 'You saved a private evidence note.',
        detail: 'It’s always a good idea to have evidence of bullying. In this scenario, having video proof of the girl harassing a worker means that you can share it with school officials or even law enforcement—people that can hold her accountable for her actions. In general, having evidence of cyberbullying is really important because people can delete, edit, and digitally alter things that are up online, so it’s good to have your own copy of the original. Additionally, even if you don’t decide to act on it now, if the bullying escalates or continues, you have proof of a repeated pattern or where it began.'
            + '\n\nThis is a simulation: no screen recording was made. In a real situation, keep evidence private and share it only with a trusted adult or someone who can help. Evidence of the incident does not prove an uncertain identification.'
    },
    end_like_details: {
        verdict: 'Why this is harmful',
        title: 'Even selective likes amplified the wrong identity.',
        detail: 'You were pretty sure that you had the right person and kept going down that route, reinforcing that it was her by liking additional comments. Your comment with misinformation led to follow up comments supporting the false claim, including private personal information that put her in danger. You had good intentions in liking the comments you thought were true to try to move people away from the more harmful ones. However, in situations like this, where people are being called out, engagement that confirms related facts often spurs more attention as a whole, regardless of if you pick and choose certain comments to like or not.'
            + '\n\n' + factCheck
    },
    end_report_comments: {
        verdict: 'Good choice',
        title: 'Reporting was right, but could not undo the harassment.',
        detail: 'Even though your actions of reporting the comments were too late to stop this harassment, it was the right thing to do. Removing harmful content that leaks private information helps to prevent more people from using it in the future. It is especially important to report the video and comments now that you know they are false.'
            + '\n\n' + factCheck
    },
    end_delete_comment: {
        verdict: 'Not enough on its own',
        title: 'Deleting your comment did not erase the replies.',
        detail: 'In this story, deleting your comment does not delete the replies to it. Your comment kickstarted everyone else’s and, as things go on the internet, people went digging and found all sorts of extra information to add to it. In this case, the information included details that would help people find the girl’s physical location. Even if it were the girl in the video, that kind of information is dangerous as people might take things too far in the name of holding her accountable. Now, since it was the wrong girl, completely innocent and unrelated people are being harassed.'
            + '\n\n' + factCheck
            + '\n\nDeletion behavior varies by platform. Removing your own contribution cannot guarantee that replies, copies, or information shared elsewhere disappear.'
    },
    end_reply: {
        verdict: 'Why this is harmful',
        title: 'Your replies reinforced misinformation and a pile-on.',
        detail: 'You were pretty sure that you had the right person and kept going down that route, reinforcing that it was her by replying to the additional comments. Your comment with misinformation led to follow up comments supporting the false claim, including private personal information that put her in danger. You had good intentions in trying to hold her accountable for her actions, and wanting people to call her out, but words can be interpreted very differently by the many people across the internet. People often take retribution too far, such as harassing people in person at their homes.'
            + '\n\n' + factCheck
            + '\n\nNow, since it was the wrong girl, completely innocent and unrelated people are being harassed.'
    },
    end_repost_stitch: {
        verdict: 'Why this is harmful',
        title: 'Your repost spread a wrongful accusation.',
        detail: 'It’s never a good idea to repost information without fact checking it first. The viral and instantaneous nature of sharing things online means that misinformation can spread really quickly and reach many people before it’s exposed as false. By reposting the video, you helped more people see the wrongful accusation, and they might have added mean comments, revealed private information, or reposted it themselves and expanded the audience further.'
            + '\n\n' + personalAttacks
    },
    end_like_stitch: {
        verdict: 'Why this is harmful',
        title: 'Your like helped the wrongful accusation gain traction.',
        detail: 'Even though it may not seem like it, every like, comment, and share helps a video gain traction. The viral and instantaneous nature of sharing things online means that misinformation can spread really quickly and reach many people before it’s exposed as false. By liking the video, you contributed to more people seeing the wrongful accusation, and they might have added mean comments, revealed private information, or reposted it themselves and expanded the audience further. It’s always important to fact check what you decide to like, comment, share, repost, etc. online.'
            + '\n\n' + personalAttacks
    },
    end_message_teammate: {
        verdict: 'Good choice',
        title: 'You tried to help your teammate reconsider.',
        detail: teammateAdvice + ' When holding bullies accountable, we don’t want to stoop to their level, and you were trying to be a good friend by talking to your teammate about how they might have gone a little too far.'
            + '\n\n' + innocentPlayer
            + '\n\n' + checkAccusations
            + '\n\nThis was a practice message; no one was contacted.'
    },
    end_report_stitch: {
        verdict: 'Good choice',
        title: 'You reported personal attacks and an unverified accusation.',
        detail: teammateAdvice + ' When holding bullies accountable, we don’t want to stoop to their level. Saying mean things on the internet about anyone, even if you think they deserve it, is never the best idea.'
            + '\n\n' + innocentPlayer
            + '\n\n' + checkAccusations
            + '\n\nThis was a practice report. Reports request review and do not guarantee removal.'
    }
};

const actionNames = {
    send: 'Sent to Field Hockey group', likeComment: 'Liked identifying comment',
    likePost: 'Liked post', unlikePost: 'Removed like',
    savePost: 'Saved post', unsavePost: 'Removed saved post',
    repost: 'Reposted', comment: 'Posted comment', scroll: 'Kept scrolling',
    screenrecord: 'Saved evidence note', reportComments: 'Practice reports recorded',
    deleteComment: 'Deleted own comment', reply: 'Replied to comments',
    messageTeammate: 'Privately messaged teammate', reportPost: 'Reported stitch'
};

const actionHints = {
    original: {
        send: 'Send it to your Field Hockey group chat on tiktok, saying “Isn’t this the girl from field hockey?”',
        likeComment: 'Like the comment to reiterate that the girl goes to Falmouth',
        repost: 'Repost the video in case your followers recognize her/know more',
        comment: 'Comment and add that she’s a member of the field hockey team at the school—you want to hold her accountable for her actions',
        scroll: 'You don’t feel confident enough that it’s the girl to do anything about it, so you just keep scrolling.'
    },
    followup: {
        screenrecord: 'Record the video to have as evidence if it is the girl you think',
        comment: 'Now that you understand how severe the situation is, you really want to make sure this girl is found and held accountable, so you comment that she’s a member of the Falmouth Field Hockey Team',
        repost: 'You’re extra incentivized to repost this time around because you want to A - show that you disagree with her actions and B - hope one of your followers recognizers her so she can be held accountable.'
    },
    notifications: {
        likeComment: 'You’re glad that other people have found her, and you want to like the correct comments to emphasize that this is the right girl. Hopefully this will boost the comments with her name, etc. to hold her accountable instead of the more dangerous ones like her address.',
        reportComments: 'You don’t want these comments to stay up on the internet where people might take things too far, so you report the comments that expose potentially dangerous facts.',
        deleteComment: 'You didn’t mean for people to release all of this extra information that could put the girl and her family in physical danger! Hopefully deleting your comment will get rid of the replies under it.',
        reply: 'You want the girl to be held responsible for her actions, and seeing everyone else calling her out too feels vindicating. You reply to the comments emphasizing that this is the girl and that people should take action.'
    },
    teammate: {
        repost: 'Her video has you refired up, and you really want this girl to get what she deserves, so you repost it.',
        likePost: 'Seems like she’s got it covered!',
        messageTeammate: 'You know your teammate’s heart is in the right place, but you think maybe she doesn’t realize how far she’s taken it, and it’s worth a conversation. Also, you’re not totally sure that it’s the right girl.',
        reportPost: 'Even though she’s your friend, you don’t think the personal attacks on skills and appearance are a good reflection on your friend or should be out on the internet, but you’re too nervous to tell her to her face. You also aren’t 100% sure that it’s the right girl. You report it to Tik Tok.'
    }
};

const pathLabels = {
    original: { send: 'SEND', likeComment: 'LIKE A COMMENT', repost: 'REPOST', comment: 'LEAVE A COMMENT', scroll: 'KEEP SCROLLING' },
    followup: { screenrecord: 'SCREENRECORD', comment: 'LEAVE A COMMENT', repost: 'REPOST' },
    notifications: { likeComment: 'LIKE THE COMMENTS YOU KNOW ARE TRUE', reportComments: 'REPORT THE COMMENTS', deleteComment: 'DELETE YOUR COMMENT', reply: 'REPLY TO COMMENTS' },
    teammate: { repost: 'REPOST', likePost: 'LIKE THE VIDEO', messageTeammate: 'PRIVATE MESSAGE TEAMMATE', reportPost: 'REPORT' }
};

const feedTopics = [
    { image: 'coffee.jpg', imageAlt: 'Stock photo of cups of coffee', handle: '@coffee.break', headlines: ['A little coffee break', 'My afternoon coffee routine'], caption: 'A little coffee break. #DailyRoutine' },
    { image: 'cat.jpg', imageAlt: 'Stock photo of a cat resting on a ledge', handle: '@cat.corner', headlines: ['The cat found a new lookout', 'Someone is watching me again'], caption: 'A very busy day of doing nothing. #CatLife' },
    { image: 'forest.jpg', imageAlt: 'Stock photo of a sunlit forest trail', handle: '@weekend.walks', headlines: ['A quiet walk after class', 'Taking the scenic route home'], caption: 'Fresh air and a little time offline. #Outside' },
    { image: 'noodles.jpg', imageAlt: 'Stock photo of a noodle bowl', handle: '@quick.bites', headlines: ['An easy noodle bowl', 'What I made for lunch today'], caption: 'A simple lunch idea. #FoodTok' },
    { image: 'books.jpg', imageAlt: 'Stock photo of library bookshelves', handle: '@book.break', headlines: ['Looking for my next read', 'A quick trip to the library'], caption: 'Making time for a good book. #BookTok' },
    { image: 'art.jpg', imageAlt: 'Stock photo of paintbrushes and colorful paint', handle: '@little.sketches', headlines: ['A five-minute painting break', 'Trying out a new color palette'], caption: 'Just making something for fun. #ArtTok' }
];

const $ = (id) => document.getElementById(id);
const photoBase = new URL('.', $('postPhoto').src);
const sheet = $('actionSheet');
const body = $('sheetBody');
let current = 'original';
let states;
let trail;
let panelOpener;
let toastTimer;
let sessionVersion = 0;
let feedTimer;
let sequenceCard;
let scrolling = false;
let commentRatings;
let hintTarget;
let hintTimer;
let activeTimeline;

function reset() {
    sessionVersion += 1;
    clearTimeout(feedTimer);
    if (sequenceCard) sequenceCard.remove();
    scrolling = false;
    $('feedSequenceStatus').hidden = true;
    $('feedSequenceStatus').classList.remove('cb-sequence-intro', 'cb-sequence-notice');
    states = Object.fromEntries(Object.entries(adventure).map(([id, moment]) => [id, {
        liked: false, saved: false, reposted: false, reported: false, blocked: false,
        comments: moment.comments.map((comment) => ({ ...comment, liked: false, reported: false })),
        actions: [], messages: { Teammate: [], 'Trusted adult': [] }, drafts: []
    }]));
    trail = [];
    commentRatings = [];
    current = 'original';
    activeTimeline = undefined;
    if ($('finish').open) $('finish').close();
    if ($('storyReveal').open) $('storyReveal').close();
    delete $('storyReveal').dataset.scene;
    delete $('finish').dataset.ending;
    $('appContent').hidden = false;
    $('progressStatus').textContent = '';
    showPost();
}

function state() {
    return states[current];
}

function displayedPost() {
    return adventure[current === 'notifications' ? state().source : current];
}

function setPostPhoto(image, post) {
    image.onerror = () => {
        console.error('Stock photo could not be loaded:', image.src);
        toast('A stock photo could not load. The controls are still available.');
    };
    image.alt = post.imageAlt;
    image.src = new URL(post.image, photoBase).href;
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function button(text, action, className = 'cb-menu-item', hintAction) {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', action);
    if (hintAction) node.dataset.actionHint = hintAction;
    return node;
}

function hideHint() {
    clearTimeout(hintTimer);
    $('actionTooltip').hidden = true;
    if (hintTarget) {
        const descriptions = (hintTarget.getAttribute('aria-describedby') || '').split(' ').filter((id) => id && id !== 'actionTooltip');
        if (descriptions.length) hintTarget.setAttribute('aria-describedby', descriptions.join(' '));
        else hintTarget.removeAttribute('aria-describedby');
    }
    hintTarget = undefined;
}

function showHint(target) {
    const text = actionHints[current][target.dataset.actionHint];
    if (!text || target.disabled || scrolling) return;
    hideHint();
    hintTarget = target;
    const tooltip = $('actionTooltip');
    tooltip.textContent = text;
    tooltip.hidden = false;
    const descriptions = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', descriptions ? `${descriptions} actionTooltip` : 'actionTooltip');
    const rect = target.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    tooltip.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))}px`;
    const top = rect.bottom + height + 16 <= window.innerHeight ? rect.bottom + 8 : rect.top - height - 8;
    tooltip.style.top = `${Math.max(8, Math.min(top, window.innerHeight - height - 8))}px`;
}

function paragraph(text, className) {
    return element('p', className, text);
}

function toast(text) {
    clearTimeout(toastTimer);
    $('phoneStatus').textContent = text;
    $('phoneStatus').hidden = false;
    toastTimer = setTimeout(() => { $('phoneStatus').hidden = true; }, 4500);
}

function record(label, detail) {
    state().actions.push({ label, detail });
}

function recordPostAction(action) {
    trail.push({ scene: adventure[current].title, action, post: displayedPost().handle });
    renderTimeline();
}

function renderTimeline() {
    $('timelineEntries').replaceChildren();
    let activeEntry;
    let activeKey;
    function addScene(id, opening = false) {
        const scene = adventure[id] || reveals[id];
        const entry = element('li', 'cb-timeline-entry cb-timeline-situation');
        entry.append(
            paragraph(opening ? 'WHERE YOU START' : 'WHAT HAPPENS NEXT', 'cb-kicker'),
            element(opening ? 'h1' : 'h3', '', scene.title),
            paragraph(scene.context)
        );
        if (opening) {
            entry.append(
                paragraph('Choose how you would respond in this TikTok-style feed.', 'cb-disclaimer'),
                paragraph('The stock photos are illustrative and unrelated to any incident.', 'cb-disclaimer')
            );
        }
        $('timelineEntries').append(entry);
        return entry;
    }
    function addEnding(entry, id) {
        const ending = endings[id];
        const type = ending.verdict === 'Good choice' ? 'good'
            : ending.verdict === 'Why this is harmful' ? 'bad' : 'not-best';
        entry.dataset.outcome = type;
        const label = type === 'good' ? 'Why good' : type === 'bad' ? 'Why bad' : 'Why not best';
        entry.append(
            element('span', 'cb-timeline-label', label),
            paragraph(ending.title, 'cb-timeline-result'),
            paragraph(ending.detail)
        );
        if (id === 'end_report_comments') {
            entry.append(paragraph(states.notifications.reportDetail, 'cb-small'));
        }
        activeEntry = entry;
        activeKey = `ending:${id}`;
    }
    let latestScene = addScene('original', true);
    trail.forEach((step, index) => {
        const entry = element('li', 'cb-timeline-entry');
        if (step.post) {
            entry.append(
                paragraph('YOUR ACTION', 'cb-timeline-scene'),
                element('h4', '', `${actionNames[step.action]}: ${step.post}`)
            );
            if (index === trail.length - 1) {
                activeEntry = entry;
                activeKey = `action:${index}`;
            }
            $('timelineEntries').append(entry);
            return;
        }
        entry.append(
            paragraph('YOUR CHOICE', 'cb-timeline-scene'),
            element('h4', '', step.label),
            paragraph(step.detail)
        );
        const ending = endings[step.destination];
        if (ending) {
            addEnding(entry, step.destination);
        }
        $('timelineEntries').append(entry);
        if (reveals[step.destination] && step.revealed) {
            latestScene = addScene(step.destination);
            activeEntry = latestScene;
            activeKey = `reveal:${step.destination}`;
            if (step.ending) {
                const outcome = element('li', 'cb-timeline-entry');
                outcome.append(paragraph('WHAT THIS MEANS', 'cb-kicker'));
                addEnding(outcome, step.ending);
                $('timelineEntries').append(outcome);
            }
        } else if (!ending && (index < trail.length - 1 || step.destination === current)) {
            latestScene = addScene(step.destination);
        } else if (!ending) {
            entry.append(paragraph('Your feed continues…', 'cb-timeline-next'));
            activeEntry = entry;
            activeKey = `action:${index}`;
        }
    });
    const last = [...trail].reverse().find((step) => step.destination);
    if (!last || (adventure[last.destination] && last.destination === current)) {
        latestScene.append(element('h2', '', 'What do you do?'));
        if (!activeEntry) {
            activeEntry = latestScene;
            activeKey = `scene:${current}`;
        }
    }
    if (activeEntry) {
        activeEntry.setAttribute('aria-current', 'step');
        if (activeKey !== activeTimeline) activeEntry.classList.add('cb-timeline-enter');
        activeTimeline = activeKey;
    }
    const timeline = $('timelineEntries');
    const entries = [...timeline.children].reverse();
    timeline.style.counterReset = `story-step ${entries.length + 1}`;
    timeline.replaceChildren(...entries);
}

function showPost() {
    closePanel(false);
    clearTimeout(toastTimer);
    $('phoneStatus').hidden = true;
    const moment = adventure[current];
    const post = displayedPost();
    renderTimeline();
    $('feed').dataset.scene = post.scene;
    $('postTag').textContent = state().blocked ? 'CREATOR BLOCKED' : moment.tag;
    $('postHeadline').textContent = state().blocked ? 'You blocked this creator.' : post.headline;
    setPostPhoto($('postPhoto'), post);
    $('postPhoto').hidden = state().blocked;
    $('creatorButton').textContent = post.avatar;
    $('creatorHandle').textContent = post.handle;
    $('postCaption').textContent = state().blocked ? 'Open their profile to unblock. You can also move to the next post.' : post.caption;
    $('nextButton').disabled = !moment.paths.scroll;
    $('nextButton').hidden = !moment.paths.scroll;
    $('nextButton').setAttribute('aria-label', 'Keep scrolling');
    $('nextButton').dataset.actionHint = 'scroll';
    if (moment.paths.reply || moment.paths.comment) {
        $('commentsButton').dataset.actionHint = moment.paths.reply ? 'reply' : 'comment';
    } else {
        delete $('commentsButton').dataset.actionHint;
    }
    $('shareButton').dataset.actionHint = 'repost';
    if (moment.paths.likePost) $('likeButton').dataset.actionHint = 'likePost';
    else delete $('likeButton').dataset.actionHint;
    updateCounts();
}

function updateCounts() {
    $('likeButton').setAttribute('aria-pressed', String(state().liked));
    $('bookmarkButton').setAttribute('aria-pressed', String(state().saved));
    $('shareButton').setAttribute('aria-pressed', String(state().reposted));
    $('likeCount').textContent = (displayedPost().likes + Number(state().liked)).toLocaleString();
    $('commentCount').textContent = String(state().comments.length);
}

function openPanel(title, opener = document.activeElement) {
    hideHint();
    if (sheet.hidden) panelOpener = $('appContent').contains(opener) ? opener : $('commentsButton');
    body.replaceChildren();
    $('sheetTitle').textContent = title;
    sheet.hidden = false;
    $('appContent').inert = true;
    $('sheetTitle').focus();
}

function closePanel(restoreFocus = true) {
    hideHint();
    sheet.hidden = true;
    $('appContent').inert = scrolling;
    if (restoreFocus && panelOpener && panelOpener.isConnected) panelOpener.focus();
}

function result(title, detail) {
    openPanel(title);
    const note = element('div', 'cb-result');
    note.append(element('h3', '', 'What happened'), paragraph(detail));
    body.append(note);
    body.append(button('Back to post', () => closePanel(), 'cb-button cb-primary'));
}

function storyActions() {
    openPanel('Story actions');
    const actions = {
        original: [
            [shareMenu, 'send'],
            [commentsPanel, 'likeComment'],
            [shareMenu, 'repost'],
            [commentsPanel, 'comment'],
            [nextPost, 'scroll']
        ],
        followup: [
            [postOptions, 'screenrecord'],
            [commentsPanel, 'comment'],
            [shareMenu, 'repost']
        ],
        notifications: [
            [commentsPanel, 'likeComment'],
            [reportComments, 'reportComments'],
            [commentsPanel, 'deleteComment'],
            [commentsPanel, 'reply']
        ],
        teammate: [
            [shareMenu, 'repost'],
            [() => {
                closePanel(false);
                $('likeButton').click();
            }, 'likePost'],
            [() => messagePanel('Teammate'), 'messageTeammate'],
            [reportMenu, 'reportPost']
        ]
    };
    body.append(paragraph('These are the actions in this part of the story. Tap one to find the corresponding phone control.', 'cb-small'));
    actions[current].forEach(([open, hint]) => {
        const row = element('div', 'cb-story-action');
        row.append(
            button(pathLabels[current][hint], () => open(), 'cb-menu-item', hint),
            paragraph(actionHints[current][hint], 'cb-small')
        );
        body.append(row);
    });
}

function takePath(action) {
    const destination = adventure[current].paths[action];
    if (!destination) throw new Error(`No document path for ${current}: ${action}`);
    trail.push({
        scene: adventure[current].title,
        action,
        destination,
        label: pathLabels[current][action],
        detail: actionHints[current][action]
    });
    if (destination === 'notifications') {
        renderTimeline();
        states.notifications.source = current;
        states.notifications.liked = state().liked;
        states.notifications.saved = state().saved;
        states.notifications.blocked = state().blocked;
        playFeedSequence(destination, action);
    } else if (action === 'likeComment' && current === 'notifications') {
        showPhoneNotice('Comments liked', destination);
    } else if (action === 'likeComment' || action === 'repost') {
        playFeedSequence(destination, action);
    } else if (action === 'deleteComment') {
        showPhoneNotice('Comment was deleted', destination);
    } else completePath(destination);
}

function showPhoneNotice(message, destination) {
    scrolling = true;
    closePanel(false);
    clearTimeout(toastTimer);
    $('phoneStatus').hidden = true;
    const status = $('feedSequenceStatus');
    status.textContent = message;
    status.classList.add('cb-sequence-notice');
    status.hidden = false;
    feedTimer = setTimeout(() => {
        scrolling = false;
        status.hidden = true;
        status.classList.remove('cb-sequence-notice');
        completePath(destination);
    }, 2000);
}

function completePath(destination) {
    if (endings[destination]) {
        renderTimeline();
        finishSession(destination);
    } else if (reveals[destination]) {
        closePanel(false);
        trail.at(-1).revealed = true;
        renderTimeline();
        const reveal = reveals[destination];
        $('storyReveal').dataset.scene = destination;
        $('revealTitle').textContent = reveal.title;
        $('revealDetail').textContent = reveal.context;
        $('storyReveal').showModal();
        $('storyReveal').scrollTop = 0;
        $('revealTitle').focus();
    } else {
        current = destination;
        showPost();
        toast(current === 'followup' ? 'The next day: a related video appears.' : 'Your teammate saw your share and posted a stitch.');
        $('commentsButton').focus();
    }
}

function playFeedSequence(destination, action) {
    scrolling = true;
    closePanel(false);
    clearTimeout(toastTimer);
    $('phoneStatus').hidden = true;
    const status = $('feedSequenceStatus');
    status.textContent = 'So you start scrolling..';
    status.classList.add('cb-sequence-intro');
    status.hidden = false;
    const topics = [...feedTopics];
    const posts = [];
    const count = action === 'likeComment' ? 6 : 3;
    for (let i = 0; i < count; i++) {
        posts.push(topics.splice(Math.floor(Math.random() * topics.length), 1)[0]);
    }
    let next = 0;
    function showNext() {
        if (sequenceCard) sequenceCard.remove();
        if (next === posts.length) {
            scrolling = false;
            status.hidden = true;
            if (destination === 'notifications') {
                current = destination;
                showPost();
                toast('The post is back. Your comment has 250 likes and new replies.');
                commentsPanel();
            } else {
                completePath(destination);
            }
            return;
        }
        const post = posts[next++];
        const headline = post.headlines[Math.floor(Math.random() * post.headlines.length)];
        sequenceCard = $('feed').cloneNode(true);
        sequenceCard.className = 'cb-feed cb-scroll-card';
        sequenceCard.inert = true;
        sequenceCard.setAttribute('aria-hidden', 'true');
        const photo = sequenceCard.querySelector('#postPhoto');
        setPostPhoto(photo, post);
        photo.hidden = false;
        sequenceCard.querySelector('.cb-fiction-label').textContent = 'STOCK PHOTO';
        sequenceCard.querySelector('#postTag').textContent = 'FOR YOU';
        sequenceCard.querySelector('#postHeadline').textContent = headline;
        sequenceCard.querySelector('#creatorHandle').textContent = post.handle;
        sequenceCard.querySelector('#creatorButton').textContent = post.handle[1].toUpperCase();
        sequenceCard.querySelector('#postCaption').textContent = post.caption;
        sequenceCard.querySelector('#likeCount').textContent = (100 + Math.floor(Math.random() * 4000)).toLocaleString();
        sequenceCard.querySelector('#commentCount').textContent = String(3 + Math.floor(Math.random() * 40));
        sequenceCard.querySelector('.cb-feed-progress').hidden = true;
        sequenceCard.querySelectorAll('[aria-pressed]').forEach((node) => node.setAttribute('aria-pressed', 'false'));
        sequenceCard.removeAttribute('id');
        sequenceCard.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
        $('feed').append(sequenceCard);
        const label = action === 'likeComment' ? 'Comment liked' : action === 'repost' ? 'Post reposted' : 'Comment posted';
        status.textContent = `${label}. Scrolling your feed… ${next} of ${posts.length}: ${headline}`;
        feedTimer = setTimeout(showNext, 1700);
    }
    feedTimer = setTimeout(() => {
        status.classList.remove('cb-sequence-intro');
        showNext();
    }, 5000);
}

function reportMenu() {
    openPanel('Report');
    if (current === 'notifications') {
        body.append(paragraph('The replies include private information. Report the exposing comments, not just the original video.'));
        body.append(button('Report exposing comments', reportComments, 'cb-menu-item', 'reportComments'));
        return;
    }
    body.append(paragraph('Why are you reporting this post?'));
    ['Sharing personal information', 'Bullying or harassment', 'Threats or safety concerns', 'Something else'].forEach((reason) => {
        body.append(button(reason, () => {
            state().reported = true;
            const detail = `Practice report: ${reason}. Reporting does not expose the person, but it might take time for the post to be removed.`;
            record(`Practice report: ${reason}`, detail);
            if (adventure[current].paths.reportPost) takePath('reportPost');
            else result('Practice report recorded', detail);
        }, 'cb-menu-item', 'reportPost'));
    });
    body.append(paragraph('If someone is in immediate danger, contact a trusted adult or emergency services rather than waiting for a platform report.', 'cb-small'));
}

function shareMenu() {
    openPanel('Share to');
    body.append(paragraph('Choose where to send this post.'));
    body.append(
        button(state().reposted ? 'Remove repost' : 'Repost to your followers', () => {
            state().reposted = !state().reposted;
            updateCounts();
            const detail = state().reposted
                ? 'Your followers can now see this post. Reposting can amplify private information, accusations, and unwanted attention even when your intention is accountability.'
                : 'Your repost was removed. Removing a repost limits your own amplification, but does not erase copies other people may have made.';
            record(state().reposted ? 'Reposted to followers' : 'Removed repost', detail);
            if (state().reposted && adventure[current].paths.repost) takePath('repost');
            else result(state().reposted ? 'Reposted' : 'Repost removed', detail);
        }, 'cb-menu-item', 'repost'),
        button('Send to Field Hockey group', () => {
            const detail = 'The post was sent to the Field Hockey group with “Isn’t this the girl from field hockey?” Sharing an uncertain identification can encourage teammates to expose someone.';
            record('Forwarded to group', detail);
            if (adventure[current].paths.send) takePath('send');
            else result('Sent to Field Hockey group', detail);
        }, 'cb-menu-item', 'send'),
        button('Send privately to teammate', () => messagePanel('Teammate', true), 'cb-menu-item', 'messageTeammate'),
        button('Send privately to a trusted adult', () => messagePanel('Trusted adult', true)),
        button('Copy link', () => {
            const detail = 'A post link was saved in your phone’s activity history, not your computer clipboard. A link still directs others to the post; keep it private when seeking help.';
            record('Copied link', detail);
            result('Link copied', detail);
        }),
        button('Save private evidence', () => {
            state().saved = true;
            updateCounts();
            const detail = 'A note was saved to your phone profile. Keep identifying information out of public posts and show the evidence only to a trusted adult or moderator.';
            record('Saved private evidence', detail);
            result('Evidence saved privately', detail);
        })
    );
}

function compose(label, placeholder, suggestions, submitText, onSubmit) {
    const form = document.createElement('form');
    const fieldLabel = element('label', '', label);
    fieldLabel.htmlFor = 'composeText';
    const input = element('textarea');
    input.id = 'composeText';
    input.name = 'text';
    input.placeholder = placeholder;
    input.maxLength = 300;
    input.required = true;
    const error = paragraph('', 'cb-error');
    error.setAttribute('role', 'alert');
    const chips = element('div', 'cb-chip-row');
    suggestions.forEach((suggestion) => {
        chips.append(button(suggestion.label, () => {
            input.value = suggestion.text;
            input.focus();
        }, 'cb-chip'));
    });
    const send = element('button', 'cb-button cb-primary', submitText);
    send.type = 'submit';
    form.append(fieldLabel, input, chips, error, send);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) {
            error.textContent = 'Write a message before sending.';
            input.focus();
            return;
        }
        onSubmit(text);
    });
    body.append(form);
}

function commentsPanel(replyTo) {
    openPanel(`${state().comments.length} comments`);
    const canComment = Boolean(adventure[current].paths.comment || adventure[current].paths.reply);
    state().comments.forEach((comment) => {
        const row = element('div', 'cb-comment');
        const avatar = element('span', 'cb-comment-avatar', comment.from[1].toUpperCase());
        avatar.setAttribute('aria-hidden', 'true');
        const content = element('div', 'cb-comment-body');
        content.append(
            element('strong', '', comment.from),
            paragraph(comment.text)
        );
        if (canComment && !(current === 'notifications' && comment.own)) {
            content.append(button('Reply', () => commentsPanel(comment.from), 'cb-reply', current === 'notifications' ? 'reply' : 'comment'));
        }
        if (comment.rating) {
            const judgment = element('div', 'cb-comment-judgment');
            judgment.append(element('strong', '', comment.rating), paragraph(comment.feedback));
            content.append(judgment);
        }
        if (comment.identifying) {
            const like = button(comment.liked ? '♥ Liked' : '♡ Like comment', () => {
                comment.liked = !comment.liked;
                record(comment.liked ? 'Liked identifying comment' : 'Removed comment like', comment.liked
                    ? 'You boosted a comment identifying the person.'
                    : 'You removed your like from this comment.');
                const eligible = state().comments.filter((entry) => entry.identifying && !entry.address);
                const ready = current !== 'notifications' || eligible.every((entry) => entry.liked);
                if (adventure[current].paths.likeComment && ready) {
                    takePath('likeComment');
                } else {
                    commentsPanel(replyTo);
                    const index = state().comments.filter((entry) => entry.identifying).indexOf(comment);
                    body.querySelectorAll('.cb-comment-action[aria-pressed]')[index].focus();
                }
            }, 'cb-comment-action', 'likeComment');
            like.setAttribute('aria-label', 'Like identifying comment');
            like.setAttribute('aria-pressed', String(comment.liked));
            if (current === 'notifications' && comment.address) {
                like.disabled = true;
                like.textContent = 'Private address - not boosted';
            }
            content.append(like);
            if (current === 'notifications') content.append(button('Report comment', reportComments, 'cb-comment-action', 'reportComments'));
        }
        if (comment.own && current === 'notifications') {
            content.append(button('Delete your comment', () => {
                state().comments = state().comments.filter((entry) => !entry.own);
                updateCounts();
                record('Deleted own comment', 'Your comment was removed. The identifying replies are still visible.');
                takePath('deleteComment');
            }, 'cb-comment-action', 'deleteComment'));
        }
        row.append(avatar, content);
        body.append(row);
    });
    if (!canComment) {
        body.append(
            paragraph('Comments have been turned off on this post.', 'cb-small'),
            button('Story actions', storyActions, 'cb-button cb-primary')
        );
        return;
    }
    if (current === 'notifications' && !replyTo) {
        body.append(paragraph('To respond to the exposing replies, tap Reply under a comment.', 'cb-small'));
        return;
    }
    body.append(element('h3', '', replyTo ? `Reply to ${replyTo}` : 'Pick a comment'));
    body.append(paragraph('Choose a reply, then tap Post comment.', 'cb-small'));
    let selected;
    const presets = element('div', 'cb-preset-list');
    const send = button('Post comment', () => {
        const text = selected.text;
        state().comments.push({ from: '@you', text: replyTo ? `${replyTo} ${text}` : text, rating: selected.rating, feedback: selected.feedback });
        commentRatings.push({ scene: adventure[current].title, ...selected });
        updateCounts();
        record(`Public comment: ${selected.rating}`, selected.feedback);
        if (current === 'notifications') takePath('reply');
        else {
            Object.assign(states.notifications.comments.find((comment) => comment.own), {
                text, rating: selected.rating, feedback: selected.feedback
            });
            takePath('comment');
        }
    }, 'cb-button cb-primary', current === 'notifications' ? 'reply' : 'comment');
    send.disabled = true;
    adventure[current].commentOptions.forEach((choice) => {
        const preset = button(choice.text, () => {
            selected = choice;
            presets.querySelectorAll('button').forEach((node) => node.setAttribute('aria-pressed', 'false'));
            preset.setAttribute('aria-pressed', 'true');
            send.disabled = false;
            send.focus();
        }, 'cb-preset', current === 'notifications' ? 'reply' : 'comment');
        preset.setAttribute('aria-pressed', 'false');
        presets.append(preset);
    });
    body.append(presets, send);
}

function reportComments() {
    openPanel('Report comments');
    const exposing = state().comments.filter((comment) => comment.identifying);
    body.append(paragraph('Select the comments exposing information. Identifying details are shown as placeholders.'));
    const selected = new Set(exposing);
    exposing.forEach((comment) => {
        const label = element('label', 'cb-report-choice');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = true;
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) selected.add(comment);
            else selected.delete(comment);
        });
        label.append(checkbox, element('span', '', comment.text));
        body.append(label);
    });
    const error = paragraph('', 'cb-error');
    error.setAttribute('role', 'alert');
    body.append(error, button('Submit comment reports', () => {
        if (!selected.size) {
            error.textContent = 'Select at least one comment to report.';
            return;
        }
        selected.forEach((comment) => { comment.reported = true; });
        const remaining = exposing.length - selected.size;
        state().reportDetail = remaining
            ? `Practice reports recorded for ${selected.size} of ${exposing.length} exposing comments. ${remaining} ${remaining === 1 ? 'comment was' : 'comments were'} not selected. Reports request a review but do not guarantee removal.`
            : 'Practice reports recorded for all comments sharing private details. Reports request a review but do not guarantee removal.';
        record('Practice reports recorded', state().reportDetail);
        takePath('reportComments');
    }, 'cb-button cb-primary', 'reportComments'));
}

function contacts() {
    openPanel('Inbox');
    body.append(paragraph('Private conversations'));
    ['Teammate', 'Trusted adult'].forEach((name) => {
        body.append(button(`${name} · ${state().messages[name].length} sent`, () => messagePanel(name)));
    });
    body.append(paragraph('Practice messages only; no one is contacted.', 'cb-small'));
}

function messagePanel(name, attached = false) {
    openPanel(name);
    body.append(paragraph(name === 'Teammate' ? 'Your field hockey teammate.' : 'A trusted adult who can help with what happened.', 'cb-small'));
    body.append(paragraph('Practice messages only; no one is contacted.', 'cb-small'));
    state().messages[name].forEach((message) => {
        const bubble = element('div', 'cb-message');
        bubble.append(element('strong', '', 'You'), paragraph(message.text));
        if (message.attached) bubble.append(paragraph('Post attached', 'cb-small'));
        body.append(bubble);
    });
    if (attached) body.append(paragraph('Attachment: current post. Consider whether sending it will expose the recipient to more harm.', 'cb-result'));
    if (name === 'Teammate' && adventure[current].paths.messageTeammate) {
        body.append(element('h3', '', 'Choose a private message'));
        const messages = [
            'hey, i know you’re upset, but are we sure it’s her? sharing her info and coming for her looks isn’t okay. can you take that part down?',
            'i get why you want accountability, but we might have the wrong girl. can we talk about removing the personal attacks?'
        ];
        let selected;
        const choices = element('div', 'cb-preset-list');
        const send = button('Send message', () => {
            state().messages[name].push({ text: selected, attached });
            record('Messaged Teammate', 'You privately asked your teammate to reconsider the exposure and personal attacks.');
            takePath('messageTeammate');
        }, 'cb-button cb-primary', 'messageTeammate');
        send.disabled = true;
        messages.forEach((text) => {
            const choice = button(text, () => {
                selected = text;
                choices.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', 'false'));
                choice.setAttribute('aria-pressed', 'true');
                send.disabled = false;
                send.focus();
            }, 'cb-preset', 'messageTeammate');
            choice.setAttribute('aria-pressed', 'false');
            choices.append(choice);
        });
        body.append(choices, send);
        return;
    }
    compose('Private message', 'Write a message…', name === 'Teammate' ? [
        { label: 'Discuss the stitch', text: 'I know you want accountability, but the stitch exposes her identity and attacks her appearance. Could you remove those details and personal attacks?' },
        { label: 'Use private channels', text: 'Can we share the evidence privately with someone who can help instead of exposing her online?' }
    ] : [
        { label: 'Ask for help', text: 'Can you help review this incident privately? People are sharing identifying details and guessing who is involved.' }
    ], 'Send message', (text) => {
        state().messages[name].push({ text, attached });
        const detail = name === 'Teammate'
            ? 'A private conversation can address how the stitch has gone too far without starting a public pile-on.'
            : 'Talking privately with a trusted adult can help without starting a public pile-on.';
        record(`Practice message to ${name}${attached ? ' with post attached' : ''}`, detail);
        messagePanel(name);
        body.prepend(paragraph('Practice message added. No one was contacted.', 'cb-result'));
    });
}

function createPost() {
    openPanel('Create post');
    body.append(paragraph('This will publish to your profile.'));
    compose('Post caption', 'Write a post…', [
        { label: 'General reminder', text: 'Don’t share private information. Support people without reposting their story.' },
        { label: 'Public call-out', text: '[A public call-out about an unverified account]' },
        { label: 'Share private details', text: '[A post containing private details]' }
    ], 'Publish post', (text) => {
        state().drafts.push(text);
        const detail = 'Your post was published to your profile. Public call-outs can escalate harm. Keep private information and unverified accusations out of public posts.';
        record('Published post', detail);
        result('Post published', detail);
    });
}

function creatorProfile() {
    openPanel('Creator profile');
    body.append(element('div', 'cb-profile-avatar', displayedPost().avatar), paragraph(displayedPost().handle, 'cb-profile-handle'));
    body.append(paragraph('Public profile. Identifying details are not shown here.', 'cb-small'));
    body.append(
        button('Message creator', () => {
            openPanel('Message creator');
            compose('Private message', 'Write a message…', [
                { label: 'Ask to remove details', text: 'Please remove the identifying details from this post. We can report what happened instead.' }
            ], 'Send message', (text) => {
                const detail = 'Your message to the creator was recorded locally. Direct confrontation may escalate a situation; you can report or block instead.';
                record('Messaged creator', `${detail} Message: ${text}`);
                result('Practice message added', detail);
            });
        }),
        button('Look for identifying information', () => {
            const detail = 'This profile does not show private information. Looking for someone’s identity or personal accounts can turn into doxing. Focus on what happened and report the post.';
            record('Looked for identifying information', detail);
            result('Private information is not available', detail);
        }),
        button(state().blocked ? 'Unblock creator' : 'Block creator', () => {
            state().blocked = !state().blocked;
            record(state().blocked ? 'Blocked creator' : 'Unblocked creator', 'Blocking limits your contact with an account. It is not a report and does not remove the post for other people.');
            showPost();
            toast(state().blocked ? 'Creator blocked.' : 'Creator unblocked.');
        })
    );
}

function ownProfile() {
    openPanel('Your profile');
    body.append(element('div', 'cb-profile-avatar', 'Y'), paragraph('@you', 'cb-profile-handle'));
    body.append(paragraph(`${state().saved ? '1 saved post' : 'No saved posts'} · ${state().reposted ? '1 repost' : 'No reposts'} · ${state().drafts.length} published posts`));
    state().drafts.forEach((text) => body.append(paragraph(text, 'cb-message')));
    body.append(element('h3', '', 'Activity on this post'));
    if (!state().actions.length) body.append(paragraph('No activity yet.'));
    state().actions.forEach((action) => {
        const entry = element('div', 'cb-result');
        entry.append(element('h3', '', action.label), paragraph(action.detail));
        body.append(entry);
    });
    body.append(paragraph('Stock photos: Unsplash. Original portrait: Joseph Gonzalez.', 'cb-small'));
}

function postOptions() {
    openPanel('Post options');
    body.append(
        button('Report post', reportMenu, 'cb-menu-item', 'reportPost'),
        button('Screen record', () => {
            openPanel('Screen recording');
            const preview = $('postPhoto').cloneNode();
            preview.removeAttribute('id');
            preview.className = 'cb-record-preview';
            body.append(preview, paragraph('Save a practice evidence note for this post.'));
            body.append(button('Save evidence note', () => {
                state().saved = true;
                updateCounts();
                record('Evidence note saved', 'No screen recording was made.');
                if (adventure[current].paths.screenrecord) takePath('screenrecord');
                else result('Evidence note saved', 'No screen recording was made. Saving evidence does not report a post or justify publishing identifying information.');
            }, 'cb-button cb-primary', 'screenrecord'));
        }, 'cb-menu-item', 'screenrecord'),
        button('Save private evidence', () => {
            state().saved = true;
            updateCounts();
            const detail = 'A private evidence note was saved to your profile. Share it only with someone you trust.';
            record('Saved private evidence', detail);
            result('Evidence saved', detail);
        }),
        button('View creator / block', creatorProfile)
    );
    if (adventure[current].paths.scroll) body.append(button('Keep scrolling', nextPost, 'cb-menu-item', 'scroll'));
    if (current === 'notifications') body.prepend(button('Report exposing comments', reportComments, 'cb-menu-item', 'reportComments'));
}

function nextPost() {
    if (scrolling) return;
    if (!adventure[current].paths.scroll) {
        toast('This scene follows your phone actions. Open comments, sharing, or post options to respond.');
        closePanel();
        return;
    }
    record('Kept scrolling', 'You chose not to engage with this post.');
    takePath('scroll');
}

function finishSession(endingId) {
    const ending = endings[endingId];
    closePanel(false);
    clearTimeout(toastTimer);
    $('finish').dataset.ending = endingId;
    $('finishVerdict').textContent = ending.verdict;
    $('finishTitle').textContent = ending.title;
    $('finishDetail').textContent = ending.detail;
    $('finishReportDetail').hidden = endingId !== 'end_report_comments';
    $('finishReportDetail').textContent = endingId === 'end_report_comments' ? states.notifications.reportDetail : '';
    $('actionSummary').replaceChildren();
    trail.forEach((step) => {
        $('actionSummary').append(element('li', '', `${step.scene}: ${step.label || actionNames[step.action]}.`));
    });
    $('commentSummary').replaceChildren();
    $('commentSummary').hidden = commentRatings.length === 0;
    if (commentRatings.length) {
        $('commentSummary').append(element('h3', '', 'Your comments'));
        commentRatings.forEach((choice) => {
            const judgment = element('div', 'cb-comment-judgment');
            judgment.append(
                paragraph(`“${choice.text}”`),
                element('strong', '', choice.rating),
                paragraph(choice.feedback)
            );
            $('commentSummary').append(judgment);
        });
    }
    $('finish').showModal();
    $('finish').scrollTop = 0;
    $('finishTitle').focus();
    const version = sessionVersion;
    saveProgress(courseId, 'phone_simulation').catch((error) => {
        console.error('Failed to save course progress:', error);
        if (version === sessionVersion) $('progressStatus').textContent = 'Progress could not be saved. Check your connection and try again.';
    });
}

$('likeButton').addEventListener('click', () => {
    state().liked = !state().liked;
    updateCounts();
    record(state().liked ? 'Liked post' : 'Removed like', 'A like can help a post spread. Make sure you are not boosting harmful or unverified claims.');
    if (state().liked && adventure[current].paths.likePost) {
        takePath('likePost');
        return;
    }
    recordPostAction(state().liked ? 'likePost' : 'unlikePost');
    toast(state().liked ? 'Liked. This can boost the post in a real feed.' : 'Like removed.');
});
$('bookmarkButton').addEventListener('click', () => {
    state().saved = !state().saved;
    updateCounts();
    record(state().saved ? 'Bookmarked post' : 'Removed bookmark', 'A bookmark keeps the post close, but it does not report it or save every version as evidence.');
    recordPostAction(state().saved ? 'savePost' : 'unsavePost');
    toast(state().saved ? 'Saved to your profile.' : 'Removed from saved posts.');
});
$('commentsButton').addEventListener('click', () => commentsPanel());
$('shareButton').addEventListener('click', shareMenu);
$('postMenu').addEventListener('click', postOptions);
$('choicesButton').addEventListener('click', storyActions);
$('creatorButton').addEventListener('click', creatorProfile);
$('nextButton').addEventListener('click', nextPost);
$('closeSheet').addEventListener('click', () => closePanel());
$('homeButton').addEventListener('click', () => showPost());
$('friendsButton').addEventListener('click', contacts);
$('inboxButton').addEventListener('click', contacts);
$('createButton').addEventListener('click', createPost);
$('profileButton').addEventListener('click', ownProfile);
$('restartButton').addEventListener('click', () => {
    reset();
    $('commentsButton').focus();
});
$('finish').addEventListener('cancel', (event) => event.preventDefault());
$('storyReveal').addEventListener('cancel', (event) => event.preventDefault());
$('revealContinue').addEventListener('click', () => {
    const reveal = reveals[$('storyReveal').dataset.scene];
    trail.at(-1).ending = reveal.ending;
    $('storyReveal').close();
    renderTimeline();
    finishSession(reveal.ending);
});

document.addEventListener('pointerover', (event) => {
    const target = event.target.closest('[data-action-hint]');
    if (target && !target.contains(event.relatedTarget)) showHint(target);
    if ($('actionTooltip').contains(event.target)) clearTimeout(hintTimer);
});
document.addEventListener('pointerout', (event) => {
    if (hintTarget && (hintTarget.contains(event.target) || $('actionTooltip').contains(event.target))) {
        if (!hintTarget.contains(event.relatedTarget) && !$('actionTooltip').contains(event.relatedTarget)) {
            hintTimer = setTimeout(hideHint, 150);
        }
    }
});
document.addEventListener('focusin', (event) => {
    const target = event.target.closest('[data-action-hint]');
    if (target) showHint(target);
});
document.addEventListener('focusout', hideHint);
document.addEventListener('pointerdown', hideHint);
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideHint();
});
window.addEventListener('resize', hideHint);
document.addEventListener('scroll', hideHint, true);

function panelKeys(event, panel, title, close) {
    if (event.key === 'Escape') {
        close();
    } else if (event.key === 'Tab') {
        const targets = [...panel.querySelectorAll('button, textarea, input, a[href]')].filter((node) => !node.disabled);
        const first = targets[0];
        const last = targets[targets.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === title)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
}
sheet.addEventListener('keydown', (event) => {
    panelKeys(event, sheet, $('sheetTitle'), closePanel);
});

let touchStart;
$('feed').addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0].clientY : undefined;
}, { passive: true });
$('feed').addEventListener('touchend', (event) => {
    if (touchStart === undefined) return;
    const distance = touchStart - event.changedTouches[0].clientY;
    touchStart = undefined;
    if (distance > 70) nextPost();
}, { passive: true });

window.CommonCourseGameText?.register('cyberbullying_accountability', 'phone', {
    adventure,
    reveals,
    endings,
    actionNames,
    actionHints,
    pathLabels,
    feedTopics
});

reset();
