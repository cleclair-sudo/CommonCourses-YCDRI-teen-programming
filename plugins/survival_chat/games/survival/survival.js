(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const courseId = window.survivalCourseId;
    const arena = $('arena');
    const canvas = $('world');
    const ctx = canvas.getContext('2d');
    const map = $('escapeMap');
    const mapCtx = map.getContext('2d');
    const canvasReady = Boolean(ctx);
    const wardrobe = $('wardrobe');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrowLayout = window.matchMedia('(max-width: 700px)');
    const player = { x: 7, z: 12, name: 'You' };
    const teammate = { x: 10, z: 10, color: '#b8a489', name: 'skibidi.112613' };
    const appearance = { ...BlockAvatar.defaults };
    const worldSize = 72;
    const obstacles = [
        { x: 6, z: 4, w: 2, d: 2, h: 1.2 },
        { x: 11, z: 8, w: 2, d: 2, h: 1.2 },
        { x: 6, z: 12, w: 2, d: 2, h: 1.2 },
        { x: 3, z: 8, w: 2, d: 2, h: 1.2 },
        { x: 17, z: 5, w: 2, d: 3, h: 1.2 },
        { x: 21, z: 11, w: 3, d: 2, h: 1.2 },
        { x: 12, z: 16, w: 3, d: 2, h: 1.2 },
        { x: 7, z: 21, w: 2, d: 3, h: 1.2 },
        { x: 19, z: 21, w: 2, d: 2, h: 1.2 },
        { x: 31, z: 5, w: 3, d: 2, h: 1.2 },
        { x: 34, z: 14, w: 2, d: 4, h: 1.2 },
        { x: 29, z: 24, w: 3, d: 2, h: 1.2 },
        { x: 34, z: 32, w: 3, d: 2, h: 1.2 },
        { x: 23, z: 33, w: 3, d: 3, h: 1.2 },
        { x: 11, z: 32, w: 3, d: 2, h: 1.2 },
        { x: 3, z: 30, w: 2, d: 3, h: 1.2 },
        { x: 44, z: 5, w: 3, d: 4, h: 1.2 },
        { x: 50, z: 13, w: 2, d: 3, h: 1.2 },
        { x: 42, z: 20, w: 3, d: 2, h: 1.2 },
        { x: 49, z: 31, w: 3, d: 3, h: 1.2 },
        { x: 44, z: 42, w: 2, d: 3, h: 1.2 },
        { x: 32, z: 48, w: 3, d: 2, h: 1.2 },
        { x: 16, z: 45, w: 3, d: 3, h: 1.2 },
        { x: 6, z: 49, w: 2, d: 3, h: 1.2 },
        { x: 25, z: 41, w: 3, d: 2, h: 1.2 },
        { x: 48, z: 50, w: 3, d: 2, h: 1.2 },
        { x: 61, z: 7, w: 3, d: 3, h: 1.2 },
        { x: 65, z: 20, w: 2, d: 4, h: 1.2 },
        { x: 59, z: 32, w: 3, d: 2, h: 1.2 },
        { x: 64, z: 46, w: 3, d: 3, h: 1.2 },
        { x: 60, z: 62, w: 3, d: 2, h: 1.2 },
        { x: 45, z: 65, w: 3, d: 3, h: 1.2 },
        { x: 31, z: 61, w: 3, d: 2, h: 1.2 },
        { x: 18, z: 66, w: 3, d: 2, h: 1.2 },
        { x: 5, z: 59, w: 2, d: 3, h: 1.2 }
    ];
    const zombieTypes = {
        slow: { outfit: 'blue', color: '#264b88', speed: .65 },
        regular: { outfit: 'dino', color: '#4f812d', speed: .85 },
        fast: { outfit: 'red', color: '#b32b2b', speed: 1.05 }
    };
    const zombieOrder = ['slow', 'regular', 'fast'];
    const objectives = [
        { name: 'Fuel can', done: 'Fuel collected! Find the generator.' },
        { name: 'Generator', done: 'Power restored! Find the radio tower.' },
        { name: 'Radio tower', done: 'Rescue called! Run to the blue exit.' }
    ];
    const speeds = {};
    for (const name of Object.keys(SC_SPEED_DEFAULTS)) {
        const value = Number(SC_SETTINGS[name]);
        if (!SC_SETTINGS[name].trim() || !Number.isFinite(value) ||
            value < SC_SPEED_RULES.min || value > SC_SPEED_RULES.max) {
            speeds[name] = Number(SC_SPEED_DEFAULTS[name]);
            console.error(`Survival Chat: invalid ${name} setting:`, SC_SETTINGS[name]);
            $('speedWarning').textContent = 'An invalid speed setting was saved. Defaults are being used for invalid values; correct them in the game editor.';
            $('speedWarning').hidden = false;
        } else {
            speeds[name] = value;
        }
    }
    const exit = { x: 2.5, z: 2.5 };
    const gates = [];
    const gateCount = Math.ceil((worldSize - 2) / 4);
    const gateLength = (worldSize - 2) / gateCount;
    for (let i = 0; i < gateCount; i += 1) {
        const position = 1 + (i + .5) * gateLength;
        gates.push(
            { x: position, z: 1, dx: 0, dz: 1 },
            { x: worldSize - 1, z: position, dx: -1, dz: 0 },
            { x: position, z: worldSize - 1, dx: 0, dz: -1 },
            { x: 1, z: position, dx: 1, dz: 0 }
        );
    }
    let replacements = [];
    let gateIndex = 0;
    let teammateKills = 0;
    let attackReady = 0;
    let attackUntil = 0;
    let attackAngle = 0;
    let slashTargets = [];
    let slashHitAt = 0;
    const slashDuration = .35;
    let routesFinished = 0;
    let checkpoints;
    let zombies;
    let checkpointIndex;
    let respawn;
    let health;
    let deaths = 0;
    let deathTimer = null;
    let gameClock;
    let invincibleUntil = 0;
    let zombiesSlowUntil = 0;
    let keys = new Set();
    let destination = null;
    let width = 0;
    let height = 0;
    let tile = 1;
    let originX = 0;
    let originY = 0;
    let lastFrame = 0;
    let session = 0;
    let step = 0;
    let currentId;
    let currentApp = 'game';
    let currentMessage = 0;
    let ended = false;
    let pending = false;
    let storyTimer = null;
    let queuedStep = null;
    let storyWait = 0;
    let storyDue = 0;
    let returnToReplies = false;
    let pursuitTarget;
    let pursuitPaths;
    const phoneThreads = new Map();
    const playedChoices = [];
    let sceneMessages = [];
    let reviewIndex = 0;

    function cancelStoryTimer() {
        window.clearTimeout(storyTimer);
        storyTimer = null;
        queuedStep = null;
    }

    function pauseStory() {
        if (storyTimer === null) return;
        window.clearTimeout(storyTimer);
        storyTimer = null;
        storyWait = Math.max(0, storyDue - performance.now());
    }

    function resumeStory() {
        const drawerOpen = $('timelineToggle').getAttribute('aria-expanded') === 'true';
        if (!queuedStep || storyTimer !== null || document.hidden || drawerOpen || wardrobe.open || $('intro').open || $('reviewNotes').open) return;
        const action = queuedStep;
        storyDue = performance.now() + storyWait;
        storyTimer = window.setTimeout(() => {
            storyTimer = null;
            queuedStep = null;
            action();
        }, storyWait);
    }

    function queueStory(action, delay) {
        cancelStoryTimer();
        queuedStep = action;
        storyWait = delay;
        resumeStory();
    }

    function readingDelay(text, max = 7000) {
        return Math.max(1600, Math.min(max, text.length * 38 + 600));
    }

    function setTimeline(open, focus = true) {
        document.querySelector('.sc-page').dataset.timelineOpen = String(open);
        $('timelineToggle').setAttribute('aria-expanded', String(open));
        if (open) {
            pauseStory();
            stopMoving();
        }
        else resumeStory();
        if (focus) $(open ? 'timeline' : 'timelineToggle').focus({ preventScroll: true });
    }

    function showReviewNotes() {
        const dialog = $('reviewNotes');
        if (!ended || !playedChoices.length || dialog.open) return;
        reviewIndex = 0;
        renderReviewStep();
        dialog.showModal();
        $('reviewPosition').focus();
    }

    function reviewLine(who, text) {
        const line = document.createElement('p');
        line.dataset.from = who;
        const name = document.createElement('strong');
        name.textContent = who === 'you' ? 'You: ' : `${teammate.name}: `;
        line.append(name, document.createTextNode(text));
        return line;
    }

    function renderReviewStep() {
        const entry = playedChoices[reviewIndex];
        $('reviewPosition').textContent = `Choice ${reviewIndex + 1} of ${playedChoices.length}`;
        $('reviewTime').textContent = entry.time;
        $('reviewSceneTitle').textContent = entry.title;
        $('reviewContext').textContent = entry.context;
        const chat = $('reviewChat');
        chat.replaceChildren();
        for (const message of entry.messages) {
            chat.append(reviewLine(message.who, message.text));
        }
        chat.append(reviewLine('you', entry.reply));
        $('reviewChoice').textContent = entry.label;
        $('reviewLearningText').textContent = entry.note;
        $('reviewLearning').hidden = !entry.note;
        $('reviewNotes').scrollTop = 0;
    }

    function paragraph(text, className) {
        const p = document.createElement('p');
        p.textContent = text;
        if (className) p.className = className;
        return p;
    }

    function log(label, text, kind = 'scene') {
        const list = $('timeline');
        const previous = list.querySelector('[aria-current]');
        if (previous) previous.removeAttribute('aria-current');
        const entry = document.createElement('li');
        entry.className = 'sc-entry';
        entry.dataset.kind = kind;
        entry.setAttribute('aria-current', 'step');
        const title = document.createElement('strong');
        title.textContent = `${String(++step).padStart(2, '0')} / ${label}`;
        entry.append(title, paragraph(text));
        list.prepend(entry);
        list.scrollTop = 0;
    }

    function button(label, action) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.addEventListener('click', action);
        $('choices').append(b);
        return b;
    }

    function showBubble(who, text) {
        $('yourBubble').hidden = true;
        $('theirBubble').hidden = true;
        const bubble = $(who === 'you' ? 'yourBubble' : 'theirBubble');
        const name = document.createElement('strong');
        name.textContent = who === 'you' ? 'You' : teammate.name;
        const message = document.createElement('span');
        message.className = 'sc-bubble-text';
        message.textContent = text;
        bubble.replaceChildren(name, message);
        bubble.hidden = false;
        const log = $('chatHistory');
        const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 24;
        const line = document.createElement('p');
        const label = document.createElement('strong');
        label.textContent = `[${who === 'you' ? 'You' : teammate.name}]: `;
        line.append(label, document.createTextNode(text));
        log.append(line);
        $('chatEmpty').hidden = true;
        if (atBottom) log.scrollTop = log.scrollHeight;
        placeBubbles();
    }

    function phoneMessage(who, text) {
        const message = paragraph(text, 'sc-message');
        message.dataset.from = who;
        message.setAttribute('aria-label', `${who === 'you' ? 'You' : teammate.name}: ${text}`);
        const messages = $('phoneMessages');
        messages.append(message);
        messages.scrollTop = messages.scrollHeight;
        return message;
    }

    function typePhoneMessage(text, done) {
        const message = phoneMessage('you', '');
        message.setAttribute('aria-live', 'off');
        const chars = Array.from(text);
        let index = 0;
        function typeNext() {
            index = Math.min(chars.length, index + 3);
            message.textContent = chars.slice(0, index).join('');
            $('phoneMessages').scrollTop = $('phoneMessages').scrollHeight;
            if (index >= chars.length || reducedMotion.matches) {
                message.textContent = text;
                message.setAttribute('aria-label', `You: ${text}`);
                message.removeAttribute('aria-live');
                done();
                return;
            }
            queueStory(typeNext, 35);
        }
        typeNext();
    }

    function setPhoneView(view) {
        if (currentApp !== 'instagram') return;
        $('instagramPost').hidden = view !== 'post';
        $('directMessages').hidden = view === 'post';
        $('postButton').setAttribute('aria-pressed', String(view === 'post'));
        $('messagesButton').setAttribute('aria-pressed', String(view !== 'post'));
        $('inboxBadge').hidden = view !== 'post' || currentId !== 'instagramThreat';
    }

    function switchApp(scene) {
        const nextApp = scene.app || 'game';
        if (nextApp !== currentApp) stopMoving();
        if (currentApp !== 'game') {
            const typing = $('phoneMessages').querySelector('.sc-typing');
            if (typing) typing.remove();
            phoneThreads.set(currentApp, Array.from($('phoneMessages').children));
        }
        currentApp = nextApp;
        const game = currentApp === 'game';
        $('arenaPanel').hidden = !game;
        $('socialPanel').hidden = game;
        $('yourBubble').hidden = true;
        $('theirBubble').hidden = true;
        $('phoneMessages').replaceChildren(...(phoneThreads.get(currentApp) || []));
        if (game) {
            $('appName').textContent = 'BLOCK SURVIVAL';
            resize();
            return;
        }
        const instagram = currentApp === 'instagram';
        const offline = currentApp === 'offline';
        $('appName').textContent = instagram ? 'INSTAGRAM' : offline ? 'GAME NOTIFICATIONS' : 'TEXT MESSAGES';
        $('phoneTitle').textContent = instagram ? 'Instagram' : offline ? 'Notifications' : 'Messages';
        $('phoneTitle').style.fontFamily = instagram ? '' : 'inherit';
        $('phoneApp').dataset.app = instagram ? 'instagram' : offline ? 'offline' : 'messages';
        $('inboxButton').hidden = !instagram;
        $('phoneNav').hidden = !instagram;
        $('requestLabel').textContent = instagram ? 'Message request / unverified account' : offline ? 'Game notification previews' : 'iMessage';
        $('platformNote').textContent = instagram
            ? 'The conversation continues on Instagram.'
            : offline ? 'You are logged out. Game notifications still appear.'
                : 'The conversation has moved from the game to text messages.';
        $('instagramPost').hidden = !instagram || scene.view !== 'post';
        $('directMessages').hidden = instagram && scene.view === 'post';
        if (instagram) setPhoneView(scene.view || 'messages');
    }

    function showMessage() {
        const scene = SC_STORY[currentId];
        const messages = [...(scene.openingMessages || []), ...scene.messages];
        const message = messages[currentMessage];
        const who = typeof message === 'string' ? 'them' : message.from;
        const text = typeof message === 'string' ? message : message.text;
        const name = who === 'you' ? 'You' : teammate.name;
        $('caption').textContent = `${name}: ${text}`;
        log(name, text, 'message');
        sceneMessages.push({ who, text });
        if (currentApp === 'game') showBubble(who, text);
        else phoneMessage(who, text);
        $('choices').replaceChildren();
        if (currentMessage < messages.length - 1) {
            const next = messages[currentMessage + 1];
            const nextName = typeof next !== 'string' && next.from === 'you' ? 'You' : teammate.name;
            $('flowStatus').textContent = `${nextName} ${nextName === 'You' ? 'are' : 'is'} typing...`;
            if (currentApp !== 'game' && !(currentApp === 'instagram' && scene.view === 'post')) {
                const typing = paragraph('•••', 'sc-typing');
                typing.setAttribute('aria-label', $('flowStatus').textContent);
                $('phoneMessages').append(typing);
                $('phoneMessages').scrollTop = $('phoneMessages').scrollHeight;
            }
            queueStory(() => {
                const typing = $('phoneMessages').querySelector('.sc-typing');
                if (typing) typing.remove();
                currentMessage += 1;
                showMessage();
            }, currentApp === 'game' ? 10000 : readingDelay(text));
        } else if (currentApp === 'game') {
            $('flowStatus').textContent = 'Keep playing while you read the chat.';
            queueStory(showChoices, 10000);
        } else {
            showChoices();
        }
    }

    function showChoices() {
        pending = false;
        if (currentApp === 'game') {
            stopMoving();
            arena.dataset.replyPaused = 'true';
            $('choicePause').hidden = false;
        }
        $('flowStatus').textContent = currentApp === 'game'
            ? 'Game paused. Read the situation, then choose a response.'
            : 'Choose your reply.';
        const scene = SC_STORY[currentId];
        const phoneChat = currentApp === 'texts' ||
            (currentApp === 'instagram' && scene.view !== 'post');
        if (phoneChat) {
            const form = document.createElement('form');
            form.className = 'sc-phone-compose';
            const label = document.createElement('label');
            label.textContent = 'Choose your response';
            const select = document.createElement('select');
            select.required = true;
            const placeholder = document.createElement('option');
            placeholder.value = '';
            placeholder.textContent = 'Choose a response...';
            placeholder.disabled = true;
            placeholder.selected = true;
            select.append(placeholder);
            scene.choices.forEach((choice, index) => {
                const option = document.createElement('option');
                option.value = String(index);
                option.textContent = choice.label;
                select.append(option);
            });
            const send = document.createElement('button');
            send.type = 'submit';
            send.textContent = 'Send';
            send.disabled = true;
            select.addEventListener('change', () => {
                const choice = scene.choices[Number(select.value)];
                send.textContent = (choice.text || choice.label).startsWith('[') ? 'Continue' : 'Send';
                send.disabled = false;
            });
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                if (select.value !== '') choose(scene.choices[Number(select.value)]);
            });
            label.append(select);
            form.append(label, send);
            $('directMessages').append(form);
        } else {
            scene.choices.forEach((choice) => {
                button(choice.label, () => choose(choice));
            });
        }
        if (currentApp === 'game' && !$('chatHistory').contains(document.activeElement)) {
            $('choices').focus({ preventScroll: true });
        }
        if (returnToReplies && document.activeElement === document.body) {
            const control = phoneChat
                ? $('directMessages').querySelector('.sc-phone-compose select')
                : $('choices').querySelector('button');
            if (control) control.focus({ preventScroll: true });
        }
        returnToReplies = false;
    }

    function enter(id) {
        cancelStoryTimer();
        if (id.startsWith('end:')) {
            finish(id.slice(4));
            return;
        }
        const scene = SC_STORY[id];
        if (!scene) throw new Error(`Unknown story scene: ${id}`);
        currentId = id;
        currentMessage = 0;
        sceneMessages = [];
        pending = true;
        arena.dataset.replyPaused = 'false';
        $('choicePause').hidden = true;
        $('caption').textContent = '';
        $('sceneTitle').textContent = scene.title;
        $('sceneTime').textContent = scene.time;
        $('sceneContext').textContent = scene.context;
        $('choices').replaceChildren();
        const composer = $('directMessages').querySelector('.sc-phone-compose');
        if (composer) composer.remove();
        switchApp(scene);
        log(scene.title, scene.context);
        document.querySelector('.sc-scene-copy').scrollTop = 0;
        if (scene.openingMessages?.length || scene.messages.length) showMessage();
        else showChoices();
    }

    function choose(choice) {
        if (ended || pending) return;
        if (choice.app) switchApp(choice);
        if (currentApp === 'game') {
            zombiesSlowUntil = gameClock + .5;
            invincibleUntil = Math.max(invincibleUntil, zombiesSlowUntil);
        }
        pending = true;
        arena.dataset.replyPaused = 'false';
        $('choicePause').hidden = true;
        returnToReplies = true;
        const text = choice.text || choice.label;
        const scene = SC_STORY[currentId];
        playedChoices.push({
            title: scene.title,
            time: scene.time,
            context: scene.context,
            messages: [...sceneMessages],
            label: choice.label,
            reply: text,
            note: choice.tip
        });
        log('Your choice', choice.label, 'choice');
        $('caption').textContent = `You: ${text}`;
        $('choices').replaceChildren();
        const composer = $('directMessages').querySelector('.sc-phone-compose');
        if (composer) composer.remove();
        const continueStory = () => {
            $('flowStatus').textContent = 'Reply sent...';
            queueStory(() => enter(choice.next), currentApp === 'game' ? 10000 : readingDelay(text, 3200));
        };
        if (currentApp === 'game') {
            showBubble('you', text);
        } else if (currentApp !== 'offline' &&
                   (currentApp !== 'instagram' || SC_STORY[currentId].view !== 'post') &&
                   !text.startsWith('[')) {
            $('flowStatus').textContent = 'Typing your reply...';
            typePhoneMessage(text, continueStory);
            return;
        }
        continueStory();
    }

    async function saveProgress() {
        const version = session;
        $('progressStatus').textContent = 'Saving course progress...';
        $('retrySave').hidden = true;
        try {
            const response = await fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ course_id: courseId, module_id: 'survival_chat_path' })
            });
            if (!response.ok) throw new Error(`Progress save returned ${response.status}`);
            const result = await response.json();
            if (result.saved !== true) throw new Error('The server did not confirm the save.');
            if (version === session) $('progressStatus').textContent = '';
        } catch (error) {
            console.error('Survival Chat progress could not be saved:', error);
            if (version === session) {
                $('progressStatus').textContent = 'Progress could not be saved. Check your connection and retry.';
                $('retrySave').hidden = false;
            }
        }
    }

    function finish(id) {
        const ending = SC_ENDINGS[id];
        if (!ending) throw new Error(`Unknown story ending: ${id}`);
        const detail = ending.detail;
        cancelStoryTimer();
        hideDeathNotice();
        ended = true;
        pending = false;
        arena.dataset.replyPaused = 'false';
        $('choicePause').hidden = true;
        keys.clear();
        destination = null;
        $('helpButton').disabled = true;
        $('appearanceButton').disabled = true;
        $('yourBubble').hidden = true;
        $('theirBubble').hidden = true;
        $('feedback').textContent = detail;
        $('feedback').hidden = false;
        $('caption').textContent = '';
        $('flowStatus').textContent = 'Conversation ended.';
        log(ending.kind === 'good' ? 'A safer step' : 'Pause and reflect', ending.title + '. ' + detail, ending.kind);
        $('finishVerdict').textContent = ending.kind === 'good' ? 'A SAFER STEP' : 'PAUSE AND REFLECT';
        $('finishTitle').textContent = ending.title;
        $('finishDetail').textContent = detail;
        $('reviewButton').hidden = playedChoices.length === 0;
        $('choices').replaceChildren();
        const composer = $('directMessages').querySelector('.sc-phone-compose');
        if (composer) composer.remove();
        button('Review ending', () => {
            $('finish').showModal();
            $('finishTitle').focus();
        });
        $('finish').showModal();
        $('finishTitle').focus();
        saveProgress();
    }

    function restart() {
        cancelStoryTimer();
        session += 1;
        phoneThreads.clear();
        playedChoices.length = 0;
        sceneMessages = [];
        reviewIndex = 0;
        currentApp = 'game';
        $('phoneMessages').replaceChildren();
        ended = false;
        pending = false;
        step = 0;
        returnToReplies = false;
        $('finish').close();
        $('reviewNotes').close();
        $('timeline').replaceChildren();
        $('chatHistory').replaceChildren();
        $('chatEmpty').hidden = false;
        $('helpButton').disabled = false;
        $('appearanceButton').disabled = !canvasReady;
        $('progressStatus').textContent = '';
        $('retrySave').hidden = true;
        $('feedback').hidden = true;
        setTimeline(false, false);
        resetWorld();
        $('intro').showModal();
        enter('start');
    }

    function resetWorld() {
        checkpointIndex = 0;
        checkpoints = createCheckpoints();
        pursuitTarget = null;
        pursuitPaths = null;
        health = 3;
        deaths = 0;
        hideDeathNotice();
        gameClock = 0;
        invincibleUntil = 2;
        zombiesSlowUntil = 0;
        replacements = [];
        gateIndex = 0;
        teammateKills = 0;
        attackReady = 0;
        attackUntil = 0;
        attackAngle = 0;
        slashTargets = [];
        slashHitAt = 0;
        routesFinished = 0;
        teammate.next = null;
        keys.clear();
        destination = null;
        respawn = { x: 2.5, z: 3.5 };
        player.x = respawn.x;
        player.z = respawn.z;
        teammate.x = 3.5;
        teammate.z = 3.5;
        player.facing = 'z+';
        zombies = [
            makeZombie(18.5, 10.5, 'slow'),
            makeZombie(21.5, 20.5, 'regular'),
            makeZombie(9.5, 12.5, 'fast'),
            makeZombie(16.5, 2.5, 'regular'),
            makeZombie(25.5, 18.5, 'fast')
        ];
        stopMoving();
        $('arenaNote').textContent = 'Find the orange fuel can. Follow the turquoise map marker!';
        updateEscapeHud();
    }

    function makeZombie(x, z, type) {
        return { x, z, type, name: 'Zombie', next: null, planWait: 0 };
    }

    function spawnAtGate(type) {
        const gate = gates[gateIndex % gates.length];
        gateIndex += 1;
        const zombie = makeZombie(gate.x - gate.dx * .6, gate.z - gate.dz * .6, type);
        zombie.gate = gate;
        zombie.climb = 0;
        zombies.push(zombie);
    }

    function createCheckpoints() {
        const selected = [];
        for (let i = 0; i < objectives.length; i += 1) {
            const options = [];
            for (let x = 2; x < worldSize - 2; x += 1) {
                for (let z = 2; z < worldSize - 2; z += 1) {
                    const point = { x: x + .5, z: z + .5 };
                    const clear = [-.8, .8].every((dx) =>
                        [-.8, .8].every((dz) => canStand(point.x + dx, point.z + dz)));
                    if (!clear || Math.hypot(point.x - exit.x, point.z - exit.z) < 18) continue;
                    if (selected.some((other) => Math.hypot(point.x - other.x, point.z - other.z) < 18)) continue;
                    options.push(point);
                }
            }
            if (!options.length) throw new Error('No open space for another checkpoint.');
            selected.push(options[Math.floor(Math.random() * options.length)]);
        }
        return selected;
    }

    function updateEscapeHud() {
        $('playerHealth').textContent = `Health ${health} / 3`;
        const next = objectives[checkpointIndex]?.name || 'Blue exit';
        $('checkpointCount').textContent = `${checkpointIndex} / ${checkpoints.length} | Next: ${next}`;
        $('teammateKills').textContent = `Skibidi: ${teammateKills} zombies stopped`;
        $('routesFinished').textContent = `Routes ${routesFinished}`;
    }

    function resize() {
        if ($('arenaPanel').hidden) return;
        const box = arena.getBoundingClientRect();
        width = box.width;
        height = box.height;
        tile = Math.max(0, Math.min(width / 45, (height - 65) / 25)) * 1.5;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        placeBubbles();
    }

    function project(x, z, elevation = 0) {
        return {
            x: originX + (x - z) * tile,
            y: originY + (x + z) * tile * .5 - elevation * tile
        };
    }

    function placeBubbles() {
        originX = width / 2 - (player.x - player.z) * tile;
        originY = height * .6 - (player.x + player.z) * tile * .5;
        const speakers = [['yourBubble', player], ['theirBubble', teammate]];
        speakers.forEach(([id, actor]) => {
            const bubble = $(id);
            if (bubble.hidden) return;
            bubble.style.setProperty('--bubble-room', `${Math.max(24, height - 82)}px`);
            const pos = project(actor.x, actor.z, 2.8);
            pos.y -= 34;
            const half = bubble.offsetWidth / 2;
            const center = Math.max(half + 10, Math.min(width - half - 10, pos.x));
            const tail = Math.max(18, Math.min(bubble.offsetWidth - 18, pos.x - center + half));
            bubble.style.left = `${center}px`;
            bubble.style.top = `${Math.min(height - 16, Math.max(bubble.offsetHeight + 10, pos.y))}px`;
            bubble.style.setProperty('--tail-x', `${tail}px`);
        });
    }

    function polygon(points, color, target = ctx) {
        target.fillStyle = color;
        target.beginPath();
        points.forEach((p, index) => {
            if (index === 0) target.moveTo(p.x, p.y);
            else target.lineTo(p.x, p.y);
        });
        target.closePath();
        target.fill();
    }

    function block(x, z, w, d, h, colors, base = 0, target = ctx) {
        const a = project(x, z, base + h);
        const b = project(x + w, z, base + h);
        const c = project(x + w, z + d, base + h);
        const e = project(x, z + d, base + h);
        polygon([e, c, project(x + w, z + d, base), project(x, z + d, base)], colors[1], target);
        polygon([b, c, project(x + w, z + d, base), project(x + w, z, base)], colors[2], target);
        polygon([a, b, c, e], colors[0], target);
    }

    function actorBody(actor, time) {
        const zombie = actor.name === 'Zombie';
        const look = actor === player ? appearance : {
            ...BlockAvatar.defaults,
            outfit: zombie ? zombieTypes[actor.type].outfit : 'tan',
            skin: zombie ? 'zombie' : 'warm',
            hairColor: 'black',
            hat: zombie ? 'none' : 'cap'
        };
        const moving = actor.walking && !reducedMotion.matches;
        const pace = actor === player ? 60 : 100;
        const stride = moving ? Math.sin(time / pace) * .16 : 0;
        let bounce = moving ? Math.abs(Math.sin(time / pace)) * .07 : 0;
        if (zombie && actor.gate && !reducedMotion.matches) {
            bounce += Math.min(actor.climb / .28, (1 - actor.climb) / .4, 1) * 2.1;
        }
        const shadow = project(actor.x, actor.z);
        ctx.beginPath();
        ctx.ellipse(shadow.x, shadow.y, tile * .55, tile * .23, 0, 0, Math.PI * 2);
        ctx.fillStyle = actor === player ? '#f5d65a99' : '#17322555';
        ctx.fill();
        BlockAvatar.draw(block, actor, look, stride, bounce);
        if (actor === teammate) drawSword();
        if (zombie) return;
        const label = project(actor.x, actor.z, 2.65);
        const name = actor === player ? 'YOU' : actor.name;
        ctx.font = 'bold 11px system-ui';
        ctx.textAlign = 'center';
        const span = ctx.measureText(name).width + 12;
        ctx.fillStyle = '#255d87';
        ctx.fillRect(label.x - span / 2, label.y - 13, span, 18);
        ctx.fillStyle = '#fff';
        ctx.fillText(name, label.x, label.y);
    }

    function drawSword() {
        const attacking = gameClock < attackUntil;
        const progress = Math.max(0, Math.min(1, 1 - (attackUntil - gameClock) / slashDuration));
        const facingAngles = { 'x+': 0, 'z+': Math.PI / 2, 'x-': Math.PI, 'z-': -Math.PI / 2 };
        const angle = attacking ? attackAngle : facingAngles[teammate.facing || 'z+'];
        const swing = attacking && !reducedMotion.matches ? -.9 + progress * 1.8 : 0;
        const point = (radius, offset = swing) => project(
            teammate.x + Math.cos(angle + offset) * radius,
            teammate.z + Math.sin(angle + offset) * radius, 1.15);
        const grip = point(.45);
        const guard = point(.8);
        const tip = point(2);
        const length = Math.hypot(tip.x - guard.x, tip.y - guard.y);
        if (!length) return;
        const nx = -(tip.y - guard.y) / length;
        const ny = (tip.x - guard.x) / length;
        const half = tile * .07;
        polygon([
            { x: guard.x + nx * half, y: guard.y + ny * half },
            tip,
            { x: guard.x - nx * half, y: guard.y - ny * half }
        ], '#e4f4ff');
        ctx.lineWidth = Math.max(2, tile * .12);
        ctx.strokeStyle = '#9c6539';
        ctx.beginPath();
        ctx.moveTo(grip.x, grip.y);
        ctx.lineTo(guard.x, guard.y);
        ctx.stroke();
        ctx.strokeStyle = '#ffd66d';
        ctx.beginPath();
        ctx.moveTo(guard.x + nx * tile * .23, guard.y + ny * tile * .23);
        ctx.lineTo(guard.x - nx * tile * .23, guard.y - ny * tile * .23);
        ctx.stroke();
        if (!attacking || reducedMotion.matches) return;
        ctx.strokeStyle = `rgba(255, 244, 173, ${1 - progress * .7})`;
        ctx.lineWidth = Math.max(2, tile * .15);
        ctx.beginPath();
        for (let i = 0; i <= 12; i += 1) {
            const pos = point(2.2, -.9 + progress * 1.8 * i / 12);
            if (i === 0) ctx.moveTo(pos.x, pos.y);
            else ctx.lineTo(pos.x, pos.y);
        }
        ctx.stroke();
    }

    function drawObjective(point) {
        const { x, z } = point;
        if (checkpointIndex === 0) {
            const orange = ['#ffc26b', '#e78b32', '#b75a20'];
            block(x - .35, z - .25, .7, .5, .9, orange, .12);
            block(x - .2, z - .18, .12, .36, .22, orange, 1.02);
            block(x + .08, z - .18, .12, .36, .22, orange, 1.02);
            block(x - .2, z - .18, .4, .36, .1, orange, 1.24);
            block(x - .12, z + .26, .24, .03, .3, ['#fff4cb', '#fff4cb', '#fff4cb'], .45);
            return;
        }
        if (checkpointIndex === 1) {
            block(x - .65, z - .45, 1.3, .9, .9, ['#ffe37c', '#caa438', '#967827'], .12);
            block(x - .5, z - .3, 1, .6, .25, ['#65717b', '#414b55', '#29343e'], 1.02);
            block(x + .4, z - .3, .16, .16, .55, ['#a0adb6', '#697782', '#485560'], 1.27);
            block(x - .3, z + .46, .6, .03, .35, ['#93ffb1', '#48b96a', '#278244'], .4);
            return;
        }
        const metal = ['#c5d7e2', '#8199ac', '#526e85'];
        block(x - .5, z - .35, 1, .7, .6, ['#9ebbed', '#547dbb', '#35578f'], .12);
        block(x - .06, z - .06, .12, .12, 1.8, metal, .72);
        block(x - .55, z - .06, 1.1, .12, .12, metal, 1.8);
        block(x - .32, z - .06, .64, .12, .12, metal, 2.2);
        block(x - .1, z - .1, .2, .2, .16, ['#ffb49c', '#e85f4b', '#b23830'], 2.52);
    }

    function drawGate(gate) {
        const metal = ['#c5d7e2', '#8199ac', '#526e85'];
        const alongX = gate.dz !== 0;
        const half = gateLength / 2;
        for (const offset of [-half, half]) {
            block(gate.x + (alongX ? offset : 0) - .15,
                gate.z + (alongX ? 0 : offset) - .15, .3, .3, 2.1, metal);
        }
        for (const base of [.5, 1.1, 1.7]) {
            block(gate.x - (alongX ? half : .08), gate.z - (alongX ? .08 : half),
                alongX ? gateLength : .16, alongX ? .16 : gateLength, .14, metal, base);
        }
    }

    function drawZombiePreviews() {
        document.querySelectorAll('[data-zombie-preview]').forEach((preview) => {
            const target = preview.getContext('2d');
            if (!target) {
                console.error('Survival Chat: zombie preview Canvas 2D is unavailable.');
                return;
            }
            const projectPreview = (x, z, elevation) => ({
                x: preview.width / 2 + (x - z) * 34,
                y: 123 + (x + z) * 17 - elevation * 34
            });
            const box = (x, z, w, d, h, colors, base = 0) => {
                const a = projectPreview(x, z, base + h);
                const b = projectPreview(x + w, z, base + h);
                const c = projectPreview(x + w, z + d, base + h);
                const e = projectPreview(x, z + d, base + h);
                polygon([e, c, projectPreview(x + w, z + d, base), projectPreview(x, z + d, base)], colors[1], target);
                polygon([b, c, projectPreview(x + w, z + d, base), projectPreview(x + w, z, base)], colors[2], target);
                polygon([a, b, c, e], colors[0], target);
            };
            BlockAvatar.draw(box, { x: 0, z: 0, facing: 'z+' }, {
                ...BlockAvatar.defaults,
                outfit: zombieTypes[preview.dataset.zombiePreview].outfit,
                skin: 'zombie',
                hairColor: 'black',
                hat: 'none'
            });
        });
    }

    function draw(time) {
        if (!ctx || !width) return;
        placeBubbles();
        ctx.clearRect(0, 0, width, height);
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, '#78c9f3');
        sky.addColorStop(1, '#d7f3ff');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#ffffff88';
        [[.13, .16], [.73, .12], [.89, .32]].forEach(([x, y]) => {
            ctx.fillRect(width * x, height * y, 54, 12);
            ctx.fillRect(width * x + 12, height * y - 8, 29, 8);
        });
        block(0, 0, worldSize, worldSize, .4, ['#89c968', '#5b9049', '#47753c'], -.4);
        for (let x = 0; x < worldSize; x += 1) {
            for (let z = 0; z < worldSize; z += 1) {
                const center = project(x + .5, z + .5);
                if (center.x < -tile || center.x > width + tile ||
                    center.y < -tile || center.y > height + tile) continue;
                const path = x === 9 || z === 10;
                const shade = path ? '#d9c89f' : (x + z) % 2 ? '#84c962' : '#8ed36b';
                polygon([project(x, z), project(x + .97, z), project(x + .97, z + .97), project(x, z + .97)], shade);
            }
        }
        const checkpoint = checkpoints[checkpointIndex];
        if (checkpoint) {
            block(checkpoint.x - .8, checkpoint.z - .8, 1.6, 1.6, .12, ['#9df9ef', '#30b8bd', '#16858a']);
            drawObjective(checkpoint);
            const point = project(checkpoint.x, checkpoint.z, 3.1);
            ctx.font = 'bold 10px system-ui';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#164b4b';
            ctx.fillText(objectives[checkpointIndex].name.toUpperCase(), point.x, point.y);
        }
        const unlocked = checkpointIndex === checkpoints.length;
        const exitColors = unlocked
            ? ['#53bdff', '#258dd2', '#1768aa']
            : ['#a7aeb1', '#707b80', '#566267'];
        block(exit.x - .9, exit.z - .9, 1.8, 1.8, .15, exitColors);
        const exitLabel = project(exit.x, exit.z, .5);
        ctx.font = 'bold 10px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#173145';
        ctx.fillText(unlocked ? 'EXIT' : 'LOCKED', exitLabel.x, exitLabel.y);
        const objects = obstacles.map((o) => ({ depth: o.x + o.z + (o.w + o.d) / 2, paint: () => {
            if (o.tree) {
                block(o.x + .3, o.z + .3, .4, .4, 1.1, ['#ba8b5a', '#8c603c', '#70482e']);
                block(o.x - .2, o.z - .2, 1.4, 1.4, 1.2, ['#70bb58', '#4d9b4c', '#378041'], 1);
                block(o.x - .02, o.z - .02, 1.04, 1.04, .55, ['#8bd572', '#61b457', '#48964a'], 2.2);
            } else {
                block(o.x, o.z, o.w, o.d, o.h, ['#e5c998', '#bd9668', '#98734f']);
                block(o.x, o.z, o.w, o.d, .12, ['#ffe0a6', '#dbb581', '#b89065'], o.h);
            }
        } }));
        gates.forEach((gate) => {
            const center = project(gate.x, gate.z, 1);
            const margin = tile * (gateLength + 3);
            if (center.x < -margin || center.x > width + margin ||
                center.y < -margin || center.y > height + margin) return;
            objects.push({ depth: gate.x + gate.z, paint: () => drawGate(gate) });
        });
        [...zombies, teammate, player].forEach((actor) => {
            objects.push({ depth: actor.x + actor.z, paint: () => actorBody(actor, time) });
        });
        objects.sort((a, b) => a.depth - b.depth).forEach((o) => o.paint());
        drawMap();
    }

    function drawMap() {
        if (!mapCtx) return;
        const scale = map.width / worldSize;
        mapCtx.fillStyle = '#d7eac3';
        mapCtx.fillRect(0, 0, map.width, map.height);
        mapCtx.fillStyle = '#8d6743';
        obstacles.forEach((wall) => mapCtx.fillRect(wall.x * scale, wall.z * scale, wall.w * scale, wall.d * scale));
        mapCtx.fillStyle = '#526e85';
        gates.forEach((gate) => {
            const alongX = gate.dz !== 0;
            mapCtx.fillRect((gate.x - (alongX ? gateLength / 2 : .5)) * scale,
                (gate.z - (alongX ? .5 : gateLength / 2)) * scale,
                (alongX ? gateLength : 1) * scale, (alongX ? 1 : gateLength) * scale);
        });
        mapCtx.fillStyle = checkpointIndex === checkpoints.length ? '#258dd2' : '#707b80';
        mapCtx.fillRect((exit.x - .7) * scale, (exit.z - .7) * scale, 1.4 * scale, 1.4 * scale);
        const dot = (actor, color) => {
            mapCtx.beginPath();
            mapCtx.arc(actor.x * scale, actor.z * scale, 4, 0, Math.PI * 2);
            mapCtx.fillStyle = color;
            mapCtx.fill();
        };
        zombies.forEach((zombie) => dot(zombie, zombieTypes[zombie.type].color));
        if (checkpoints[checkpointIndex]) dot(checkpoints[checkpointIndex], '#00aeb0');
        dot(teammate, '#fff3cd');
        dot(player, '#e8a800');
    }

    function canStand(x, z) {
        if (x < .7 || z < .7 || x > worldSize - .7 || z > worldSize - .7) return false;
        return !obstacles.some((o) => x > o.x - .4 && x < o.x + o.w + .4 && z > o.z - .4 && z < o.z + o.d + .4);
    }

    function buildPaths(target) {
        const key = (x, z) => `${x},${z}`;
        const start = target;
        const queue = [start];
        const paths = new Map([[key(...start), null]]);
        for (let i = 0; i < queue.length; i += 1) {
            const [x, z] = queue[i];
            for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                const nx = x + dx;
                const nz = z + dz;
                const id = key(nx, nz);
                if (paths.has(id) || !canStand(nx + .5, nz + .5)) continue;
                paths.set(id, [x, z]);
                queue.push([nx, nz]);
            }
        }
        return paths;
    }

    function clearRoute(x, z, targetX, targetZ) {
        const steps = Math.ceil(Math.hypot(targetX - x, targetZ - z) / .1);
        for (let i = 1; i <= steps; i += 1) {
            const fraction = i / steps;
            if (!canStand(x + (targetX - x) * fraction, z + (targetZ - z) * fraction)) return false;
        }
        return true;
    }

    function nearestOpenCell(x, z, reachable = false) {
        let closest = null;
        let distance = Infinity;
        for (let dx = -1; dx <= 1; dx += 1) {
            for (let dz = -1; dz <= 1; dz += 1) {
                const cx = Math.floor(x) + dx;
                const cz = Math.floor(z) + dz;
                const nextDistance = Math.hypot(cx + .5 - x, cz + .5 - z);
                if (nextDistance < distance && canStand(cx + .5, cz + .5) &&
                    (!reachable || clearRoute(x, z, cx + .5, cz + .5))) {
                    closest = [cx, cz];
                    distance = nextDistance;
                }
            }
        }
        return closest;
    }

    function pathsToPlayer() {
        const target = nearestOpenCell(player.x, player.z);
        if (!target) return null;
        const key = target.join(',');
        if (!pursuitPaths || pursuitTarget !== key) {
            pursuitPaths = buildPaths(target);
            pursuitTarget = key;
        }
        return pursuitPaths;
    }

    function updateTeammate(dt) {
        teammate.walking = false;
        const distance = Math.hypot(player.x - teammate.x, player.z - teammate.z);
        if (distance <= 1.8) {
            teammate.next = null;
        } else {
            let target;
            if (clearRoute(teammate.x, teammate.z, player.x, player.z)) {
                teammate.next = null;
                target = [player.x, player.z];
            } else {
                if (!teammate.next) {
                    const cell = nearestOpenCell(teammate.x, teammate.z, true);
                    const paths = pathsToPlayer();
                    if (cell && paths?.has(cell.join(','))) {
                        const centered = Math.hypot(cell[0] + .5 - teammate.x, cell[1] + .5 - teammate.z) < .001;
                        teammate.next = centered ? paths.get(cell.join(',')) : cell;
                    }
                }
                if (teammate.next) target = teammate.next.map((value) => value + .5);
            }
            if (target) {
                const dx = target[0] - teammate.x;
                const dz = target[1] - teammate.z;
                const length = Math.hypot(dx, dz);
                const speed = speeds.playerSpeed * (distance > 4 ? 1.3 : 1.05);
                const travel = Math.min(length, speed * dt, teammate.next ? length : distance - 1.8);
                if (length > .001) move(teammate, dx / length * travel, dz / length * travel);
                if (!teammate.walking || length <= travel + .001) teammate.next = null;
            }
        }
        if (slashTargets.length && gameClock >= slashHitAt) {
            const defeated = slashTargets.filter((zombie) => zombies.includes(zombie));
            zombies = zombies.filter((zombie) => !defeated.includes(zombie));
            defeated.forEach((zombie) => replacements.push({ type: zombie.type, due: gameClock + 1.5 }));
            teammateKills += defeated.length;
            slashTargets = [];
            updateEscapeHud();
        }
        if (gameClock < attackReady) return;
        const nearby = zombies.filter((zombie) => !zombie.gate &&
            Math.hypot(zombie.x - player.x, zombie.z - player.z) < 1.6 &&
            Math.hypot(zombie.x - teammate.x, zombie.z - teammate.z) < 2.2 &&
            clearRoute(teammate.x, teammate.z, zombie.x, zombie.z));
        nearby.sort((a, b) =>
            Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z));
        const defeated = nearby.slice(0, 1);
        if (!defeated.length) return;
        attackAngle = Math.atan2(defeated[0].z - teammate.z, defeated[0].x - teammate.x);
        slashTargets = defeated;
        slashHitAt = gameClock + slashDuration / 2;
        attackReady = gameClock + 8;
        attackUntil = gameClock + slashDuration;
    }

    function updateZombies(dt) {
        const paths = pathsToPlayer();
        const slowTime = Math.min(dt, Math.max(0, zombiesSlowUntil - (gameClock - dt)));
        const movementTime = dt - slowTime * .8;
        for (const zombie of zombies) {
            if (zombie.gate) {
                zombie.climb = Math.min(1, zombie.climb + movementTime / 1.2);
                const gate = zombie.gate;
                const offset = -.6 + zombie.climb * 2.1;
                zombie.x = gate.x + gate.dx * offset;
                zombie.z = gate.z + gate.dz * offset;
                zombie.facing = gate.dx ? (gate.dx > 0 ? 'x+' : 'x-') : (gate.dz > 0 ? 'z+' : 'z-');
                zombie.walking = true;
                if (zombie.climb === 1) zombie.gate = null;
                continue;
            }
            zombie.planWait = Math.max(0, zombie.planWait - dt);
            if (!zombie.next && zombie.planWait === 0) {
                zombie.next = paths?.get(`${Math.floor(zombie.x)},${Math.floor(zombie.z)}`);
                if (!zombie.next) zombie.planWait = .3;
            }
            zombie.walking = false;
            if (zombie.next) {
                const [x, z] = zombie.next;
                const dx = x + .5 - zombie.x;
                const dz = z + .5 - zombie.z;
                const distance = Math.hypot(dx, dz);
                const speed = speeds.zombieSpeed * zombieTypes[zombie.type].speed + checkpointIndex * .2;
                const step = Math.min(distance, speed * movementTime);
                if (distance > 0) move(zombie, dx / distance * step, dz / distance * step);
                if (distance <= step + .001) {
                    zombie.x = x + .5;
                    zombie.z = z + .5;
                    zombie.next = null;
                }
            }
            if (Math.hypot(zombie.x - player.x, zombie.z - player.z) < .75 && gameClock >= invincibleUntil) {
                hitPlayer();
                break;
            }
        }
    }

    function ordinal(number) {
        const lastTwo = number % 100;
        if (lastTwo >= 11 && lastTwo <= 13) return `${number}th`;
        const suffix = ['th', 'st', 'nd', 'rd'][number % 10] || 'th';
        return `${number}${suffix}`;
    }

    function hideDeathNotice() {
        window.clearTimeout(deathTimer);
        deathTimer = null;
        $('deathNotice').hidden = true;
    }

    function hitPlayer() {
        health -= 1;
        if (health === 0) health = 3;
        deaths += 1;
        $('deathCount').textContent = ordinal(deaths);
        $('deathNotice').hidden = false;
        window.clearTimeout(deathTimer);
        deathTimer = window.setTimeout(hideDeathNotice, 2000);
        updateEscapeHud();
        player.x = respawn.x;
        player.z = respawn.z;
        stopMoving();
        invincibleUntil = gameClock + 2.1;
        $('arenaNote').textContent = 'A zombie tagged you! Back to your last checkpoint.';
    }

    function move(actor, dx, dz) {
        const oldX = actor.x;
        const oldZ = actor.z;
        if (canStand(actor.x + dx, actor.z)) actor.x += dx;
        if (canStand(actor.x, actor.z + dz)) actor.z += dz;
        actor.walking = Math.hypot(actor.x - oldX, actor.z - oldZ) > .001;
        if (actor.walking) {
            const movedX = actor.x - oldX;
            const movedZ = actor.z - oldZ;
            const difference = Math.abs(movedX) - Math.abs(movedZ);
            const faceX = difference > .00001 ||
                (Math.abs(difference) <= .00001 && movedX > 0 && movedZ < 0);
            actor.facing = faceX
                ? (movedX > 0 ? 'x+' : 'x-')
                : (movedZ > 0 ? 'z+' : 'z-');
        }
    }

    function update(dt) {
        gameClock += dt;
        const ready = replacements.filter((entry) => entry.due <= gameClock);
        replacements = replacements.filter((entry) => entry.due > gameClock);
        ready.forEach((entry) => spawnAtGate(entry.type));
        const screenX = Number(keys.has('right')) - Number(keys.has('left'));
        const screenY = Number(keys.has('down')) - Number(keys.has('up'));
        let dx = screenX + screenY;
        let dz = screenY - screenX;
        if (dx || dz) destination = null;
        else if (destination) {
            dx = destination.waypoint[0] + .5 - player.x;
            dz = destination.waypoint[1] + .5 - player.z;
            if (Math.hypot(dx, dz) < .001) {
                const key = destination.waypoint.join(',');
                const next = destination.paths.get(key);
                if (next) {
                    destination.waypoint = next;
                    dx = next[0] + .5 - player.x;
                    dz = next[1] + .5 - player.z;
                } else {
                    destination = null;
                    dx = 0;
                    dz = 0;
                }
            }
        }
        const length = Math.hypot(dx, dz);
        player.walking = false;
        if (length > .001) {
            const distance = destination ? Math.min(length, dt * speeds.playerSpeed) : dt * speeds.playerSpeed;
            move(player, dx / length * distance, dz / length * distance);
            if (destination && !player.walking) {
                destination = null;
                $('arenaNote').textContent = 'The route is blocked. Tap another spot or use the direction controls.';
            }
        }
        updateTeammate(dt);
        updateZombies(dt);
        const checkpoint = checkpoints[checkpointIndex];
        if (checkpoint && Math.hypot(player.x - checkpoint.x, player.z - checkpoint.z) < .9) {
            respawn = { ...checkpoint };
            checkpointIndex += 1;
            const reinforcements = Math.min(2, 14 - zombies.length - replacements.length);
            for (let index = 0; index < reinforcements; index += 1) {
                const type = zombieOrder[(checkpointIndex + index) % zombieOrder.length];
                spawnAtGate(type);
            }
            $('arenaNote').textContent = objectives[checkpointIndex - 1].done + ' More zombies are coming!';
            updateEscapeHud();
        }
        if (checkpointIndex === checkpoints.length && Math.hypot(player.x - exit.x, player.z - exit.z) < .9) {
            routesFinished += 1;
            checkpointIndex = 0;
            checkpoints = createCheckpoints();
            respawn = { x: player.x, z: player.z };
            $('arenaNote').textContent = 'Route complete! Keep surviving: a new fuel can, generator, and radio tower are marked.';
            updateEscapeHud();
        }
    }

    function frame(time) {
        const dt = Math.min((time - lastFrame) / 1000, .04);
        lastFrame = time;
        if (!document.hidden && !$('arenaPanel').hidden && !wardrobe.open) {
            const drawerOpen = $('timelineToggle').getAttribute('aria-expanded') === 'true';
            if (!ended && pending && !drawerOpen && !$('intro').open && !$('finish').open && !$('reviewNotes').open) update(dt);
            draw(time);
        }
        window.requestAnimationFrame(frame);
    }

    const directions = { w: 'up', arrowup: 'up', s: 'down', arrowdown: 'down', a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right' };
    function stopMoving() {
        keys.clear();
        destination = null;
        player.walking = false;
    }

    function movementBlocked(target) {
        const drawerOpen = $('timelineToggle').getAttribute('aria-expanded') === 'true';
        const editing = target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], #timelinePanel, #chatHistory');
        return ended || !pending || document.hidden || $('arenaPanel').hidden || wardrobe.open || $('intro').open || $('finish').open || $('reviewNotes').open || drawerOpen || Boolean(editing);
    }

    window.addEventListener('keydown', (event) => {
        if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.isComposing || movementBlocked(event.target)) return;
        const direction = directions[event.key.toLowerCase()];
        if (!direction) return;
        event.preventDefault();
        destination = null;
        keys.add(direction);
    });
    window.addEventListener('keyup', (event) => {
        const direction = directions[event.key.toLowerCase()];
        if (direction) keys.delete(direction);
    });
    document.addEventListener('focusin', (event) => {
        if (movementBlocked(event.target)) stopMoving();
    });
    window.addEventListener('blur', stopMoving);
    document.addEventListener('visibilitychange', () => {
        stopMoving();
        if (document.hidden) pauseStory();
        else resumeStory();
    });
    window.addEventListener('pagehide', pauseStory);
    window.addEventListener('pageshow', resumeStory);
    BlockAvatar.wardrobe($('appearanceButton'), wardrobe, appearance, () => {}, () => {
        pauseStory();
        stopMoving();
    }, () => {
        stopMoving();
        resumeStory();
    });
    $('timelineToggle').addEventListener('click', () => {
        setTimeline($('timelineToggle').getAttribute('aria-expanded') !== 'true');
    });
    $('closeTimeline').addEventListener('click', () => setTimeline(false));
    narrowLayout.addEventListener('change', () => setTimeline(false, false));
    document.addEventListener('keydown', (event) => {
        if (wardrobe.open || $('reviewNotes').open) return;
        if (event.key === 'Escape' && $('timelineToggle').getAttribute('aria-expanded') === 'true') {
            setTimeline(false);
        }
    });
    document.querySelectorAll('[data-move]').forEach((control) => {
        control.addEventListener('pointerdown', (event) => {
            if (movementBlocked(event.target)) return;
            event.preventDefault();
            control.setPointerCapture(event.pointerId);
            destination = null;
            keys.add(control.dataset.move);
        });
        const release = () => keys.delete(control.dataset.move);
        control.addEventListener('pointerup', release);
        control.addEventListener('pointercancel', release);
        control.addEventListener('lostpointercapture', release);
        control.addEventListener('keydown', (event) => {
            if (movementBlocked(event.target) || ![' ', 'Enter'].includes(event.key)) return;
            event.preventDefault();
            destination = null;
            keys.add(control.dataset.move);
        });
        control.addEventListener('keyup', release);
        control.addEventListener('blur', release);
    });
    canvas.addEventListener('pointerdown', (event) => {
        if (movementBlocked(event.target)) return;
        arena.focus({ preventScroll: true });
        const box = canvas.getBoundingClientRect();
        if (!tile) return;
        const x = (event.clientX - box.left - originX) / tile;
        const z = (event.clientY - box.top - originY) / (tile * .5);
        const target = { x: (x + z) / 2, z: (z - x) / 2 };
        keys.clear();
        destination = null;
        if (target.x < .7 || target.z < .7 || target.x > worldSize - .7 || target.z > worldSize - .7) {
            $('arenaNote').textContent = 'Tap ground inside the island to move.';
            return;
        }
        const goal = nearestOpenCell(target.x, target.z);
        const start = nearestOpenCell(player.x, player.z, true);
        if (!goal || !start) {
            $('arenaNote').textContent = 'Tap closer to an open path, or use the direction controls.';
            return;
        }
        const paths = buildPaths(goal);
        if (!paths.has(start.join(','))) {
            $('arenaNote').textContent = 'No route found. Tap another spot or use the direction controls.';
            return;
        }
        destination = { waypoint: start, paths };
    });
    $('postButton').addEventListener('click', () => setPhoneView('post'));
    $('intro').addEventListener('close', () => {
        resumeStory();
        if (canvasReady) arena.focus({ preventScroll: true });
    });
    $('messagesButton').addEventListener('click', () => setPhoneView('messages'));
    $('inboxButton').addEventListener('click', () => setPhoneView('messages'));
    $('helpButton').addEventListener('click', () => finish('help'));
    $('reviewButton').addEventListener('click', () => {
        $('finish').close();
        showReviewNotes();
    });
    $('reviewNotes').addEventListener('close', () => {
        if (ended && !$('finish').open) {
            $('finish').showModal();
            $('finishTitle').focus();
        }
    });
    $('reviewNext').addEventListener('click', () => {
        if (reviewIndex === playedChoices.length - 1) {
            $('reviewNotes').close();
            return;
        }
        reviewIndex += 1;
        renderReviewStep();
        $('reviewPosition').focus();
    });
    $('restartButton').addEventListener('click', restart);
    $('retrySave').addEventListener('click', saveProgress);
    new ResizeObserver(resize).observe(arena);
    drawZombiePreviews();
    restart();
    if (canvasReady) window.requestAnimationFrame(frame);
    else {
        console.error('Survival Chat: Canvas 2D is unavailable.');
        $('arenaNote').textContent = 'The visual arena is unavailable in this browser. You can still play the full story below.';
    }
})();
