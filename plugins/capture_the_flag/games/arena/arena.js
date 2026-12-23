(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const world = new CtfWorld($('world'), $('objective'));
    const finish = $('finish');
    let currentId = 'welcome';
    let step = 0;
    let pending = false;
    let saved = false;
    let saving = false;
    let hintTarget = null;
    let hintTimer = null;
    let returnPaused = false;

    document.body.classList.add('ctf-page');

    function paragraph(text) {
        const node = document.createElement('p');
        node.textContent = text;
        return node;
    }

    function log(label, text, kind) {
        $('timeline').querySelector('[aria-current]')?.removeAttribute('aria-current');
        const entry = document.createElement('li');
        entry.dataset.kind = kind;
        entry.setAttribute('aria-current', 'step');
        const title = document.createElement('strong');
        title.textContent = `${String(++step).padStart(2, '0')} / ${label}`;
        entry.append(title, paragraph(text));
        $('timeline').append(entry);
        $('timeline').scrollTop = $('timeline').scrollHeight;
    }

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

    function setPending(value) {
        pending = value;
        world.setReplyPaused(!value);
        $('responsePanel').hidden = value;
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

    function playMessages(messages, index = 0) {
        if (index >= messages.length) {
            $('continueStory').hidden = true;
            setPending(false);
            return;
        }
        message(...messages[index]);
        if (index === messages.length - 1) {
            $('continueStory').hidden = true;
            setPending(false);
            return;
        }
        pending = true;
        world.setReplyPaused(true);
        $('responsePanel').hidden = true;
        $('flowStatus').textContent = 'Game paused. Continue when you have read the message.';
        $('continueStory').textContent = 'Next message';
        $('continueStory').disabled = false;
        $('continueStory').hidden = false;
        $('continueStory').onclick = () => playMessages(messages, index + 1);
    }

    function showScene(id, record = true) {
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
        if (record) {
            const text = scene.prompt ? `${scene.context}\n\n${scene.prompt}` : scene.context;
            log(scene.title, text, 'scene');
        }
        $('choices').replaceChildren(...scene.choices.map((choice) =>
            choiceButton(choice, () => {
                if (currentId === id && !pending && !finish.open) choose(choice);
            })));
        const messages = (scene.messages || []).filter(([who]) => !world.blockedNames.has(who));
        playMessages(messages);
        if (pending) $('sceneTitle').focus({ preventScroll: true });
    }

    function choose(choice) {
        log('Your choice', choice.label, 'choice');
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
        log(title, ending.text, 'feedback');
        const choices = ending.back ? [ctfChoice('GO BACK TO OPTIONS', 'returnOptions')] : ending.choices || [];
        $('finishChoices').replaceChildren(...choices.map((choice) => choiceButton(choice, () => {
            if (choice.next === 'courseMenu') {
                window.location.assign($('courseMenu').href);
                return;
            }
            closeEnding();
            if (choice.next === 'returnOptions') showScene(currentId, false);
            else choose(choice);
        })));
        finish.showModal();
        saveProgress();
    }

    $('historyButton').addEventListener('click', () => $('timeline').focus());
    $('leave').addEventListener('click', () => {
        hideHint();
        world.stop();
        $('pause').showModal();
    });
    $('pause').addEventListener('close', () => world.stop());
    $('retrySave').addEventListener('click', saveProgress);
    $('restart').addEventListener('click', () => {
        finish.close();
        hideHint();
        step = 0;
        $('timeline').replaceChildren();
        world.reset();
        world.openStory(CTF_STORY.welcome);
        showScene('welcome');
    });
    $('actionTooltip').addEventListener('pointerenter', () => window.clearTimeout(hintTimer));
    $('actionTooltip').addEventListener('pointerleave', hideHint);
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
