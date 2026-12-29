const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const gameDir = path.join(__dirname, '..', 'games', 'survival');
const source = ['story.js', 'survival.js'].map((name) =>
    fs.readFileSync(path.join(gameDir, name), 'utf8')
).join('\n').replace(
    /\}\)\(\);\s*$/,
    '    return { story: SC_STORY, tips: SC_TIPS, hitPlayer };\n})();'
);

class Element {
    constructor(tag = 'div') {
        this.tagName = tag;
        this.children = [];
        this.events = {};
        this.attributes = {};
        this.dataset = {};
        this.style = { setProperty() {} };
        this.hidden = false;
        this.open = false;
        this.scrollTop = 0;
        this.scrollHeight = 100;
        this.clientHeight = 100;
        this.offsetWidth = 160;
        this.offsetHeight = 40;
        this.text = '';
    }

    get textContent() {
        return this.text + this.children.map((child) =>
            typeof child === 'string' ? child : child.textContent
        ).join('');
    }

    set textContent(text) {
        this.text = text === null ? '' : text;
        this.children = [];
    }

    append(...children) { this.children.push(...children); }
    prepend(...children) { this.children.unshift(...children); }
    replaceChildren(...children) { this.children = children; this.text = ''; }
    addEventListener(name, callback) { this.events[name] = callback; }
    setAttribute(name, value) { this.attributes[name] = value; }
    getAttribute(name) { return this.attributes[name]; }
    removeAttribute(name) { delete this.attributes[name]; }
    getContext() { return null; }
    getBoundingClientRect() { return { width: 800, height: 600 }; }
    focus() {}
    showModal() { this.open = true; }

    close() {
        if (!this.open) return;
        this.open = false;
        if (this.events.close) this.events.close();
    }

    contains(target) {
        return this === target || this.children.some((child) =>
            child instanceof Element && child.contains(target)
        );
    }

    querySelector(selector) {
        for (const child of this.children) {
            if (!(child instanceof Element)) continue;
            const match = selector === '[aria-current]'
                ? child.getAttribute('aria-current') !== undefined
                : selector.startsWith('.')
                    ? (child.className || '').split(' ').includes(selector.slice(1))
                    : child.tagName === selector;
            if (match) return child;
            const nested = child.querySelector(selector);
            if (nested) return nested;
        }
        return null;
    }
}

function game(responses = []) {
    const elements = new Map();
    const get = (id) => {
        if (!elements.has(id)) elements.set(id, new Element());
        return elements.get(id);
    };
    const timers = new Map();
    const requests = [];
    let timerId = 0;
    const document = {
        hidden: false,
        body: get('body'),
        activeElement: get('body'),
        getElementById: get,
        querySelector: get,
        querySelectorAll: () => [],
        createElement: (tag) => new Element(tag),
        createTextNode: (text) => text,
        addEventListener() {}
    };
    const model = vm.runInNewContext(source, {
        document,
        Element,
        window: {
            survivalCourseId: 'survival_chat',
            matchMedia: () => ({ matches: false, addEventListener() {} }),
            addEventListener() {},
            setTimeout(callback) {
                timers.set(++timerId, callback);
                return timerId;
            },
            clearTimeout(id) { timers.delete(id); }
        },
        BlockAvatar: { defaults: {}, wardrobe() {} },
        ResizeObserver: class { observe() {} },
        performance: { now: () => 0 },
        console: { error() {} },
        async fetch(url, options) {
            requests.push({ url, ...options });
            return responses.shift() || { ok: true, json: async () => ({ saved: true }) };
        }
    });

    function advance() {
        let steps = 0;
        while (timers.size) {
            assert.ok(++steps < 100, 'Story did not stop at a choice or ending');
            const [id, callback] = timers.entries().next().value;
            timers.delete(id);
            callback();
        }
    }

    return {
        ...model,
        get,
        requests,
        timers,
        start() {
            get('intro').close();
            advance();
        },
        choose(index) {
            const button = get('choices').children[index];
            assert.ok(button, `Missing choice ${index}`);
            button.events.click();
            advance();
        }
    };
}

const settle = () => new Promise((resolve) => setImmediate(resolve));

test('the final message precedes a manual review of only the choices taken', async () => {
    const page = game();
    page.start();
    for (const index of [0, 1, 0]) {
        page.choose(index);
        assert.equal(page.get('feedback').hidden, true);
    }
    assert.match(page.get('chatHistory').textContent, /what\?\?\? they must.*no one's ever asked me out/);
    page.choose(0);
    await settle();
    assert.equal(page.get('finish').open, true);
    assert.equal(page.get('reviewNotes').open, false);
    assert.equal(page.get('progressStatus').textContent, '');
    assert.equal(page.requests.length, 1);

    page.get('reviewButton').events.click();
    assert.equal(page.get('finish').open, false);
    assert.equal(page.get('reviewNotes').open, true);
    assert.equal(page.get('reviewPosition').textContent, 'Choice 1 of 4');
    assert.equal(page.get('reviewLearningText').textContent, page.tips.age);
    assert.equal(page.get('reviewChoice').textContent, page.story.start.choices[0].label);
    assert.match(page.get('reviewChat').textContent, /I'm 11\. How old are you\?/);
    assert.equal(page.timers.size, 0);

    page.get('reviewNext').events.click();
    assert.equal(page.get('reviewPosition').textContent, 'Choice 2 of 4');
    assert.equal(page.get('reviewLearningText').textContent, page.tips.avatar);
    for (let i = 0; i < 2; i += 1) page.get('reviewNext').events.click();
    assert.equal(page.get('reviewChoice').textContent, page.story.dating.choices[0].label);
    assert.equal(page.get('reviewLearningText').textContent, page.tips.number);
    page.get('reviewNext').events.click();
    assert.equal(page.get('reviewNotes').open, false);
    assert.equal(page.get('finish').open, true);
    assert.equal(page.requests.length, 1);
    assert.equal(page.timers.size, 0);

    page.get('restartButton').events.click();
    page.start();
    page.get('helpButton').events.click();
    assert.equal(page.get('reviewButton').hidden, true);

    page.get('restartButton').events.click();
    page.start();
    page.choose(2);
    page.get('helpButton').events.click();
    page.get('reviewButton').events.click();
    assert.equal(page.get('reviewPosition').textContent, 'Choice 1 of 1');
    assert.equal(page.get('reviewLearning').hidden, true);
    assert.equal(page.get('reviewLearningText').textContent, '');
});

test('scripted replies and the selfie request appear in game chat, not Instagram DMs', () => {
    const page = game();
    page.start();
    for (const index of [0, 0, 1]) page.choose(index);
    const dance = page.get('chatHistory').textContent;
    assert.match(dance, /skibidi\.112613.*oh cool, you dance\?/);
    assert.match(dance, /You.*Anna Stephen's studio/);
    assert.match(dance, /You.*third in my solo!/);
    assert.equal(page.get('feedback').hidden, true);

    page.choose(0);
    assert.equal(page.get('arenaPanel').hidden, true);
    page.choose(1);
    assert.equal(page.get('arenaPanel').hidden, false);
    const chat = page.get('chatHistory').textContent;
    assert.match(chat, /You.*No way, now you have to send me a selfie so we're even\..*haha okay, deal/);
    assert.equal(chat.split("No way, now you have to send me a selfie so we're even.").length - 1, 1);
    assert.doesNotMatch(page.get('phoneMessages').textContent, /now you have to send me a selfie/);
    assert.equal(page.get('feedback').hidden, true);
});

test('progress save failures still show an error and allow retrying', async () => {
    const page = game([{ ok: false, status: 503 }]);
    page.start();
    page.get('helpButton').events.click();
    await settle();
    assert.match(page.get('progressStatus').textContent, /could not be saved/);
    assert.equal(page.get('retrySave').hidden, false);
    await page.get('retrySave').events.click();
    assert.equal(page.requests.length, 2);
    assert.equal(page.get('progressStatus').textContent, '');
    assert.equal(page.get('retrySave').hidden, true);
});

test('each respawn updates the brief death notice with the correct ordinal and resets on restart', () => {
    const page = game();
    page.start();
    const ordinals = new Map([
        [1, '1st'], [2, '2nd'], [3, '3rd'], [5, '5th'],
        [11, '11th'], [12, '12th'], [13, '13th'],
        [21, '21st'], [22, '22nd'], [23, '23rd'],
        [111, '111th'], [112, '112th'], [113, '113th']
    ]);
    for (let count = 1; count <= 113; count += 1) {
        page.hitPlayer();
        if (ordinals.has(count)) {
            assert.equal(page.get('deathCount').textContent, ordinals.get(count));
        }
    }
    assert.equal(page.get('deathNotice').hidden, false);
    assert.equal(page.timers.size, 1);
    const [id, hide] = page.timers.entries().next().value;
    page.timers.delete(id);
    hide();
    assert.equal(page.get('deathNotice').hidden, true);
    assert.equal(page.requests.length, 0);

    page.hitPlayer();
    page.get('restartButton').events.click();
    assert.equal(page.get('deathNotice').hidden, true);
    page.start();
    assert.equal(page.timers.size, 0);
    page.hitPlayer();
    assert.equal(page.get('deathCount').textContent, '1st');
});
