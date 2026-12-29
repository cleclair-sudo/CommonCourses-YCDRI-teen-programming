(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const root = $('aiChats');
    const dialog = $('textDialog');
    const assetBase = new URL(root.dataset.assetBase, location.href);
    const appNames = {
        ai: ['AI', 'AI Chat', 'Practice conversation'],
        messages: ['S', 'Samantha', 'iMessage'],
        feed: ['IG', 'Instagram', 'School gossip account'],
        feedback: ['!', 'Pause & reflect', 'Choose a different response'],
        ending: ['END', 'Your ending', 'A moment to reflect']
    };
    let data;
    let current;
    let trail = [];
    let pendingChoice = null;
    let saving = false;
    let sending = false;
    let generation = 0;
    let renderVersion = 0;
    let revealing = false;

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function messageCard(message) {
        if (message.note) return element('p', 'ac-message-note', message.note);
        const outgoing = message.from === 'You';
        const card = element('div', `ac-message${outgoing ? ' ac-out' : ''}`);
        card.append(
            element('strong', '', message.from),
            element('p', '', message.text)
        );
        return card;
    }

    function openDetail(title, detail, messages = []) {
        $('dialogTitle').textContent = title;
        $('dialogDetail').textContent = detail;
        $('dialogMessages').replaceChildren(...messages.map(messageCard));
        $('dialogContinue').hidden = pendingChoice === null;
        dialog.showModal();
    }

    function showPreview(id) {
        pendingChoice = null;
        const preview = data.previews[id];
        openDetail(preview.title, preview.detail, preview.messages);
    }

    function postCard(post) {
        const card = element('article', 'ac-post');
        const account = element('div', 'ac-post-account');
        account.append(
            element('span', 'ac-post-avatar', post.handle === 'Jessica.Marie' ? 'J' : 'D'),
            element('span', '', post.handle)
        );
        card.append(account);
        const postMenu = element('span', 'ac-post-menu', '•••');
        postMenu.setAttribute('aria-hidden', 'true');
        account.append(postMenu);
        if (post.notice) card.append(element('p', 'ac-post-notice', post.notice));

        const screenshot = element('div', 'ac-screenshot');
        screenshot.setAttribute('aria-label', 'Conversation screenshot');
        screenshot.append(element('p', 'ac-screenshot-heading', 'Samantha'));
        for (const message of data.previews.crush.messages) {
            screenshot.append(messageCard(message));
        }
        if (post.message) {
            screenshot.append(messageCard({ from: 'Samantha', text: post.message }));
        }
        const icons = element('div', 'ac-post-icons', '♡   ◯   ➤');
        icons.setAttribute('aria-hidden', 'true');
        const caption = element('p', 'ac-post-caption');
        caption.append(element('strong', '', `${post.handle} `), document.createTextNode(post.caption));
        card.append(screenshot, icons, caption);
        for (const comment of post.comments) {
            const line = element('p', 'ac-post-comment');
            line.append(
                element('strong', '', `${comment.from} `),
                document.createTextNode(comment.text)
            );
            card.append(line);
        }
        return card;
    }

    async function renderPhone(scene, version) {
        const screen = $('phoneScreen');
        root.classList.remove('ac-switch-out', 'ac-switch-in');
        screen.replaceChildren();
        const [icon, name, subtitle] = appNames[scene.kind];
        const contact = scene.kind === 'messages' ? sceneContact(scene) : name;
        $('appIcon').textContent = scene.kind === 'messages' ? contact[0] : icon;
        $('appName').textContent = contact;
        $('appSubtitle').textContent = subtitle;
        $('aiChats').dataset.app = scene.kind;

        if (scene.image) {
            const image = element('img', 'ac-stock-photo');
            image.src = new URL(scene.image, assetBase).href;
            image.alt = scene.imageAlt;
            screen.append(
                image
            );
        }
        if (scene.post) screen.append(postCard(scene.post));
        const messages = scene.messages || [];
        if (messages.length && (scene.kind === 'messages' || scene.kind === 'feed')) {
            let skip = false;
            let wakeTyping;
            const skipButton = element('button', 'ac-skip-messages', 'Show messages now');
            skipButton.type = 'button';
            skipButton.addEventListener('click', () => {
                skip = true;
                skipButton.disabled = true;
                if (wakeTyping) wakeTyping();
            });
            screen.append(skipButton);
            for (const message of messages) {
                if (!message.note && message.from !== 'You' && !skip &&
                    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    const typing = element('p', 'ac-typing', `${message.from} is typing…`);
                    typing.setAttribute('role', 'status');
                    screen.insertBefore(typing, skipButton);
                    await new Promise((resolve) => {
                        const timer = setTimeout(resolve, 600);
                        wakeTyping = () => {
                            clearTimeout(timer);
                            resolve();
                        };
                    });
                    wakeTyping = null;
                    typing.remove();
                    if (version !== renderVersion) return;
                }
                screen.insertBefore(messageCard(message), skipButton);
                screen.scrollTop = screen.scrollHeight;
            }
            skipButton.remove();
        } else {
            for (const message of messages) screen.append(messageCard(message));
        }

        if (scene.preview) {
            const preview = element('button', 'ac-preview-button', 'Show texts');
            preview.type = 'button';
            preview.append(element('span', '', data.previews[scene.preview].title));
            preview.addEventListener('click', () => showPreview(scene.preview));
            screen.append(preview);
        }

        if (scene.detail) {
            const reflection = element(
                'section',
                `ac-reflection${scene.kind === 'feedback' ? ' ac-feedback-card' : ''}`
            );
            reflection.append(
                element('h3', '', scene.verdict || 'Think about this choice'),
                element('p', '', scene.detail)
            );
            if (scene.feedback) reflection.append(element('p', '', scene.feedback));
            screen.append(reflection);
        }
        screen.scrollTop = scene.kind === 'messages' ? screen.scrollHeight : 0;
    }

    function setChoiceControls(disabled) {
        const choices = $('choices');
        choices.querySelectorAll('select').forEach((select) => { select.disabled = disabled; });
        choices.querySelectorAll('button').forEach((button) => {
            const select = button.form?.querySelector('select');
            button.disabled = disabled || Boolean(select && !select.value);
        });
    }

    function renderChoices(scene) {
        $('choices').replaceChildren();
        $('completion').hidden = !scene.ending;
        $('reflectionPanel').hidden = !scene.ending;
        $('phoneActions').hidden = Boolean(scene.ending);
        $('decisionTitle').textContent = scene.prompt || 'What is a better choice?';
        $('decisionNote').textContent = scene.choices?.some((choice) => choice.reply)
            ? 'Suggested responses' : 'Choose what to do';
        $('composer').hidden = !scene.choices?.some((choice) => choice.reply);
        $('composeText').value = '';
        $('composerLabel').textContent = 'Message';
        $('sendStatus').textContent = '';

        if (scene.choices?.some((choice) => choice.reply)) {
            const form = element('form', 'ac-choice-composer');
            const label = element('label', '', 'Choose your response');
            const select = document.createElement('select');
            select.required = true;
            const placeholder = element('option', '', 'Choose a response…');
            placeholder.value = '';
            placeholder.disabled = true;
            placeholder.selected = true;
            select.append(placeholder);
            scene.choices.forEach((choice, index) => {
                const option = element('option', '', choice.label);
                option.value = String(index);
                select.append(option);
            });
            const preview = element('p', 'ac-reply-preview');
            const note = element('p', 'ac-reply-preview');
            note.hidden = true;
            const send = element('button', 'ac-choice-send', 'Send');
            send.type = 'submit';
            send.disabled = true;
            select.addEventListener('change', () => {
                const choice = scene.choices[Number(select.value)];
                const recipient = choice.to ? `${choice.to}: ` : '';
                preview.textContent = choice.reply ? `${recipient}"${choice.reply}"` : '';
                note.textContent = choice.note || '';
                note.hidden = !choice.note;
                send.textContent = choice.reply ? 'Send' : 'Continue';
                send.disabled = false;
            });
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                if (select.value !== '') choose(scene.choices[Number(select.value)]);
            });
            label.append(select);
            form.append(label, send, preview, note);
            $('choices').append(form);
            return;
        }

        for (const [index, choice] of (scene.choices || []).entries()) {
            const card = element('div', 'ac-choice-card');
            const button = element('button', 'ac-choice', choice.label);
            button.type = 'button';
            button.dataset.choice = index;
            if (choice.reply) {
                const recipient = choice.to ? `${choice.to}: ` : '';
                button.append(element('span', 'ac-reply-preview', `${recipient}"${choice.reply}"`));
            }
            button.addEventListener('click', () => choose(choice));
            card.append(button);
            if (choice.note) card.append(element('p', 'ac-reply-preview', choice.note));
            $('choices').append(card);
        }
    }

    function renderTrail() {
        const list = $('pathEntries');
        list.replaceChildren();
        for (let index = trail.length; index >= 0; index--) {
            const scene = data.scenes[index === trail.length ? current : trail[index].scene];
            const entry = element('li', 'ac-timeline-entry');
            const heading = element('h4', '', scene.title);
            if (index === trail.length) {
                entry.setAttribute('aria-current', 'step');
                heading.id = 'sceneTitle';
                heading.tabIndex = -1;
            }
            entry.append(heading, element('p', 'ac-timeline-scene', scene.context));
            if (index > 0) {
                entry.append(element('p', 'ac-timeline-choice', `You chose: ${trail[index - 1].label}`));
            }
            list.append(entry);
        }
    }

    async function enter(id, focus = true) {
        const version = ++renderVersion;
        current = id;
        const scene = data.scenes[id];
        root.dataset.scene = id;
        renderChoices(scene);
        revealing = true;
        setChoiceControls(true);
        renderTrail();
        if (focus) $('sceneTitle').focus();
        await renderPhone(scene, version);
        if (version !== renderVersion) return;
        revealing = false;
        setChoiceControls(false);
        if (scene.ending) saveCompletion();
    }

    function sceneContact(scene) {
        return scene.tag.includes('AMIYAH') ? 'Amiyah' : 'Samantha';
    }

    async function follow(choice) {
        const version = generation;
        const scene = data.scenes[choice.next];
        const contact = scene.kind === 'messages' ? sceneContact(scene) : null;
        const switching = contact && (root.dataset.app !== 'messages' || $('appName').textContent !== contact);
        if (switching) {
            sending = true;
            setChoiceControls(true);
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const opened = await switchConversation(contact, version, reducedMotion, () => {
                trail.push({ scene: current, label: choice.label });
                enter(choice.next);
            });
            if (!opened) return;
            sending = false;
            return;
        }
        trail.push({ scene: current, label: choice.label });
        enter(choice.next);
    }

    function pause(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    async function switchConversation(contact, version, reducedMotion, open) {
        const screen = $('phoneScreen');
        const previous = root.dataset.app === 'messages' ? $('appName').textContent : null;
        const instagram = contact === 'Drama of SMS';
        $('sendStatus').textContent = `Opening the conversation with ${contact}.`;

        if (!reducedMotion) {
            root.classList.add('ac-switch-out');
            await pause(220);
            if (version !== generation) return false;
        }

        $('appIcon').textContent = instagram ? 'IG' : '✉';
        $('appName').textContent = instagram ? 'Instagram' : 'Messages';
        $('appSubtitle').textContent = instagram ? 'Direct messages' : 'Conversations';
        root.dataset.app = instagram ? 'feed' : 'messages';
        const list = element('div', 'ac-inbox');
        list.append(
            element('h3', '', instagram ? 'Instagram messages' : 'Messages'),
            element('p', 'ac-inbox-caption', `Opening ${contact}'s conversation`)
        );
        const contacts = previous && previous !== contact && previous !== 'Drama of SMS' && !instagram
            ? [previous, contact] : [contact];
        for (const name of contacts) {
            const row = element('div', 'ac-inbox-row');
            if (name === contact) row.classList.add('ac-inbox-selected');
            const avatar = element('span', 'ac-inbox-avatar', name[0]);
            const info = element('div', 'ac-inbox-info');
            const status = name === contact ? 'Opening conversation' : 'Previous conversation';
            info.append(element('strong', '', name), element('span', '', status));
            row.append(avatar, info, element('span', 'ac-inbox-arrow', '›'));
            list.append(row);
        }
        screen.replaceChildren(list);
        screen.scrollTop = 0;
        if (!reducedMotion) {
            root.classList.replace('ac-switch-out', 'ac-switch-in');
        }
        await pause(800);
        if (version !== generation) return false;
        if (!reducedMotion) {
            root.classList.replace('ac-switch-in', 'ac-switch-out');
            await pause(220);
            if (version !== generation) return false;
        }

        open();
        if (!reducedMotion) {
            root.classList.remove('ac-switch-out');
            root.classList.add('ac-switch-in');
            await pause(260);
            if (version !== generation) return false;
            root.classList.remove('ac-switch-in');
        }
        return true;
    }

    async function sendChoice(choice) {
        if (sending) return;
        if (!choice.reply) {
            follow(choice);
            return;
        }

        sending = true;
        const version = generation;
        const text = $('composeText');
        const screen = $('phoneScreen');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isComment = choice.to === 'Instagram comments';
        setChoiceControls(true);
        if (isComment && !screen.querySelector('.ac-post')) {
            root.dataset.app = 'feed';
            $('appIcon').textContent = 'IG';
            $('appName').textContent = 'Instagram';
            $('appSubtitle').textContent = 'School gossip account';
            screen.replaceChildren(postCard(data.scenes.posted.post));
        }
        if (choice.to && choice.to !== 'AI chat' && !isComment) {
            if ($('appName').textContent !== choice.to || root.dataset.app !== 'messages') {
                const messages = (data.scenes[current].messages || [])
                    .filter((message) => message.from === choice.to);
                const opened = await switchConversation(choice.to, version, reducedMotion, () => {
                    screen.replaceChildren(...messages.map(messageCard));
                    root.dataset.app = choice.to === 'Drama of SMS' ? 'instagram_dm' : 'messages';
                    $('appIcon').textContent = choice.to[0];
                    $('appName').textContent = choice.to;
                    $('appSubtitle').textContent = choice.to === 'Drama of SMS' ? 'Instagram message' : 'iMessage';
                });
                if (!opened) return;
            }
            root.dataset.app = choice.to === 'Drama of SMS' ? 'instagram_dm' : 'messages';
            $('appIcon').textContent = choice.to[0];
            $('appName').textContent = choice.to;
            $('appSubtitle').textContent = choice.to === 'Drama of SMS' ? 'Instagram message' : 'iMessage';
        }
        $('composeText').placeholder = isComment ? 'Add a comment...'
            : choice.to === 'AI chat' || choice.to === 'Drama of SMS' ? 'Message' : 'iMessage';
        $('composerLabel').textContent = choice.to
            ? `Message to ${choice.to}` : 'Message';
        $('sendStatus').textContent = choice.to
            ? `Typing a message to ${choice.to}.` : 'Typing a message.';
        const chars = Array.from(choice.reply);
        const step = reducedMotion ? chars.length : Math.max(1, Math.ceil(chars.length / 45));
        for (let i = step; i < chars.length + step; i += step) {
            if (version !== generation) return;
            text.value = chars.slice(0, i).join('');
            text.scrollTop = text.scrollHeight;
            if (!reducedMotion) await pause(28);
        }
        if (version !== generation) return;
        if (!reducedMotion) await pause(250);
        if (version !== generation) return;
        text.value = '';
        if (isComment) {
            const post = screen.querySelector('.ac-post');
            const comment = element('p', 'ac-post-comment');
            comment.append(element('strong', '', 'Jessica.Marie '), document.createTextNode(choice.reply));
            if (post) post.append(comment);
            else screen.append(comment);
        } else {
            screen.append(messageCard({ from: 'You', text: choice.reply }));
            screen.append(element('p', 'ac-delivered', 'Delivered'));
        }
        screen.scrollTop = screen.scrollHeight;
        $('sendStatus').textContent = 'Reply added.';
        if (!reducedMotion) await pause(1400);
        if (version !== generation) return;
        sending = false;
        follow(choice);
    }

    function choose(choice) {
        if (sending || revealing) return;
        if (!choice.notice) {
            sendChoice(choice);
            return;
        }
        pendingChoice = choice;
        openDetail('Taking a post down matters. So do the copies.', choice.notice);
    }

    async function saveCompletion() {
        if (saving) return;
        saving = true;
        const version = generation;
        $('progressStatus').textContent = 'Saving course progress...';
        $('retrySave').hidden = true;
        try {
            const result = await saveProgress('ai_chats', 'ai_chat_simulation');
            if (result.saved !== true) throw new Error('The server did not confirm the save.');
            if (version === generation) $('progressStatus').textContent = 'Course progress saved.';
        } catch (error) {
            console.error('AI Chats progress could not be saved:', error);
            if (version === generation) {
                $('progressStatus').textContent = 'Your ending is complete, but progress could not be saved. Check your connection and retry.';
                $('retrySave').hidden = false;
            }
        } finally {
            if (version === generation) saving = false;
        }
    }

    function restart() {
        generation += 1;
        renderVersion += 1;
        saving = false;
        sending = false;
        revealing = false;
        trail = [];
        pendingChoice = null;
        if (dialog.open) dialog.close();
        $('progressStatus').textContent = '';
        $('retrySave').hidden = true;
        enter('start');
    }

    function validateStory(story) {
        if (!story.scenes?.start || !story.previews?.crush || !Array.isArray(story.takeaways)) {
            throw new Error('The story is missing its opening, preview, or takeaways.');
        }
        for (const [id, scene] of Object.entries(story.scenes)) {
            if (!appNames[scene.kind] || typeof scene.title !== 'string' || typeof scene.context !== 'string') {
                throw new Error(`Invalid scene: ${id}`);
            }
            if (!scene.ending && (!Array.isArray(scene.choices) || !scene.choices.length)) {
                throw new Error(`Scene has no way forward: ${id}`);
            }
            if (scene.preview && !story.previews[scene.preview]) {
                throw new Error(`Unknown text preview in scene: ${id}`);
            }
            for (const choice of scene.choices || []) {
                if (!story.scenes[choice.next] || typeof choice.label !== 'string') {
                    throw new Error(`Invalid choice destination in scene: ${id}`);
                }
                if (choice.reply !== undefined &&
                    (typeof choice.reply !== 'string' || typeof choice.to !== 'string')) {
                    throw new Error(`Invalid simulated reply in scene: ${id}`);
                }
            }
        }
    }

    function boot() {
        $('reloadButton').hidden = true;
        $('loadStatus').textContent = 'Loading your story...';
        try {
            data = JSON.parse($('storyData').textContent);
            validateStory(data);
            window.CommonCourseGameText?.register('ai_chats', 'chat', data);
            validateStory(data);
            $('takeaways').replaceChildren(...data.takeaways.map((text) => element('li', '', text)));
            enter('start', false);
            $('loadStatus').hidden = true;
            $('storyBoard').hidden = false;
            $('restartButton').disabled = false;
        } catch (error) {
            console.error('AI Chats could not load:', error);
            $('storyBoard').hidden = true;
            $('restartButton').disabled = true;
            $('loadStatus').hidden = false;
            $('loadStatus').textContent = 'The story could not start. If the plugin was just updated, restart the server and reload this page.';
            $('reloadButton').hidden = false;
        }
    }

    $('closeDialog').addEventListener('click', () => dialog.close());
    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        dialog.close();
    });
    dialog.addEventListener('close', () => { pendingChoice = null; });
    $('dialogContinue').addEventListener('click', () => {
        const choice = pendingChoice;
        dialog.close();
        pendingChoice = null;
        if (choice) sendChoice(choice);
    });
    $('restartButton').addEventListener('click', restart);
    $('playAgain').addEventListener('click', restart);
    $('retrySave').addEventListener('click', saveCompletion);
    $('reloadButton').addEventListener('click', () => location.reload());
    boot();
})();
