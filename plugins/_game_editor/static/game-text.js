(() => {
    'use strict';

    const textFields = new Set([
        'title', 'context', 'tag', 'headline', 'caption', 'message', 'text',
        'prompt', 'label', 'note', 'reply', 'feedback', 'notice', 'tip', 'hint',
        'rating', 'verdict', 'detail', 'chapter', 'time', 'intro', 'series',
        'introTitle', 'photo', 'imageAlt', 'day', 'initialBoost',
        'initialStar', 'initialOwn', 'classmatesTitle', 'arrival', 'feeling'
    ]);
    const skippedFields = new Set([
        'id', 'image', 'imageFile', 'next', 'paths', 'scene', 'to', 'thread',
        'from', 'avatar', 'mode', 'app', 'kind', 'effect', 'type',
        'action', 'destination', 'emotion', 'handle'
    ]);

    function copy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function getAt(root, path) {
        return path.reduce((value, part) => value === undefined ? undefined : value[part], root);
    }

    function setAt(root, path, value) {
        const parent = getAt(root, path.slice(0, -1));
        const key = path[path.length - 1];
        if (parent && typeof parent[key] === 'string') parent[key] = value;
    }

    function collectPaths(roots) {
        const paths = [];

        function visit(value, path, parentKey) {
            if (typeof value === 'string') {
                if (textFields.has(parentKey)) paths.push(path);
                return;
            }

            if (Array.isArray(value)) {
                if (parentKey === 'actions') {
                    value.forEach((action, index) => {
                        if (!Array.isArray(action)) return;
                        if (typeof action[0] === 'string') paths.push([...path, index, 0]);
                        if (typeof action[1] === 'string') paths.push([...path, index, 1]);
                    });
                    return;
                }
                const messagePairs = parentKey === 'messages' &&
                    value.every((item) => Array.isArray(item) && item.length > 1);
                value.forEach((item, index) => {
                    if (messagePairs) {
                        if (typeof item[1] === 'string') paths.push([...path, index, 1]);
                        return;
                    }
                    if (typeof item === 'string') paths.push([...path, index]);
                    else visit(item, [...path, index], parentKey);
                });
                return;
            }

            if (!value || typeof value !== 'object') return;

            const isTextMap = Object.values(value).length > 0 &&
                Object.values(value).every((item) => typeof item === 'string');

            for (const [key, child] of Object.entries(value)) {
                if (skippedFields.has(key)) continue;
                const childPath = [...path, key];
                if (typeof child === 'string') {
                    if (isTextMap || textFields.has(key)) paths.push(childPath);
                } else {
                    visit(child, childPath, key);
                }
            }
        }

        for (const [name, root] of Object.entries(roots)) {
            visit(root, [name], name);
        }
        return paths;
    }

    function applySharedText(roots, defaults, paths, overrides, sharedRoots) {
        const changes = new Map();
        for (const path of paths) {
            if (!sharedRoots.includes(path[0])) continue;
            const original = getAt(defaults, path);
            const value = overrides[JSON.stringify(path)];
            if (original && typeof value === 'string' && value !== original) {
                changes.set(original, value);
            }
        }
        if (!changes.size) return;

        const pattern = Array.from(changes.keys())
            .sort((a, b) => b.length - a.length)
            .map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .join('|');
        const sharedText = new RegExp(pattern, 'g');
        for (const path of paths) {
            if (sharedRoots.includes(path[0])) continue;
            const original = getAt(defaults, path);
            setAt(roots, path, original.replace(sharedText, (text) => changes.get(text)));
        }
    }

    function register(pluginId, gameId, roots, fieldOptions = {}, sharedRoots = []) {
        const defaults = copy(roots);
        const paths = collectPaths(roots);
        const allowed = new Set(paths.map((path) => JSON.stringify(path)));
        const overrides = window.commonCourseGameTextOverrides?.[gameId] || {};

        applySharedText(roots, defaults, paths, overrides, sharedRoots);
        const inherited = copy(roots);
        for (const [encodedPath, value] of Object.entries(overrides)) {
            if (typeof value !== 'string' || !allowed.has(encodedPath)) continue;
            setAt(roots, JSON.parse(encodedPath), value);
        }

        window.CommonCourseGameTextCatalog = {
            pluginId,
            gameId,
            roots,
            defaults,
            fieldOptions,
            paths: paths.map((path) => ({
                path,
                value: getAt(roots, path),
                defaultValue: getAt(defaults, path),
                inheritedValue: getAt(inherited, path)
            }))
        };
    }

    window.CommonCourseGameText = { register };
})();
