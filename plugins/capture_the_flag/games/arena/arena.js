(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const world = new CtfWorld($('world'), $('objective'));
    const finish = $('finish');
    let currentId = 'welcome';
    let pending = false;
    let saved = false;
    let saving = false;
    let hintTarget = null;
    let hintTimer = null;
    let returnPaused = false;
    const shownChatter = new Set();

    document.body.classList.add('ctf-page');

    function hideHint() {
        window.clearTimeout(hintTimer);
        $('actionTooltip').hidden = true;
        hintTarget?.removeAttribute('aria-describedby');
        hintTarget = null;
    }

    function showHint(target, text) {
        if (target.disabled) return;
        hideHint();
        hintTarget = target;
        const tooltip = $('actionTooltip');
        tooltip.textContent = text;
        tooltip.hidden = false;
        target.setAttribute('aria-describedby', 'actionTooltip');
        const rect = target.getBoundingClientRect();
        const left = Math.min(rect.left, window.innerWidth - tooltip.offsetWidth - 8);
        const below = rect.bottom + tooltip.offsetHeight + 16 <= window.innerHeight;
        const top = below ? rect.bottom + 8 : rect.top - tooltip.offsetHeight - 8;
        tooltip.style.left = `${Math.max(8, left)}px`;
        tooltip.style.top = `${Math.max(8, Math.min(top, window.innerHeight - tooltip.offsetHeight - 8))}px`;
    }

    function choiceButton(choice, action) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = choice.label;
        button.addEventListener('click', () => {
            hideHint();
            action();
        });
        if (!choice.hint) return button;
        button.addEventListener('pointerenter', () => showHint(button, choice.hint));
        button.addEventListener('pointerleave', () => {
            hintTimer = window.setTimeout(hideHint, 150);
        });
        button.addEventListener('focus', () => showHint(button, choice.hint));
        button.addEventListener('blur', hideHint);
        return button;
    }

    function updatePauseNotice() {
        $('choicePause').hidden = !world.replyPaused || $('responsePanel').hidden ||
            world.paused || finish.open || $('pause').open || $('wardrobe').open;
    }

    function setPending(value) {
        pending = value;
        world.setReplyPaused(!value);
        $('responsePanel').hidden = value;
        updatePauseNotice();
        $('choices').querySelectorAll('button').forEach((button) => { button.disabled = value; });
        if (value) return;
        world.notice('Make a choice at the bottom.');
        $('flowStatus').textContent = 'Game paused. Read the situation, then choose a response.';
        $('responsePanel').focus({ preventScroll: true });
    }

    function logMessage(who, text) {
        const log = $('chatHistory');
        const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 24;
        const entry = document.createElement('p');
        entry.className = 'ctf-chat-line';
        entry.dataset.who = who;
        const actor = who === 'You' ? world.player : world.bots.find((bot) => bot.name === who);
        if (!actor && who !== 'Server') throw new Error(`Unknown chat sender: ${who}`);
        entry.dataset.team = actor?.team || '';
        const label = document.createElement('strong');
        const name = who === 'You' ? 'eggyfried' : who;
        const you = who === 'You' ? ' YOU' : '';
        label.textContent = `[${name}]${you}: `;
        entry.append(label, document.createTextNode(text));
        $('chatEmpty').hidden = true;
        log.append(entry);
        if (atBottom) log.scrollTop = log.scrollHeight;
    }

    function message(who, text) {
        const name = who === 'You' ? 'You / @eggyfried' : `@${who}`;
        const label = document.createElement('strong');
        label.textContent = name;
        const body = document.createElement('span');
        body.textContent = text;
        body.tabIndex = 0;
        $('chatMessage').dataset.who = who;
        $('chatMessage').replaceChildren(label, body);
        $('chatMessage').hidden = false;
        $('storyMessage').textContent = `${name}: ${text}`;
        $('storyMessage').hidden = false;
        world.setSpeaker(who);
        logMessage(who, text);
    }

    function clearMessage() {
        world.clearChatter();
        $('chatMessage').hidden = true;
        $('chatMessage').replaceChildren();
        $('storyMessage').hidden = true;
        $('storyMessage').textContent = '';
        world.setSpeaker(null);
    }

    function playChat(who, text, ready) {
        setPending(true);
        message(who, text);
        $('flowStatus').textContent = 'Keep playing while you read the chat.';
        const names = new Set(world.activeBots().map((bot) => bot.name));
        // filler chatter from the speaker would cover up the actual story line
        const chatter = (CTF_STORY[currentId].chatter || []).filter((line) =>
            line.from !== who && names.has(line.from) && !world.blockedNames.has(line.from) &&
            line.text.trim() && !shownChatter.has(`${line.from}\n${line.text}`));
        const queue = [];
        for (const at of [3, 7]) {
            if (!chatter.length) break;
            const index = Math.floor(Math.random() * chatter.length);
            queue.push({ at, ...chatter.splice(index, 1)[0] });
        }
        world.playScene({ stage: 'chat' }, ready, (elapsed) => {
            while (queue.length && elapsed >= queue[0].at) {
                const line = queue.shift();
                if (!world.blockedNames.has(line.from)) {
                    shownChatter.add(`${line.from}\n${line.text}`);
                    logMessage(line.from, line.text);
                    world.showChatter(line.from, line.text);
                }
            }
        });
    }

    function playMessages(messages, index = 0) {
        if (index >= messages.length) {
            setPending(false);
            return;
        }
        const [who, text] = messages[index];
        playChat(who, text, () => playMessages(messages, index + 1));
    }

    function showScene(id, skipMessages = false) {
        const scene = CTF_STORY[id];
        if (!scene) throw new Error(`Unknown Capture the Flag scene: ${id}`);
        hideHint();
        currentId = id;
        clearMessage();
        $('sceneTitle').textContent = scene.title;
        $('context').textContent = scene.context;
        $('question').textContent = scene.prompt || 'What do you want to do?';
        $('sceneNotes').open = false;
        $('choices').replaceChildren(...scene.choices.map((choice) =>
            choiceButton(choice, () => {
                if (currentId === id && !pending && !finish.open) choose(choice);
            })));
        const messages = skipMessages ? [] : [
            ...(scene.openingMessages || []),
            ...(scene.messages || []),
            ...(scene.followupMessages || [])
        ].map((line) => Array.isArray(line) ? line : [line.from, line.text])
            .filter(([who]) => !world.blockedNames.has(who));
        playMessages(messages);
        if (pending && !$('chatHistory').contains(document.activeElement)) {
            $('sceneTitle').focus({ preventScroll: true });
        }
    }

    function showIntro() {
        $('introText').textContent = CTF_STORY.welcome.context;
        $('intro').showModal();
    }

    function choose(choice) {
        if (choice.next === 'secondInvite' && choice.reply && world.ctx && world.player.jail > 0) {
            setPending(true);
            message('You', choice.reply);
            advanceChoice(choice, true);
            return;
        }
        if (choice.reply) {
            playChat('You', choice.reply, () => advanceChoice(choice));
            return;
        }
        advanceChoice(choice);
    }

    function advanceChoice(choice, jailReplies = false) {
        if (Object.hasOwn(CTF_ENDINGS, choice.next)) {
            showEnding(choice.next, choice.label);
            return;
        }
        const scene = CTF_STORY[choice.next];
        if (!scene) throw new Error(`Unknown Capture the Flag destination: ${choice.next}`);
        clearMessage();
        setPending(true);
        $('flowStatus').textContent = 'Keep playing while the next event unfolds.';
        const replies = jailReplies
            ? scene.messages.filter(([who]) => !world.blockedNames.has(who))
            : [];
        let nextReply = 0;
        const sendReplies = (elapsed) => {
            while (nextReply < replies.length && elapsed >= nextReply * 2) {
                const [who, text] = replies[nextReply++];
                message(who, text);
            }
        };
        if (jailReplies) sendReplies(0);
        world.playScene(scene, () => {
            if (jailReplies) sendReplies(Infinity);
            showScene(choice.next, jailReplies);
        }, jailReplies ? sendReplies : undefined);
        if (!$('chatHistory').contains(document.activeElement)) {
            $('world').focus({ preventScroll: true });
        }
    }

    async function saveProgress() {
        if (saved || saving) return;
        saving = true;
        $('retrySave').hidden = true;
        $('saveStatus').textContent = 'Saving course completion...';
        try {
            const response = await fetch('/api/progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ course_id: 'capture_the_flag', module_id: 'play_your_way' })
            });
            if (!response.ok) throw new Error(`Progress request failed (${response.status}).`);
            const data = await response.json();
            if (data.saved !== true) throw new Error('The server did not confirm the save.');
            saved = true;
            $('saveStatus').textContent = 'Course completion saved.';
        } catch (error) {
            console.error('Could not save Capture the Flag completion:', error);
            $('saveStatus').textContent = 'Completion could not be saved. Check your connection and retry before leaving.';
            $('retrySave').hidden = false;
        } finally {
            saving = false;
        }
    }

    function closeEnding() {
        finish.close();
        world.paused = returnPaused;
    }

    function showEnding(id, title) {
        const ending = CTF_ENDINGS[id];
        if (!ending) throw new Error(`Unknown Capture the Flag ending: ${id}`);
        hideHint();
        clearMessage();
        returnPaused = world.paused;
        world.paused = true;
        world.stop();
        if (ending.effect === 'block') {
            world.blockPlayers(currentId === 'nextDay');
            $('chatHistory').querySelectorAll('[data-who]').forEach((entry) => {
                if (world.blockedNames.has(entry.dataset.who)) entry.remove();
            });
            $('chatEmpty').hidden = $('chatHistory').childElementCount > 0;
        }
        $('finishTitle').textContent = title;
        const tones = {
            finishHumor: 'caution',
            leave: 'safe',
            tryAgain: 'safe',
            apology: 'risk',
            teamApology: 'risk',
            blocked: 'safe',
            blockedEscalation: 'safe',
            blockedNextDay: 'safe',
            reported: 'safe',
            retaliation: 'risk',
            leaveGrief: 'safe',
            leaveEscalation: 'safe',
            finishDifferent: 'safe'
        };
        finish.dataset.tone = tones[id];
        $('finishText').textContent = ending.text;
        $('actionStatus').textContent = ending.effect === 'report' ? 'Practice report recorded.' : '';
        $('actionStatus').hidden = ending.effect !== 'report';
        const choices = ending.back ? [ctfChoice('GO BACK TO OPTIONS', 'returnOptions')] : ending.choices || [];
        $('finishChoices').replaceChildren(...choices.map((choice) => choiceButton(choice, () => {
            if (choice.next === 'courseMenu') {
                window.location.assign($('courseMenu').href);
                return;
            }
            closeEnding();
            if (choice.next === 'returnOptions') showScene(currentId);
            else choose(choice);
        })));
        finish.showModal();
        updatePauseNotice();
        saveProgress();
    }

    $('chatHistory').addEventListener('focus', () => world.stop());
    BlockAvatar.wardrobe($('appearanceButton'), $('wardrobe'), world.appearance, () => {}, () => {
        world.stop();
        $('choicePause').hidden = true;
    }, () => {
        world.stop();
        updatePauseNotice();
    });
    $('leave').addEventListener('click', () => {
        hideHint();
        world.stop();
        $('pause').showModal();
        updatePauseNotice();
    });
    $('pause').addEventListener('close', () => {
        world.stop();
        updatePauseNotice();
    });
    $('retrySave').addEventListener('click', saveProgress);
    $('restart').addEventListener('click', () => {
        finish.close();
        hideHint();
        $('chatHistory').replaceChildren();
        shownChatter.clear();
        $('chatEmpty').hidden = false;
        world.reset();
        world.openStory(CTF_STORY.welcome);
        showScene('welcome');
        showIntro();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !hintTarget) return;
        hideHint();
        event.preventDefault();
    });
    window.addEventListener('resize', hideHint);
    document.addEventListener('scroll', hideHint, true);
    finish.addEventListener('cancel', (event) => event.preventDefault());
    world.openStory(CTF_STORY.welcome);
    showScene('welcome');
    showIntro();
})();
