(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const courseId = window.survivalCourseId;
    const arena = $('arena');
    const canvas = $('world');
    const ctx = canvas.getContext('2d');
    const avatarCanvas = document.createElement('canvas');
    const avatarCtx = avatarCanvas.getContext('2d');
    const outlineCanvas = document.createElement('canvas');
    const outlineCtx = outlineCanvas.getContext('2d');
    const preview = $('avatarPreview');
    const previewCtx = preview.getContext('2d');
    const canvasReady = Boolean(ctx && avatarCtx && outlineCtx && previewCtx);
    const wardrobe = $('wardrobe');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrowLayout = window.matchMedia('(max-width: 700px)');
    const player = { x: 7, z: 12, name: 'You' };
    const teammate = { x: 10, z: 10, color: '#b8a489', name: 'skibidi.112613' };
    const actorScale = 1.3;
    const appearance = {
        pronouns: 'he/him', hair: 'short', hairColor: 'brown',
        outfit: 'hoodie', hat: 'propeller', skin: 'warm'
    };
    // Include projected back corners so labels clear the hats and curls.
    const hatHeights = { none: 3.15, propeller: 3.75, cone: 3.7, crown: 3.4, egg: 3.25 };
    const hairColors = {
        brown: ['#79523c', '#513427', '#33221d'],
        black: ['#4c4654', '#302b38', '#1d1924'],
        blond: ['#ffe2a0', '#d2a351', '#a16e2d'],
        ginger: ['#e7a060', '#b86b36', '#874524'],
        purple: ['#d3a2eb', '#9d62b9', '#673c83']
    };
    const outfits = {
        hoodie: { shirt: ['#fff0dc', '#dec9b3', '#bea78c'], pants: ['#ad4465', '#800020', '#580019'], shoes: ['#ffe091', '#d2a22f', '#a97a15'] },
        banana: { shirt: ['#ffe878', '#e6c349', '#bf962e'], pants: ['#ffe878', '#e6c349', '#bf962e'], shoes: ['#8c6040', '#634129', '#462e20'] },
        disco: { shirt: ['#cbacf6', '#9c6ed5', '#7045a6'], pants: ['#78ced5', '#489da8', '#307783'], shoes: ['#f3f5ff', '#bdc6e0', '#8e9ab8'] },
        dino: { shirt: ['#9fd26e', '#79a84e', '#527d32'], pants: ['#9fd26e', '#79a84e', '#527d32'], shoes: ['#ffe091', '#d2a22f', '#a97a15'] }
    };
    const skinTones = {
        light: ['#ffe2c9', '#e5bea0', '#cba084'],
        warm: ['#f4d6aa', '#d2ae83', '#bd996f'],
        tan: ['#dca571', '#bb8253', '#996640'],
        brown: ['#a97450', '#855335', '#683e29'],
        deep: ['#79513b', '#5b3827', '#42271c']
    };
    const obstacles = [
        { x: 4, z: 4, w: 3, d: 2, h: 2.8, color: ['#75818c', '#475463', '#354250'] },
        { x: 12, z: 5, w: 2, d: 3, h: 1.7, color: ['#a18060', '#776047', '#5b4a39'] },
        { x: 5, z: 14, w: 2, d: 1, h: 1, color: ['#af9875', '#806748', '#665138'] },
        { x: 2, z: 7, w: 1, d: 1, h: 3.4, tree: true },
        { x: 15, z: 3, w: 1, d: 1, h: 3.4, tree: true },
        { x: 14, z: 13, w: 1, d: 1, h: 3.4, tree: true },
        { x: 3, z: 16, w: 1, d: 1, h: 3.4, tree: true }
    ];
    const supplySpots = [[2, 3], [9, 3], [16, 9], [9, 15], [3, 10]];
    let supplies;
    let zombies;
    let round;
    let invincibleUntil = 0;
    let keys = new Set();
    let destination = null;
    let width = 0;
    let height = 0;
    let tile = 1;
    let worldTop = 0;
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
    const phoneThreads = new Map();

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
        const drawerOpen = narrowLayout.matches && $('timelineToggle').getAttribute('aria-expanded') === 'true';
        if (!queuedStep || storyTimer !== null || document.hidden || drawerOpen || wardrobe.open) return;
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
        if (currentApp !== 'game') {
            const typing = $('phoneMessages').querySelector('.sc-typing');
            if (typing) typing.remove();
            phoneThreads.set(currentApp, Array.from($('phoneMessages').children));
        }
        currentApp = scene.app || 'game';
        const game = currentApp === 'game';
        $('arenaPanel').hidden = !game;
        $('socialPanel').hidden = game;
        $('yourBubble').hidden = true;
        $('theirBubble').hidden = true;
        $('phoneMessages').replaceChildren(...(phoneThreads.get(currentApp) || []));
        keys.clear();
        destination = null;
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
        $('requestLabel').textContent = instagram ? 'Message request / unverified account' : offline ? 'Game notification previews' : 'iMessage · Fictional conversation';
        $('platformNote').textContent = instagram
            ? 'The story has switched to the same Instagram-style phone used in the other games. No real accounts are connected.'
            : offline ? 'You are logged out. These are simulated game notifications, not a live game conversation.'
                : 'The story has moved off the game and into personal text messages. No actual number is used.';
        $('instagramPost').hidden = !instagram || scene.view !== 'post';
        $('directMessages').hidden = instagram && scene.view === 'post';
        if (instagram) setPhoneView(scene.view || 'messages');
    }

    function showMessage() {
        const scene = SC_STORY[currentId];
        const text = scene.messages[currentMessage];
        $('caption').textContent = `${teammate.name}: ${text}`;
        log(teammate.name, text, 'message');
        if (currentApp === 'game') showBubble('them', text);
        else phoneMessage('them', text);
        $('choices').replaceChildren();
        if (currentMessage < scene.messages.length - 1) {
            $('flowStatus').textContent = `${teammate.name} is typing...`;
            if (currentApp !== 'game' && !(currentApp === 'instagram' && scene.view === 'post')) {
                const typing = paragraph('•••', 'sc-typing');
                typing.setAttribute('aria-label', `${teammate.name} is typing`);
                $('phoneMessages').append(typing);
                $('phoneMessages').scrollTop = $('phoneMessages').scrollHeight;
            }
            queueStory(() => {
                const typing = $('phoneMessages').querySelector('.sc-typing');
                if (typing) typing.remove();
                currentMessage += 1;
                showMessage();
            }, readingDelay(text));
        } else {
            showChoices();
        }
    }

    function showChoices() {
        pending = false;
        $('flowStatus').textContent = 'Choose your reply.';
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
        pending = true;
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
        if (scene.messages.length) showMessage();
        else showChoices();
    }

    function choose(choice) {
        if (ended || pending) return;
        pending = true;
        returnToReplies = true;
        const text = choice.text || choice.label;
        log('Your choice', choice.label, 'choice');
        $('caption').textContent = `You: ${text}`;
        $('choices').replaceChildren();
        const composer = $('directMessages').querySelector('.sc-phone-compose');
        if (composer) composer.remove();
        if (choice.tip) {
            $('feedback').textContent = `Learning note: ${choice.tip}`;
            $('feedback').hidden = false;
            log('Worth knowing', choice.tip, 'feedback');
        }
        const continueStory = () => {
            $('flowStatus').textContent = 'Reply sent...';
            queueStory(() => enter(choice.next), readingDelay(text, 3200));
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
            if (version === session) $('progressStatus').textContent = 'Course progress saved.';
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
        cancelStoryTimer();
        ended = true;
        pending = false;
        keys.clear();
        destination = null;
        $('helpButton').disabled = true;
        $('appearanceButton').disabled = true;
        $('yourBubble').hidden = true;
        $('theirBubble').hidden = true;
        $('feedback').textContent = ending.detail;
        $('feedback').hidden = false;
        $('caption').textContent = '';
        $('flowStatus').textContent = 'Conversation ended.';
        log(ending.kind === 'good' ? 'A safer step' : 'Pause and reflect', ending.title + '. ' + ending.detail, ending.kind);
        $('finishVerdict').textContent = ending.kind === 'good' ? 'A SAFER STEP' : 'PAUSE AND REFLECT';
        $('finishTitle').textContent = ending.title;
        $('finishDetail').textContent = ending.detail;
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
        currentApp = 'game';
        $('phoneMessages').replaceChildren();
        ended = false;
        pending = false;
        step = 0;
        returnToReplies = false;
        $('finish').close();
        $('timeline').replaceChildren();
        $('helpButton').disabled = false;
        $('appearanceButton').disabled = !canvasReady;
        $('progressStatus').textContent = '';
        $('retrySave').hidden = true;
        $('feedback').hidden = true;
        setTimeline(false, false);
        resetWorld();
        enter('start');
    }

    function resetWorld() {
        player.x = 7;
        player.z = 12;
        teammate.x = 10;
        teammate.z = 10;
        round = 1;
        invincibleUntil = 0;
        keys.clear();
        destination = null;
        resetRound();
        $('arenaNote').textContent = 'Collect 5 supplies. Reach the blue extraction pad.';
    }

    function resetRound() {
        supplies = supplySpots.map(([x, z]) => ({ x, z, found: false }));
        zombies = [
            { x: 2, z: 2, color: '#677d47', name: 'Zombie', homeX: 2, homeZ: 2 },
            { x: 16, z: 6, color: '#677d47', name: 'Zombie', homeX: 16, homeZ: 6 },
            { x: 11, z: 16, color: '#677d47', name: 'Zombie', homeX: 11, homeZ: 16 }
        ];
        $('supplyCount').textContent = 'Supplies 0 / 5';
        $('roundCount').textContent = `Round ${round}`;
    }

    function resize() {
        if ($('arenaPanel').hidden) return;
        const box = arena.getBoundingClientRect();
        width = box.width;
        height = box.height;
        tile = Math.min(width / 39, height / 23);
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        placeBubbles();
        if (wardrobe.open) showAvatarPreview();
    }

    function project(x, z, elevation = 0) {
        return {
            x: width / 2 + (x - z) * tile,
            y: worldTop + (x + z) * tile * .48 - elevation * tile
        };
    }

    function placeBubbles() {
        worldTop = height * .15;
        const speakers = [['yourBubble', player], ['theirBubble', teammate]];
        speakers.forEach(([id, actor]) => {
            const bubble = $(id);
            if (bubble.hidden) return;
            bubble.style.setProperty('--bubble-room', `${Math.max(24, height - 82)}px`);
            const elevation = headHeight(actor);
            const head = (actor.x + actor.z) * tile * .48 - elevation * tile - 34;
            worldTop = Math.max(worldTop, bubble.offsetHeight + 18 - head);
        });
        speakers.forEach(([id, actor]) => {
            const bubble = $(id);
            if (bubble.hidden) return;
            const pos = project(actor.x, actor.z, headHeight(actor));
            pos.y -= 34;
            const half = bubble.offsetWidth / 2;
            const center = Math.max(half + 10, Math.min(width - half - 10, pos.x));
            const tail = Math.max(18, Math.min(bubble.offsetWidth - 18, pos.x - center + half));
            bubble.style.left = `${center}px`;
            bubble.style.top = `${Math.min(height - 16, Math.max(bubble.offsetHeight + 10, pos.y))}px`;
            bubble.style.setProperty('--tail-x', `${tail}px`);
        });
    }

    function headHeight(actor) {
        return (actor === player ? hatHeights[appearance.hat] : 3.3) * actorScale;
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
        polygon([b, c, project(x + w, z + d, base), project(x + w, z, base)], colors[1], target);
        polygon([e, c, project(x + w, z + d, base), project(x, z + d, base)], colors[2], target);
        polygon([a, b, c, e], colors[0], target);
    }

    function actorModel(actor, time, target) {
        const zombie = actor.name === 'Zombie';
        const yours = actor === player;
        const outfit = outfits[appearance.outfit];
        const x = actor.x;
        const z = actor.z;
        let skin = yours ? skinTones[appearance.skin] : skinTones.warm;
        const pants = yours ? outfit.pants : ['#647286', '#394655', '#2c3744'];
        const shirt = yours ? outfit.shirt : [actor.color, '#8f7e69', '#6f604f'];
        if (zombie) {
            skin = ['#a2bf69', '#78964e', '#607c3e'];
            shirt.splice(1, 2, '#53613c', '#404e30');
        }
        const walk = actor.walking && !reducedMotion.matches ? Math.sin(time / 100) * .1 : 0;
        const cube = (a, b, w, d, h, colors, base = 0) => block(a, b, w, d, h, colors, base, target);
        const feet = project(x, z);
        target.save();
        target.translate(feet.x, feet.y);
        target.scale(actorScale, actorScale);
        target.translate(-feet.x, -feet.y);
        if (yours && appearance.outfit === 'dino') {
            cube(x - .2, z - .85, .4, .7, .35, shirt, .65);
            cube(x - .13, z - 1.2, .26, .5, .23, shirt, .72);
            cube(x - .08, z - 1.05, .16, .18, .24, outfit.shoes, .95);
            cube(x - .08, z - .65, .16, .18, .24, outfit.shoes, 1);
        }
        cube(x - .42, z - .25, .3, .46, .7, pants, Math.max(0, walk));
        cube(x + .1, z - .25, .3, .46, .7, pants, Math.max(0, -walk));
        const shoes = yours ? outfit.shoes : ['#7f7567', '#554d44', '#3d3730'];
        const soles = ['#fff0dc', '#d6c9b8', '#ada08f'];
        [-.46, .08].forEach((side, index) => {
            const lift = Math.max(0, index === 0 ? walk : -walk);
            cube(x + side, z - .28, .36, .65, .22, shoes, lift);
            if (!zombie) {
                cube(x + side, z - .28, .36, .65, .06, soles, lift);
                cube(x + side + .1, z + .18, .16, .1, .03, soles, .22 + lift);
            }
        });
        if (yours && appearance.outfit === 'hoodie') {
            cube(x - .42, z - .38, .84, .25, .3, outfit.pants, 1.4);
        }
        cube(x - .43, z - .28, .86, .56, .95, shirt, .65);
        cube(x - .43, z - .28, .86, .56, .1, pants, .65);
        cube(x - .76, z - .23, .28, .46, .85, yours ? shirt : skin, .7 + walk);
        cube(x + .48, z - .23, .28, .46, .85, yours ? shirt : skin, .7 - walk);
        if (yours) {
            cube(x - .76, z - .23, .28, .46, .22, skin, .7 + walk);
            cube(x + .48, z - .23, .28, .46, .22, skin, .7 - walk);
            playerClothing(cube, outfit);
        } else if (!zombie) {
            const pocket = ['#d1b99a', '#a58c70', '#806950'];
            cube(x - .32, z + .28, .23, .05, .25, pocket, 1.13);
            cube(x + .1, z + .28, .23, .05, .25, pocket, 1.13);
        }
        cube(x - .13, z - .12, .26, .24, .18, skin, 1.56);
        cube(x - .35, z - .32, .7, .64, .72, skin, 1.65);
        cube(x - .44, z - .03, .12, .2, .22, skin, 1.9);
        cube(x + .32, z - .03, .12, .2, .22, skin, 1.9);
        if (!zombie) {
            if (yours) {
                playerHair(cube);
                playerHat(cube);
            } else {
                cube(x - .4, z - .36, .8, .72, .16, ['#484c5c', '#303644', '#252b39'], 2.37);
                const hat = ['#b69c7b', '#8e775c', '#6a5844'];
                cube(x - .5, z - .43, 1, .86, .1, hat, 2.53);
                cube(x - .3, z - .27, .6, .54, .28, hat, 2.63);
            }
        }
        actorFace(actor, target);
        target.restore();
    }

    function actorFace(actor, target) {
        const zombie = actor.name === 'Zombie';
        const ink = zombie ? '#304327' : '#35252c';
        const patch = (x, y, w, h, color) => {
            const point = (a, b) => project(actor.x + a, actor.z + .33, b);
            polygon([point(x, y), point(x + w, y), point(x + w, y + h), point(x, y + h)], color, target);
        };
        [-.23, .08].forEach((eye) => {
            patch(eye, 2.03, .16, .19, '#fff8ec');
            patch(eye + .055, 2.05, .08, .14, ink);
            patch(eye, 2.26, .18, .045, ink);
        });
        if (zombie) {
            patch(-.16, 1.81, .3, .1, ink);
            patch(-.08, 1.85, .07, .06, '#f4e4b7');
            patch(.05, 1.81, .07, .06, '#f4e4b7');
            return;
        }
        patch(-.13, 1.82, .25, .055, ink);
        patch(-.18, 1.87, .06, .06, ink);
        patch(.11, 1.87, .06, .06, ink);
    }

    function playerClothing(cube, outfit) {
        const { x, z } = player;
        if (appearance.outfit === 'hoodie') {
            cube(x - .27, z + .28, .54, .05, .22, outfit.pants, .85);
            cube(x - .16, z + .28, .04, .05, .3, outfit.pants, 1.28);
            cube(x + .12, z + .28, .04, .05, .3, outfit.pants, 1.28);
            cube(x - .07, z + .28, .14, .05, .22, outfit.shoes, 1.24);
        } else if (appearance.outfit === 'banana') {
            for (let i = 0; i < 3; i += 1) {
                cube(x - .22 + i * .15, z + .28, .12, .05, .1, outfit.shoes, .85 + i * .23);
            }
        } else if (appearance.outfit === 'disco') {
            cube(x - .25, z + .28, .5, .08, .35, outfit.shoes, 1.05);
            cube(x - .08, z + .37, .16, .04, .13, outfit.pants, 1.15);
            cube(x - .85, z - .28, .4, .56, .16, outfit.shoes, 1.5);
            cube(x + .45, z - .28, .4, .56, .16, outfit.shoes, 1.5);
        } else if (appearance.outfit === 'dino') {
            cube(x - .3, z + .28, .6, .08, .72, outfit.shoes, .74);
        }
    }

    function playerHair(cube) {
        if (appearance.hair === 'bald') return;
        const { x, z } = player;
        const hair = hairColors[appearance.hairColor];
        cube(x - .4, z - .36, .8, .72, .16, hair, 2.37);
        if (appearance.hair === 'pigtails') {
            const ties = ['#c76585', '#800020', '#580019'];
            cube(x - .67, z - .25, .28, .5, .95, hair, 1.48);
            cube(x + .39, z - .25, .28, .5, .95, hair, 1.48);
            cube(x - .61, z - .2, .22, .45, .2, hair, 1.3);
            cube(x + .39, z - .2, .22, .45, .2, hair, 1.3);
            cube(x - .68, z - .26, .3, .52, .12, ties, 1.9);
            cube(x + .38, z - .26, .3, .52, .12, ties, 1.9);
            cube(x - .35, z + .24, .26, .12, .17, hair, 2.2);
        } else if (appearance.hair === 'bob') {
            cube(x - .48, z - .4, .18, .78, .65, hair, 1.85);
            cube(x + .3, z - .4, .18, .78, .65, hair, 1.85);
            cube(x - .3, z + .24, .6, .13, .15, hair, 2.22);
        } else if (appearance.hair === 'curls') {
            [[-.48, -.35], [.2, -.35], [-.5, .12], [.24, .12]].forEach(([a, b], index) => {
                cube(x + a, z + b, .3, .3, .3, hair, 2.14 + (index % 2) * .06);
            });
            if (appearance.hat === 'none') {
                cube(x - .36, z - .27, .37, .38, .23, hair, 2.53);
                cube(x + .01, z - .15, .32, .38, .2, hair, 2.5);
            }
        } else {
            cube(x - .35, z + .24, .32, .12, .2, hair, 2.17);
            cube(x - .03, z + .24, .2, .12, .13, hair, 2.24);
            if (appearance.hat === 'none') {
                cube(x - .3, z - .22, .42, .38, .13, hair, 2.53);
            }
        }
    }

    function playerHat(cube) {
        const { x, z } = player;
        const gold = ['#ffe091', '#d2a22f', '#a97a15'];
        const maroon = ['#c76585', '#800020', '#580019'];
        const white = ['#fff9e7', '#ded6c4', '#bfb6a3'];
        if (appearance.hat === 'propeller') {
            cube(x - .48, z - .4, .96, .8, .12, gold, 2.52);
            cube(x - .32, z - .28, .64, .56, .27, maroon, 2.64);
            cube(x - .05, z - .05, .1, .1, .3, gold, 2.91);
            cube(x - .65, z - .09, 1.3, .18, .07, gold, 3.21);
            cube(x - .09, z - .5, .18, 1, .07, maroon, 3.21);
        } else if (appearance.hat === 'cone') {
            const orange = ['#ffb35a', '#f08232', '#c75b20'];
            cube(x - .52, z - .45, 1.04, .9, .12, orange, 2.53);
            cube(x - .3, z - .28, .6, .56, .27, orange, 2.65);
            cube(x - .22, z - .21, .44, .42, .2, white, 2.92);
            cube(x - .13, z - .12, .26, .24, .33, orange, 3.12);
        } else if (appearance.hat === 'crown') {
            cube(x - .34, z - .3, .68, .6, .22, gold, 2.53);
            [[-.34, -.3], [.2, -.3], [-.34, .16], [.2, .16], [-.07, .16]].forEach(([a, b]) => {
                cube(x + a, z + b, .14, .14, .26, gold, 2.75);
            });
        } else if (appearance.hat === 'egg') {
            cube(x - .58, z - .45, 1.16, .9, .13, white, 2.53);
            cube(x - .24, z - .21, .48, .42, .22, gold, 2.66);
        }
    }

    function playerSprite(time) {
        const pos = project(player.x, player.z);
        const left = Math.floor(pos.x - tile * 2.1 * actorScale - 6);
        const top = Math.floor(pos.y - tile * 4.3 * actorScale - 6);
        const w = Math.ceil(tile * 4.2 * actorScale + 12);
        const h = Math.ceil(tile * 5.3 * actorScale + 12);
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.ceil(w * ratio);
        const pixelHeight = Math.ceil(h * ratio);
        if (avatarCanvas.width !== pixelWidth || avatarCanvas.height !== pixelHeight) {
            avatarCanvas.width = pixelWidth;
            avatarCanvas.height = pixelHeight;
            outlineCanvas.width = pixelWidth;
            outlineCanvas.height = pixelHeight;
        }
        avatarCtx.setTransform(1, 0, 0, 1, 0, 0);
        avatarCtx.clearRect(0, 0, pixelWidth, pixelHeight);
        avatarCtx.setTransform(ratio, 0, 0, ratio, -left * ratio, -top * ratio);
        actorModel(player, time, avatarCtx);
        outlineCtx.clearRect(0, 0, pixelWidth, pixelHeight);
        outlineCtx.drawImage(avatarCanvas, 0, 0);
        outlineCtx.globalCompositeOperation = 'source-in';
        outlineCtx.fillStyle = '#800020';
        outlineCtx.fillRect(0, 0, outlineCanvas.width, outlineCanvas.height);
        outlineCtx.globalCompositeOperation = 'source-over';
        return { left, top, w, h };
    }

    function outlinedPlayer(target, x, y, w, h) {
        const border = 2.5;
        // Outline the complete silhouette, not the seams between body blocks.
        for (let i = 0; i < 8; i += 1) {
            const angle = i * Math.PI / 4;
            target.drawImage(outlineCanvas, x + Math.cos(angle) * border, y + Math.sin(angle) * border, w, h);
        }
        target.drawImage(avatarCanvas, x, y, w, h);
    }

    function actorBody(actor, time) {
        if (actor === player) {
            const sprite = playerSprite(time);
            outlinedPlayer(ctx, sprite.left, sprite.top, sprite.w, sprite.h);
        } else {
            actorModel(actor, time, ctx);
        }
        if (actor.name === 'Zombie') return;
        const label = project(actor.x, actor.z, headHeight(actor));
        label.y -= 14;
        ctx.font = '600 11px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = actor === player ? '#800020' : '#08131ccc';
        const name = actor === player ? `You (${appearance.pronouns})` : actor.name;
        const span = ctx.measureText(name).width + 12;
        ctx.fillRect(label.x - span / 2, label.y - 12, span, 18);
        ctx.fillStyle = '#fff';
        ctx.fillText(name, label.x, label.y);
    }

    function showAvatarPreview() {
        const sprite = playerSprite(0);
        previewCtx.clearRect(0, 0, preview.width, preview.height);
        const scale = Math.min((preview.width - 32) / sprite.w, (preview.height - 32) / sprite.h);
        const w = sprite.w * scale;
        const h = sprite.h * scale;
        previewCtx.imageSmoothingEnabled = false;
        outlinedPlayer(previewCtx, (preview.width - w) / 2, (preview.height - h) / 2, w, h);
        const hair = $('hairSelect').selectedOptions[0].textContent;
        const hairColor = $('hairColorSelect').selectedOptions[0].textContent;
        const outfit = $('outfitSelect').selectedOptions[0].textContent;
        const hat = $('hatSelect').selectedOptions[0].textContent;
        const skin = $('skinSelect').selectedOptions[0].textContent;
        const hairDescription = appearance.hair === 'bald'
            ? 'bald'
            : `${hairColor.toLowerCase()} ${hair.toLowerCase()}`;
        $('hairColorSelect').disabled = appearance.hair === 'bald';
        $('avatarSummary').textContent = `You (${appearance.pronouns}). Always outlined in maroon.`;
        const description = `Your avatar: ${appearance.pronouns}, ${hairDescription}, ${outfit}, ${hat}, ${skin.toLowerCase()} skin, outlined in maroon.`;
        preview.setAttribute('aria-label', description);
    }

    function draw(time) {
        if (!ctx || !width) return;
        placeBubbles();
        ctx.clearRect(0, 0, width, height);
        const sky = ctx.createLinearGradient(0, 0, 0, height);
        sky.addColorStop(0, '#503144');
        sky.addColorStop(1, '#261d2a');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, height);
        block(0, 0, 18, 18, .4, ['#536c4d', '#34493e', '#283c35'], -.4);
        for (let x = 0; x < 18; x += 1) {
            for (let z = 0; z < 18; z += 1) {
                const path = x === 9 || z === 10;
                const shade = path ? '#8b8b72' : (x + z) % 2 ? '#58744e' : '#526c49';
                polygon([project(x, z), project(x + .97, z), project(x + .97, z + .97), project(x, z + .97)], shade);
            }
        }
        block(15.2, 15.2, 1.8, 1.8, .13, ['#6bd4ee', '#378baf', '#276482']);
        const extraction = project(16, 16, .3);
        ctx.font = 'bold 10px system-ui';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#d5faff';
        ctx.fillText('EXTRACT', extraction.x, extraction.y);
        const objects = obstacles.map((o) => ({ depth: o.x + o.z + (o.w + o.d) / 2, paint: () => {
            if (o.tree) {
                block(o.x + .3, o.z + .3, .4, .4, 1.6, ['#907557', '#6b533c', '#554330']);
                block(o.x - .3, o.z - .3, 1.6, 1.6, 1.8, ['#70916a', '#4b704e', '#36583f'], 1.4);
            } else {
                block(o.x, o.z, o.w, o.d, o.h, o.color);
                block(o.x + .15, o.z + .15, o.w - .3, o.d - .3, .15, ['#a0abb2', '#616f7c', '#56636f'], o.h);
            }
        } }));
        supplies.filter((s) => !s.found).forEach((s) => {
            objects.push({ depth: s.x + s.z, paint: () => {
                const bob = reducedMotion.matches ? .15 : .15 + Math.sin(time / 450) * .1;
                block(s.x - .25, s.z - .25, .5, .5, .5, ['#f8de87', '#c4a24e', '#a88535'], bob);
                block(s.x - .06, s.z - .26, .12, .52, .03, ['#fff6d3', '#e7dcad', '#ccc192'], .5 + bob);
            } });
        });
        [...zombies, teammate, player].forEach((actor) => {
            objects.push({ depth: actor.x + actor.z, paint: () => actorBody(actor, time) });
        });
        objects.sort((a, b) => a.depth - b.depth).forEach((o) => o.paint());
    }

    function canStand(x, z) {
        if (x < .7 || z < .7 || x > 17.3 || z > 17.3) return false;
        return !obstacles.some((o) => x > o.x - .4 && x < o.x + o.w + .4 && z > o.z - .4 && z < o.z + o.d + .4);
    }

    function move(actor, dx, dz) {
        const oldX = actor.x;
        const oldZ = actor.z;
        if (canStand(actor.x + dx, actor.z)) actor.x += dx;
        if (canStand(actor.x, actor.z + dz)) actor.z += dz;
        actor.walking = Math.hypot(actor.x - oldX, actor.z - oldZ) > .001;
    }

    function update(dt, time) {
        let screenX = Number(keys.has('right')) - Number(keys.has('left'));
        let screenY = Number(keys.has('down')) - Number(keys.has('up'));
        let dx = screenX + screenY;
        let dz = screenY - screenX;
        if (dx || dz) destination = null;
        else if (destination) {
            dx = destination.x - player.x;
            dz = destination.z - player.z;
            if (Math.hypot(dx, dz) < .15) destination = null;
        }
        const length = Math.hypot(dx, dz);
        player.walking = false;
        if (length > .01) move(player, dx / length * dt * 3.3, dz / length * dt * 3.3);
        teammate.walking = false;
        if (!reducedMotion.matches) {
            const tx = player.x + 2.2;
            const tz = player.z - 1.4;
            const distance = Math.hypot(tx - teammate.x, tz - teammate.z);
            if (distance > .4) move(teammate, (tx - teammate.x) / distance * dt * 1.6, (tz - teammate.z) / distance * dt * 1.6);
        }
        zombies.forEach((zombie, index) => {
            zombie.walking = false;
            if (reducedMotion.matches) return;
            const distance = Math.hypot(zombie.x - player.x, zombie.z - player.z);
            const chase = distance < 4.5;
            const tx = chase ? player.x : zombie.homeX + Math.sin(time / 2300 + index) * 1.3;
            const tz = chase ? player.z : zombie.homeZ + Math.cos(time / 2800 + index) * 1.3;
            const length = Math.hypot(tx - zombie.x, tz - zombie.z);
            if (length > .1) move(zombie, (tx - zombie.x) / length * dt * .7, (tz - zombie.z) / length * dt * .7);
            if (distance < .75 && time > invincibleUntil) {
                player.x = 7;
                player.z = 12;
                destination = null;
                invincibleUntil = time + 3500;
                $('arenaNote').textContent = 'Tagged! Back at camp. Your supplies and story are safe.';
            }
        });
        supplies.forEach((s) => {
            if (s.found || Math.hypot(s.x - player.x, s.z - player.z) > .8) return;
            s.found = true;
            const count = supplies.filter((item) => item.found).length;
            $('supplyCount').textContent = `Supplies ${count} / 5`;
            $('arenaNote').textContent = count === 5 ? 'All supplies found! Head to the blue extraction pad.' : `Supply collected. ${5 - count} left.`;
        });
        if (supplies.every((s) => s.found) && Math.hypot(player.x - 16, player.z - 16) < 1) {
            round += 1;
            resetRound();
            $('arenaNote').textContent = 'You both made it! New round. The conversation continues below.';
        }
    }

    function frame(time) {
        const dt = Math.min((time - lastFrame) / 1000, .04);
        lastFrame = time;
        if (!document.hidden && !$('arenaPanel').hidden && !wardrobe.open) {
            if (!ended && !$('finish').open) update(dt, time);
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
        const drawerOpen = narrowLayout.matches && $('timelineToggle').getAttribute('aria-expanded') === 'true';
        const editing = target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], #timelinePanel');
        return ended || document.hidden || $('arenaPanel').hidden || wardrobe.open || $('finish').open || drawerOpen || Boolean(editing);
    }

    window.addEventListener('keydown', (event) => {
        if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.isComposing || movementBlocked(event.target)) return;
        const direction = directions[event.key.toLowerCase()];
        if (!direction) return;
        event.preventDefault();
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
    $('appearanceButton').addEventListener('click', () => {
        if (ended) return;
        pauseStory();
        stopMoving();
        wardrobe.showModal();
        showAvatarPreview();
    });
    wardrobe.addEventListener('close', () => {
        stopMoving();
        resumeStory();
        $('appearanceButton').focus({ preventScroll: true });
    });
    const appearanceFields = [
        ['pronounsSelect', 'pronouns'], ['hairSelect', 'hair'], ['hairColorSelect', 'hairColor'],
        ['outfitSelect', 'outfit'], ['hatSelect', 'hat'], ['skinSelect', 'skin']
    ];
    appearanceFields.forEach(([id, field]) => {
        $(id).addEventListener('change', () => {
            appearance[field] = $(id).value;
            showAvatarPreview();
        });
    });
    $('randomLook').addEventListener('click', () => {
        [['outfitSelect', 'outfit'], ['hatSelect', 'hat']].forEach(([id, field]) => {
            const select = $(id);
            select.selectedIndex = Math.floor(Math.random() * select.options.length);
            appearance[field] = select.value;
        });
        showAvatarPreview();
    });
    $('timelineToggle').addEventListener('click', () => {
        setTimeline($('timelineToggle').getAttribute('aria-expanded') !== 'true');
    });
    $('closeTimeline').addEventListener('click', () => setTimeline(false));
    narrowLayout.addEventListener('change', () => setTimeline(false, false));
    document.addEventListener('keydown', (event) => {
        if (wardrobe.open) return;
        if (event.key === 'Escape' && $('timelineToggle').getAttribute('aria-expanded') === 'true') {
            setTimeline(false);
        }
    });
    document.querySelectorAll('[data-move]').forEach((control) => {
        control.addEventListener('pointerdown', (event) => {
            if (movementBlocked(event.target)) return;
            event.preventDefault();
            control.setPointerCapture(event.pointerId);
            keys.add(control.dataset.move);
        });
        const release = () => keys.delete(control.dataset.move);
        control.addEventListener('pointerup', release);
        control.addEventListener('pointercancel', release);
        control.addEventListener('lostpointercapture', release);
        control.addEventListener('keydown', (event) => {
            if (movementBlocked(event.target) || ![' ', 'Enter'].includes(event.key)) return;
            event.preventDefault();
            keys.add(control.dataset.move);
        });
        control.addEventListener('keyup', release);
        control.addEventListener('blur', release);
    });
    canvas.addEventListener('pointerdown', (event) => {
        if (movementBlocked(event.target)) return;
        arena.focus({ preventScroll: true });
        const box = canvas.getBoundingClientRect();
        const x = (event.clientX - box.left - width / 2) / tile;
        const z = (event.clientY - box.top - worldTop) / (tile * .48);
        const target = { x: (x + z) / 2, z: (z - x) / 2 };
        if (canStand(target.x, target.z)) destination = target;
        else $('arenaNote').textContent = 'Tap open ground inside the island to move.';
    });
    $('postButton').addEventListener('click', () => setPhoneView('post'));
    $('messagesButton').addEventListener('click', () => setPhoneView('messages'));
    $('inboxButton').addEventListener('click', () => setPhoneView('messages'));
    $('helpButton').addEventListener('click', () => finish('help'));
    $('reviewButton').addEventListener('click', () => {
        $('finish').close();
        if (narrowLayout.matches) setTimeline(true);
        else $('timeline').focus({ preventScroll: true });
    });
    $('restartButton').addEventListener('click', restart);
    $('retrySave').addEventListener('click', saveProgress);
    new ResizeObserver(resize).observe(arena);
    restart();
    if (canvasReady) window.requestAnimationFrame(frame);
    else {
        console.error('Survival Chat: Canvas 2D is unavailable.');
        $('arenaNote').textContent = 'The visual arena is unavailable in this browser. You can still play the full story below.';
    }
})();
