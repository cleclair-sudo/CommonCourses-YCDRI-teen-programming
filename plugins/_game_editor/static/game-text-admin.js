(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const gameSelect = $('gameSelect');
    const sourceFrame = $('gameSource');
    const sceneNav = $('sceneNav');
    const fieldList = $('textFields');
    const branchList = $('branchList');
    const saveButton = $('saveGame');
    const resetGameButton = $('resetGame');
    const resetSectionButton = $('resetSection');

    const games = window.editorGames;
    let currentGame = null;
    let catalog = null;
    let nodes = [];
    let selectedNode = null;
    let drafts = new Map();
    let defaults = new Map();
    let baseTexts = new Map();
    let saved = new Map();
    let loadNumber = 0;
    let fieldNumber = 0;
    let toastTimer;
    let writing = false;

    async function api(url, method = 'GET', body) {
        const options = { method, headers: {} };
        if (body !== undefined) {
            options.headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);
        if (response.status === 401) {
            throw new Error('Your session expired. Sign in again in another tab, then save. Your edits are still open here.');
        }
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || `${response.status} error`);
        return data;
    }

    function toast(message, error = false) {
        const element = $('toast');
        element.textContent = message;
        element.className = `adm-toast show${error ? ' err' : ''}`;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => element.classList.remove('show'), 3200);
    }

    function humanize(value) {
        return String(value)
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/[_-]+/g, ' ')
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    }

    function isObject(value) {
        return value !== null && typeof value === 'object' && !Array.isArray(value);
    }

    function getAt(root, path) {
        return path.reduce((value, part) => value === undefined ? undefined : value[part], root);
    }

    function prefixMatches(path, prefix) {
        return prefix.length <= path.length && prefix.every((part, index) => part === path[index]);
    }

    function sceneLabel(key, value) {
        if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
        if (isObject(value)) {
            for (const field of ['title', 'chapter', 'prompt', 'headline']) {
                if (typeof value[field] === 'string') return value[field];
            }
        }
        return humanize(key);
    }

    function makeNodes(gameCatalog) {
        const result = [];
        for (const [rootName, root] of Object.entries(gameCatalog.defaults)) {
            if (isObject(root) && Object.values(root).length &&
                Object.values(root).every((value) => typeof value === 'string')) {
                result.push({
                    id: JSON.stringify([rootName]),
                    rootName,
                    key: null,
                    label: humanize(rootName),
                    path: [rootName],
                });
                continue;
            }

            if (Array.isArray(root)) {
                root.forEach((value, index) => result.push({
                    id: JSON.stringify([rootName, index]),
                    rootName,
                    key: index,
                    label: sceneLabel(index + 1, value),
                    path: [rootName, index],
                }));
                continue;
            }

            if (isObject(root)) {
                for (const [key, value] of Object.entries(root)) {
                    result.push({
                        id: JSON.stringify([rootName, key]),
                        rootName,
                        key,
                        label: sceneLabel(key, value),
                        path: [rootName, key],
                    });
                }
                continue;
            }

            result.push({
                id: JSON.stringify([rootName]),
                rootName,
                key: null,
                label: humanize(rootName),
                path: [rootName],
            });
        }
        return result;
    }

    function renderNavigation(search = '') {
        sceneNav.replaceChildren();
        const query = search.trim().toLowerCase();
        const groups = new Map();

        for (const node of nodes) {
            const text = `${node.rootName} ${node.label} ${node.key ?? ''}`.toLowerCase();
            if (query && !text.includes(query)) continue;
            if (!groups.has(node.rootName)) groups.set(node.rootName, []);
            groups.get(node.rootName).push(node);
        }

        for (const [rootName, groupNodes] of groups) {
            const details = document.createElement('details');
            details.open = Boolean(query) || groupNodes.some((node) => node === selectedNode);
            const summary = document.createElement('summary');
            summary.textContent = `${humanize(rootName)} (${groupNodes.length})`;
            details.append(summary);

            const items = document.createElement('div');
            items.className = 'gt-nav-group';
            for (const node of groupNodes) {
                const button = document.createElement('button');
                button.className = 'gt-nav-item';
                button.type = 'button';
                button.textContent = node.label;
                button.classList.toggle('active', node === selectedNode);
                button.addEventListener('click', () => selectNode(node));
                items.append(button);
            }
            details.append(items);
            sceneNav.append(details);
        }

        if (!sceneNav.children.length) {
            const empty = document.createElement('p');
            empty.className = 'gt-empty';
            empty.textContent = 'No matching scenes.';
            sceneNav.append(empty);
        }
    }

    function branchEntries(value, result = [], pathLabels = {}, actionNames = {}) {
        if (Array.isArray(value)) {
            value.forEach((item) => branchEntries(item, result, pathLabels, actionNames));
            return result;
        }
        if (!isObject(value)) return result;

        if (typeof value.next === 'string') {
            result.push({
                label: value.label || value.text || value.reply || value.title || 'Choice',
                destination: value.next,
            });
        }

        for (const [key, child] of Object.entries(value)) {
            if (key === 'paths' && isObject(child)) {
                for (const [action, destination] of Object.entries(child)) {
                    if (typeof destination === 'string') {
                        result.push({
                            label: pathLabels[action] || actionNames[action] || humanize(action),
                            destination,
                        });
                    }
                }
            } else {
                branchEntries(child, result, pathLabels, actionNames);
            }
        }
        return result;
    }

    function destinationNode(destination) {
        const target = destination.replace(/^end:/, '');
        const matches = nodes.filter((node) => String(node.key) === target);
        return matches.length === 1 ? matches[0] : null;
    }

    function renderBranches(node) {
        branchList.replaceChildren();
        const pathLabels = catalog.defaults.pathLabels?.[node.key] || {};
        const actionNames = catalog.defaults.actionNames || {};
        const entries = branchEntries(
            getAt(catalog.defaults, node.path),
            [],
            pathLabels,
            actionNames
        );
        branchList.hidden = entries.length === 0;
        if (!entries.length) return;

        const heading = document.createElement('h3');
        heading.textContent = 'Choices and destinations';
        const list = document.createElement('ul');
        list.className = 'gt-branch-list';

        for (const entry of entries) {
            const item = document.createElement('li');
            item.append(document.createTextNode(`${entry.label} → `));
            const target = destinationNode(entry.destination);
            if (target) {
                const button = document.createElement('button');
                button.className = 'gt-branch-link';
                button.type = 'button';
                button.textContent = entry.destination;
                button.addEventListener('click', () => selectNode(target));
                item.append(button);
            } else {
                const destination = document.createElement('span');
                destination.className = 'gt-branch-destination';
                destination.textContent = entry.destination;
                item.append(destination);
            }
            list.append(item);
        }
        branchList.append(heading, list);
    }

    function choiceContext(path) {
        const choiceIndex = path.findIndex((part) => part === 'choices' || part === 'commentOptions');
        if (choiceIndex < 0 || typeof path[choiceIndex + 1] !== 'number') return null;
        const choicePath = path.slice(0, choiceIndex + 2);
        const choice = getAt(catalog.defaults, choicePath);
        if (!isObject(choice)) return null;
        return { number: path[choiceIndex + 1] + 1 };
    }

    function fieldName(path) {
        const key = path[path.length - 1];
        const choice = choiceContext(path);
        const prefix = choice ? `Choice ${choice.number} · ` : '';
        const raw = typeof key === 'number' ? `Message ${key + 1}` : humanize(key);
        return `${prefix}${raw}`;
    }

    function makeField(path, node) {
        const key = JSON.stringify(path);
        const card = document.createElement('div');
        card.className = 'gt-field';

        const title = document.createElement('label');
        title.className = 'gt-field-title';
        title.textContent = fieldName(path);

        const rules = catalog.fieldOptions?.[key];
        const input = document.createElement(rules?.type === 'number' ? 'input' : 'textarea');
        input.id = `gt-field-${++fieldNumber}`;
        title.htmlFor = input.id;
        input.value = drafts.get(key) ?? '';
        if (rules?.type === 'number') {
            input.type = 'number';
            input.min = rules.min;
            input.max = rules.max;
            input.step = rules.step;
            input.required = true;
        } else {
            input.maxLength = 20000;
            input.rows = Math.min(7, Math.max(3, Math.ceil(input.value.length / 100)));
        }
        input.addEventListener('input', () => {
            drafts.set(key, input.value);
            $('saveStatus').textContent = 'Unsaved changes';
        });
        const fieldPath = document.createElement('span');
        fieldPath.className = 'gt-field-path';
        fieldPath.textContent = path.slice(node.path.length).map((part) =>
            typeof part === 'number' ? `#${part + 1}` : humanize(part)
        ).join(' › ');

        const original = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = rules?.type === 'number' ? 'Show original value' : 'Show original text';
        const originalText = document.createElement('p');
        originalText.textContent = defaults.get(key) ?? '';
        original.append(summary, originalText);
        card.append(title, input);
        if (rules?.description) {
            const hint = document.createElement('span');
            hint.id = `${input.id}-hint`;
            hint.className = 'gt-field-path';
            hint.textContent = rules.description;
            input.setAttribute('aria-describedby', hint.id);
            card.append(hint);
        }
        card.append(fieldPath, original);
        return card;
    }

    function renderEditor() {
        if (!selectedNode || !catalog) return;
        $('sceneGroup').textContent = humanize(selectedNode.rootName);
        $('sceneTitle').textContent = selectedNode.label;
        renderBranches(selectedNode);
        fieldList.replaceChildren();

        const paths = catalog.paths
            .map((item) => item.path)
            .filter((path) => prefixMatches(path, selectedNode.path));

        fieldNumber = 0;
        for (const path of paths) fieldList.append(makeField(path, selectedNode));
        if (!paths.length) {
            const empty = document.createElement('p');
            empty.className = 'gt-empty';
            empty.textContent = 'This section has no editable text.';
            fieldList.append(empty);
        }

        resetSectionButton.disabled = writing || paths.length === 0;
        saveButton.disabled = writing;
        resetGameButton.disabled = writing;
        renderNavigation($('sceneSearch').value);
    }

    function selectNode(node) {
        selectedNode = node;
        renderEditor();
    }

    function loadGame(game, preferredNodeId, status = '') {
        currentGame = game;
        catalog = null;
        selectedNode = null;
        nodes = [];
        fieldList.innerHTML = '<p class="gt-empty">Loading game text…</p>';
        sceneNav.replaceChildren();
        branchList.hidden = true;
        saveButton.disabled = true;
        resetGameButton.disabled = true;
        resetSectionButton.disabled = true;
        $('saveStatus').textContent = status;

        const thisLoad = ++loadNumber;
        sourceFrame.onload = () => {
            if (thisLoad !== loadNumber) return;
            const frameCatalog = sourceFrame.contentWindow.CommonCourseGameTextCatalog;
            if (!frameCatalog || frameCatalog.pluginId !== game.plugin_id || frameCatalog.gameId !== game.game_id) {
                fieldList.innerHTML = '<p class="gt-empty">This game has not exposed its text catalog yet.</p>';
                return;
            }

            catalog = frameCatalog;
            const hasSettings = Object.keys(catalog.fieldOptions || {}).length > 0;
            saveButton.textContent = hasSettings ? 'Save text and settings' : 'Save game text';
            resetGameButton.textContent = hasSettings ? 'Reset text and settings' : 'Reset all game text';
            nodes = makeNodes(catalog);
            drafts = new Map(catalog.paths.map((item) => [JSON.stringify(item.path), item.value]));
            saved = new Map(drafts);
            defaults = new Map(catalog.paths.map((item) => [JSON.stringify(item.path), item.defaultValue]));
            baseTexts = new Map(catalog.paths.map((item) => [
                JSON.stringify(item.path),
                item.inheritedValue ?? item.defaultValue
            ]));
            selectedNode = nodes.find((node) => node.id === preferredNodeId) || nodes[0] || null;
            if (selectedNode) renderEditor();
            else fieldList.innerHTML = '<p class="gt-empty">This game has no editable text.</p>';
        };
        sourceFrame.onerror = () => {
            if (thisLoad !== loadNumber) return;
            fieldList.innerHTML = '<p class="gt-empty">Could not load this game’s text.</p>';
        };
        sourceFrame.src = `${game.url}?game_text_revision=${Date.now()}`;
    }

    function renderGames() {
        gameSelect.replaceChildren();
        for (const game of games) {
            const option = document.createElement('option');
            option.value = game.game_id;
            option.textContent = humanize(game.game_id);
            gameSelect.append(option);
        }
        if (games.length) loadGame(games[0]);
    }

    function editedTexts(values = drafts) {
        const texts = {};
        for (const [path, value] of values) {
            if (value !== baseTexts.get(path)) texts[path] = value;
        }
        return texts;
    }

    function hasUnsavedChanges() {
        for (const [path, value] of drafts) {
            if (value !== saved.get(path)) return true;
        }
        return false;
    }

    function setWriting(value) {
        writing = value;
        gameSelect.disabled = value;
        saveButton.disabled = value || !catalog;
        resetGameButton.disabled = value || !catalog;
        resetSectionButton.disabled = value || !selectedNode || !catalog?.paths.some((item) =>
            prefixMatches(item.path, selectedNode.path)
        );
    }

    function saveError(error, automatic = false) {
        const action = automatic ? 'Autosave' : 'Save';
        const message = `${action} failed: ${error.message}`;
        $('saveStatus').textContent = message;
        toast(message, true);
    }

    async function saveGame(automatic = false) {
        if (writing || !catalog || (automatic && !hasUnsavedChanges())) return;
        for (const [key, rules] of Object.entries(catalog.fieldOptions || {})) {
            if (rules.type !== 'number' || !drafts.has(key)) continue;
            const value = drafts.get(key);
            const number = Number(value);
            if (!value.trim() || !Number.isFinite(number) || number < rules.min || number > rules.max) {
                const path = JSON.parse(key);
                const node = nodes.find((item) => prefixMatches(path, item.path));
                if (node && !automatic) selectNode(node);
                const message = `${fieldName(path)} must be between ${rules.min} and ${rules.max}.`;
                $('saveStatus').textContent = automatic ? `Autosave paused: ${message}` : message;
                if (!automatic) toast(message, true);
                return;
            }
        }
        const snapshot = new Map(drafts);
        const texts = editedTexts(snapshot);
        const base = `/course/${encodeURIComponent(currentGame.plugin_id)}/editor/text`;
        setWriting(true);
        $('saveStatus').textContent = automatic ? 'Autosaving...' : 'Saving...';
        try {
            const result = await api(`${base}/${encodeURIComponent(currentGame.game_id)}`, 'PUT', { texts });
            if (result.ok !== true) throw new Error('The server did not confirm the save.');
            saved = snapshot;
            const newerChanges = hasUnsavedChanges();
            const action = automatic ? 'Autosaved' : 'Saved';
            const time = new Date().toLocaleTimeString();
            const message = `${action} at ${time}${newerChanges ? '; newer changes are unsaved.' : ''}`;
            $('saveStatus').textContent = message;
            if (!automatic) {
                toast('Changes saved');
                if (!newerChanges) loadGame(currentGame, selectedNode?.id, message);
            }
        } finally {
            setWriting(false);
        }
    }

    async function resetGame() {
        if (writing || !catalog) return;
        const content = Object.keys(catalog.fieldOptions || {}).length ? 'text and settings' : 'text';
        if (!confirm(`Reset all ${content} in "${currentGame.plugin_name} / ${humanize(currentGame.game_id)}" to plugin defaults?`)) return;
        const base = `/course/${encodeURIComponent(currentGame.plugin_id)}/editor/text`;
        setWriting(true);
        try {
            await api(`${base}/${encodeURIComponent(currentGame.game_id)}`, 'DELETE');
            toast('Game defaults restored');
            loadGame(currentGame);
        } finally {
            setWriting(false);
        }
    }

    function resetSection() {
        if (writing || !selectedNode) return;
        for (const [path, original] of defaults) {
            if (prefixMatches(JSON.parse(path), selectedNode.path)) drafts.set(path, original);
        }
        $('saveStatus').textContent = 'Section reset in this editor; save to keep the change.';
        renderEditor();
    }

    async function init() {
        if (!games.length) {
            fieldList.innerHTML = '<p class="gt-empty">No plugin games are available.</p>';
            return;
        }

        renderGames();
        gameSelect.addEventListener('change', () => {
            if (writing) {
                gameSelect.value = currentGame.game_id;
                return;
            }
            if (hasUnsavedChanges() && !confirm('Discard unsaved game changes?')) {
                gameSelect.value = currentGame.game_id;
                return;
            }
            const game = games.find((item) => item.game_id === gameSelect.value);
            if (game) loadGame(game);
        });
        $('sceneSearch').addEventListener('input', () => renderNavigation($('sceneSearch').value));
        saveButton.addEventListener('click', () => saveGame().catch((error) => saveError(error)));
        resetGameButton.addEventListener('click', () => resetGame().catch((error) => saveError(error)));
        resetSectionButton.addEventListener('click', resetSection);
        setInterval(() => saveGame(true).catch((error) => saveError(error, true)), 60000);
        window.addEventListener('beforeunload', (event) => {
            if (!catalog || !hasUnsavedChanges()) return;
            event.preventDefault();
            event.returnValue = '';
        });
    }

    init().catch((error) => toast(error.message, true));
})();
