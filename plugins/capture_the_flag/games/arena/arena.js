(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const world = new CtfWorld($('world'), $('objective'));
    const finish = $('finish');
    const history = $('history');
    const reflections = ['blocked', 'reported', 'break', 'apology'];
    let currentId = 'welcome';
    let step = 0;
    let ended = false;
    let blocked = false;
    let reported = false;
    let saved = false;
    let saving = false;
    let latestNote = '';
    let pending = false;
    let returnPoint = null;
    let storyTimer = null;
    let queuedAction = null;
    let remaining = 0;
    let due = 0;

    function cancelStoryTimer() {
        window.clearTimeout(storyTimer);
        storyTimer = null;
        queuedAction = null;
    }

    function pauseStory() {
        if (storyTimer === null) return;
        window.clearTimeout(storyTimer);
        storyTimer = null;
        remaining = Math.max(0, due - performance.now());
    }

    function resumeStory() {
        if (!queuedAction || storyTimer !== null || document.hidden || history.open || finish.open) return;
        due = performance.now() + remaining;
        storyTimer = window.setTimeout(() => {
            const action = queuedAction;
            storyTimer = null;
            queuedAction = null;
            action();
        }, remaining);
    }

    function queue(action, delay) {
        cancelStoryTimer();
        queuedAction = action;
        remaining = delay;
        resumeStory();
    }

    function readingDelay(text) {
        return Math.max(1800, Math.min(6500, text.length * 38 + 600));
    }

    function setPending(value) {
        pending = value;
        world.setReplyPaused(!pending);
        $('responsePanel').hidden = pending;
        $('flowStatus').textContent = pending ? 'Conversation in progress...' : 'Match paused / choose your response';
        $('choices').querySelectorAll('button').forEach((button) => { button.disabled = pending; });
        world.positionMessage();
        if (!pending) {
            $('responsePanel').scrollTop = 0;
            $('responsePanel').focus({ preventScroll: true });
        }
    }

    function paragraph(text) {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
    }

    function log(label, text) {
        const previous = $('timeline').querySelector('[aria-current]');
        if (previous) previous.removeAttribute('aria-current');
        const entry = document.createElement('li');
        entry.setAttribute('aria-current', 'step');
        const title = document.createElement('strong');
        title.textContent = `${String(++step).padStart(2, '0')} / ${label}`;
        entry.append(title, paragraph(text));
        $('timeline').prepend(entry);
        $('timeline').scrollTop = 0;
    }

    function message(who, text) {
        if (blocked && !['You', 'Server'].includes(who)) return;
        const name = who === 'You' || who === 'Server' ? who : `@${who}`;
        const label = document.createElement('strong');
        label.textContent = who === 'You' ? 'You / @eggyfried' : name;
        const body = document.createElement('span');
        body.textContent = text;
        body.tabIndex = 0;
        $('chatMessage').dataset.who = who;
        $('chatMessage').replaceChildren(label, body);
        $('chatMessage').hidden = false;
        world.setSpeaker(who);
        log(`${name} / chat`, text);
    }

    function clearMessage() {
        $('chatMessage').hidden = true;
        $('chatMessage').replaceChildren();
        world.setSpeaker(null);
    }

    function playMessages(messages, index = 0) {
        if (index >= messages.length) {
            setPending(false);
            return;
        }
        const [who, text] = messages[index];
        message(who, text);
        if (index === messages.length - 1) {
            setPending(false);
            return;
        }
        setPending(true);
        queue(() => playMessages(messages, index + 1), readingDelay(text));
    }

    function choose(choice) {
        if (ended || pending) return;
        log('Your choice', choice.label);
        if (choice.reply) message('You', choice.reply);
        latestNote = choice.note || '';
        if (latestNote) log('Learning note', latestNote);
        if (choice.next === 'returnOptions') {
            if (!returnPoint) throw new Error('No earlier options to return to.');
            world.paused = returnPoint.worldPaused;
            const target = returnPoint.scene;
            returnPoint = null;
            showScene(target);
            return;
        }
        if (reflections.includes(choice.next) && !reflections.includes(currentId)) {
            returnPoint = {
                scene: currentId,
                worldPaused: world.paused
            };
        }
        const advance = () => {
            if (Object.hasOwn(CTF_ENDINGS, choice.next)) endStory(choice.next);
            else showScene(choice.next);
        };
        const immediate = Object.hasOwn(CTF_ENDINGS, choice.next) ||
            ['pause', 'block', 'report'].includes(CTF_STORY[choice.next]?.effect);
        if (!choice.reply && immediate) return advance();
        setPending(true);
        queue(advance, Math.max(3500, readingDelay(choice.reply || '')));
    }

    function showScene(id, focus = true) {
        const scene = CTF_STORY[id];
        if (!scene) throw new Error(`Unknown Capture the Flag scene: ${id}`);
        cancelStoryTimer();
        currentId = id;
        clearMessage();
        world.stop();
        world.setScene(scene.effect, scene.mode);
        if (scene.effect === 'block') {
            blocked = true;
            message('Server', 'Fictional players blocked. Their messages are hidden. Your private History keeps reached learning material.');
        }
        if (scene.effect === 'report') {
            reported = true;
            message('Server', 'Practice report noted locally. Nothing was sent to Roblox or any other platform.');
        }
        if (scene.effect === 'newDay') {
            blocked = false;
            reported = false;
            returnPoint = null;
        }
        $('chapter').textContent = scene.chapter;
        $('sceneTitle').textContent = scene.title;
        $('context').textContent = scene.context;
        $('note').textContent = latestNote;
        $('note').hidden = !latestNote;
        $('noteBadge').hidden = !latestNote;
        $('sceneNotes').open = false;
        log(scene.title, scene.context);
        $('choices').replaceChildren();
        scene.choices.forEach((choice) => {
            if (blocked && choice.next === 'blocked') return;
            if (reported && choice.next === 'reported') return;
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = choice.label;
            button.addEventListener('click', () => {
                if (currentId === id && !ended) choose(choice);
            });
            $('choices').append(button);
        });
        const messages = (scene.messages || []).filter(([who]) => !blocked || ['You', 'Server'].includes(who));
        playMessages(messages);
        if (focus) $(pending ? 'sceneTitle' : 'responsePanel').focus({ preventScroll: true });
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
            $('saveStatus').textContent = 'Course completion saved. Chat and choices stay only in this page.';
        } catch (error) {
            console.error('Could not save Capture the Flag completion:', error);
            $('saveStatus').textContent = 'Completion could not be saved. Check your connection and retry before leaving.';
            $('retrySave').hidden = false;
        } finally {
            saving = false;
        }
    }

    function endStory(id) {
        if (ended) return;
        cancelStoryTimer();
        ended = true;
        world.paused = true;
        world.stop();
        clearMessage();
        const [title, text] = CTF_ENDINGS[id];
        $('finishTitle').textContent = title;
        const tools = [blocked ? 'blocking' : '', reported ? 'reporting' : ''].filter(Boolean);
        $('finishText').textContent = tools.length ? `${text} You also practiced ${tools.join(' and ')}.` : text;
        log(title, $('finishText').textContent);
        $('choices').replaceChildren();
        $('responsePanel').hidden = true;
        finish.showModal();
        saveProgress();
    }

    $('world').addEventListener('ctf:round-end', (event) => {
        if (ended) return;
        const winner = event.detail.winner;
        log('Round result', `${winner === 'blue' ? 'Blue' : 'Red'} won with a flag capture. Score: Blue ${world.scores.blue}, Red ${world.scores.red}.`);
    });
    $('leave').addEventListener('click', () => {
        if (ended) return;
        latestNote = CTF_NOTES.leave;
        log('Leave & get help', latestNote);
        showScene('breakEnd');
    });
    $('historyButton').addEventListener('click', () => {
        world.stop();
        pauseStory();
        history.showModal();
    });
    history.addEventListener('close', () => {
        world.stop();
        resumeStory();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) pauseStory();
        else resumeStory();
    });
    $('retrySave').addEventListener('click', saveProgress);
    $('restart').addEventListener('click', () => {
        finish.close();
        ended = false;
        blocked = false;
        reported = false;
        returnPoint = null;
        latestNote = '';
        step = 0;
        cancelStoryTimer();
        $('timeline').replaceChildren();
        world.reset();
        showScene('welcome');
    });
    finish.addEventListener('cancel', (event) => event.preventDefault());
    showScene('welcome', false);
})();
