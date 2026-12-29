const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(
    path.join(__dirname, '..', 'static', 'game-text-admin.js'),
    'utf8'
);
const textPath = JSON.stringify(['scenes', 'start', 'title']);
const ok = () => ({ status: 200, ok: true, json: async () => ({ ok: true }) });

class Element {
    constructor(tag = 'div') {
        this.tagName = tag;
        this.children = [];
        this.events = {};
        this.value = '';
        this.classList = { add() {}, remove() {}, toggle() {} };
    }

    append(...children) {
        this.children.push(...children);
    }

    replaceChildren(...children) {
        this.children = children;
    }

    addEventListener(name, callback) {
        this.events[name] = callback;
    }

    setAttribute() {}
}

function editor(responses = [], rules) {
    const elements = new Map();
    const get = (id) => {
        if (!elements.has(id)) elements.set(id, new Element());
        return elements.get(id);
    };
    const original = rules ? '6' : 'Original title';
    get('gameSource').contentWindow = {
        CommonCourseGameTextCatalog: {
            pluginId: 'example',
            gameId: 'game',
            defaults: { scenes: { start: { title: original } } },
            paths: [{
                path: ['scenes', 'start', 'title'],
                value: original,
                defaultValue: original,
                inheritedValue: original
            }],
            fieldOptions: rules ? { [textPath]: rules } : {}
        }
    };
    const requests = [];
    const intervals = [];
    let reloads = 0;
    const window = {
        editorGames: [{
            plugin_id: 'example',
            plugin_name: 'Example',
            game_id: 'game',
            url: '/game/example'
        }],
        addEventListener() {}
    };
    vm.runInNewContext(source, {
        window,
        document: {
            getElementById: get,
            createElement: (tag) => new Element(tag),
            createTextNode: (text) => text
        },
        fetch: (url, options) => {
            requests.push({ url, ...options });
            return Promise.resolve(responses.length ? responses.shift() : ok());
        },
        setInterval: (callback, delay) => intervals.push({ callback, delay }),
        setTimeout: () => 1,
        clearTimeout() {},
        confirm: () => true,
        location: { reload() { reloads += 1; } }
    });
    get('gameSource').onload();

    const input = () => get('textFields').children[0].children.find((child) =>
        child.tagName === 'textarea' || child.tagName === 'input'
    );
    return {
        get,
        input,
        requests,
        intervals,
        reloads: () => reloads,
        change(value) {
            input().value = value;
            input().events.input();
        },
        tick: () => intervals[0].callback(),
        save: () => get('saveGame').events.click()
    };
}

test('autosave checks every 60 seconds and only writes changed drafts without reloading', async () => {
    const page = editor();
    assert.equal(page.intervals.length, 1);
    assert.equal(page.intervals[0].delay, 60000);
    await page.tick();
    assert.equal(page.requests.length, 0);

    page.change('Edited title');
    const input = page.input();
    await page.tick();
    assert.deepEqual(JSON.parse(page.requests[0].body), { texts: { [textPath]: 'Edited title' } });
    assert.equal(page.input(), input);
    assert.match(page.get('saveStatus').textContent, /^Autosaved at /);
    await page.tick();
    assert.equal(page.requests.length, 1);
});

test('the Save button writes immediately without waiting for the autosave timer', async () => {
    const page = editor();
    page.change('Manual edit');
    await page.save();

    assert.equal(page.requests.length, 1);
    assert.equal(page.requests[0].method, 'PUT');
    assert.equal(page.requests[0].url, '/course/example/editor/text/game');
    assert.deepEqual(JSON.parse(page.requests[0].body), { texts: { [textPath]: 'Manual edit' } });
    assert.match(page.get('saveStatus').textContent, /^Saved at /);
});

test('edits made during autosave remain dirty and writes cannot overlap', async () => {
    let finish;
    const pending = new Promise((resolve) => { finish = resolve; });
    const page = editor([pending]);
    page.change('First edit');
    const saving = page.tick();
    assert.equal(page.get('gameSelect').disabled, true);
    page.change('Newer edit');
    await page.save();
    await page.tick();
    assert.equal(page.requests.length, 1);

    finish(ok());
    await saving;
    assert.equal(page.input().value, 'Newer edit');
    assert.match(page.get('saveStatus').textContent, /newer changes are unsaved/);
    await page.tick();
    assert.equal(page.requests.length, 2);
    assert.deepEqual(JSON.parse(page.requests[1].body), { texts: { [textPath]: 'Newer edit' } });
});

test('expired login keeps drafts open, reports the failure, and allows retrying', async () => {
    const page = editor([{ status: 401 }]);
    page.change('Keep this edit');
    await page.tick();

    assert.equal(page.reloads(), 0);
    assert.equal(page.input().value, 'Keep this edit');
    assert.match(page.get('saveStatus').textContent, /Autosave failed: Your session expired/);
    assert.equal(page.get('saveGame').disabled, false);
    await page.tick();
    assert.equal(page.requests.length, 2);
    assert.match(page.get('saveStatus').textContent, /^Autosaved at /);
});

test('invalid numeric settings pause autosave without rebuilding the current field', async () => {
    const page = editor([], { type: 'number', min: 1, max: 12, step: 'any' });
    page.change('13');
    const input = page.input();
    await page.tick();

    assert.equal(page.requests.length, 0);
    assert.equal(page.input(), input);
    assert.match(page.get('saveStatus').textContent, /^Autosave paused:/);
});
