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
        const waiting = !$('responsePanel').hidden ||
            (!$('continueStory').hidden && !$('continueStory').disabled);
        $('choicePause').hidden = !world.replyPaused || !waiting || world.paused || finish.open || $('pause').open;
    }

    function setPending(value) {
        pending = value;
        world.setReplyPaused(!value);
        $('responsePanel').hidden = value;
        updatePauseNotice();
        $('choices').querySelectorAll('button').forEach((button) => { button.disabled = value; });
        if (value) return;
        $('flowStatus').textContent = 'Game paused. Read the situation, then choose a response.';
        $('responsePanel').focus({ preventScroll: true });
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
    }

    function clearMessage() {
        $('chatMessage').hidden = true;
        $('chatMessage').replaceChildren();
        $('storyMessage').hidden = true;
        $('storyMessage').textContent = '';
        world.setSpeaker(null);
    }

    function playChat(who, text, ready) {
        setPending(true);
        message(who, text);
        $('continueStory').hidden = true;
        $('flowStatus').textContent = 'Keep playing while you read the chat.';
        world.playScene({ stage: 'chat' }, () => {
            world.setReplyPaused(true);
            ready();
        });
    }

    function playMessages(messages, index = 0) {
        if (index >= messages.length) {
            $('continueStory').hidden = true;
            setPending(false);
            return;
        }
        const [who, text] = messages[index];
        playChat(who, text, () => {
            if (index === messages.length - 1) {
                $('continueStory').hidden = true;
                setPending(false);
                return;
            }
            $('flowStatus').textContent = 'Game paused. Continue when you have read the message.';
            $('continueStory').textContent = 'Next message';
            $('continueStory').disabled = false;
            $('continueStory').hidden = false;
            $('continueStory').onclick = () => playMessages(messages, index + 1);
            updatePauseNotice();
        });
    }

    function showScene(id) {
        const scene = CTF_STORY[id];
        if (!scene) throw new Error(`Unknown Capture the Flag scene: ${id}`);
        hideHint();
        currentId = id;
        clearMessage();
        $('continueStory').hidden = true;
        $('sceneTitle').textContent = scene.title;
        $('context').textContent = scene.context;
        $('question').textContent = scene.prompt || 'What do you want to do?';
        $('sceneNotes').open = false;
        $('choices').replaceChildren(...scene.choices.map((choice) =>
            choiceButton(choice, () => {
                if (currentId === id && !pending && !finish.open) choose(choice);
            })));
        const messages = (scene.messages || []).filter(([who]) => !world.blockedNames.has(who));
        playMessages(messages);
        if (pending) $('sceneTitle').focus({ preventScroll: true });
    }

    function choose(choice) {
        if (choice.reply) {
            playChat('You', choice.reply, () => {
                $('flowStatus').textContent = 'Game paused. Read your message, then continue.';
                $('continueStory').textContent = 'Continue';
                $('continueStory').disabled = false;
                $('continueStory').hidden = false;
                $('continueStory').onclick = () => advanceChoice(choice);
                updatePauseNotice();
                $('continueStory').focus({ preventScroll: true });
            });
            return;
        }
        advanceChoice(choice);
    }

    function advanceChoice(choice) {
        if (Object.hasOwn(CTF_ENDINGS, choice.next)) {
            showEnding(choice.next, choice.label);
            return;
        }
        const scene = CTF_STORY[choice.next];
        if (!scene) throw new Error(`Unknown Capture the Flag destination: ${choice.next}`);
        clearMessage();
        setPending(true);
        $('flowStatus').textContent = 'Keep playing while the next event unfolds.';
        $('continueStory').textContent = 'Continue story';
        $('continueStory').disabled = true;
        $('continueStory').hidden = false;
        $('continueStory').onclick = () => showScene(choice.next);
        world.playScene(scene, () => {
            $('flowStatus').textContent = 'Continue the story when you are ready.';
            $('continueStory').disabled = false;
            updatePauseNotice();
            $('continueStory').focus({ preventScroll: true });
        });
        $('world').focus({ preventScroll: true });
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
        if (ending.effect === 'block') world.blockPlayers(currentId === 'nextDay');
        $('finishTitle').textContent = title;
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
        world.reset();
        world.openStory(CTF_STORY.welcome);
        showScene('welcome');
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
})();
