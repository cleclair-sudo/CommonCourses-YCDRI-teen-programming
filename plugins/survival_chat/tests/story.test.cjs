const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const gameDir = path.join(__dirname, '..', 'games', 'survival');
const source = fs.readFileSync(path.join(gameDir, 'story.js'), 'utf8');
const editorSource = fs.readFileSync(
    path.join(__dirname, '..', '..', '_game_editor', 'static', 'game-text.js'),
    'utf8'
);
const { story, endings, tips } = vm.runInNewContext(
    source + '\n({ story: SC_STORY, endings: SC_ENDINGS, tips: SC_TIPS });',
    { window: {} }
);

function loadEditedStory(texts) {
    const window = { commonCourseGameTextOverrides: { survival: texts } };
    return vm.runInNewContext(
        editorSource + '\n' + source +
            '\n({ story: SC_STORY, endings: SC_ENDINGS, catalog: window.CommonCourseGameTextCatalog });',
        { window }
    );
}

test('shared editor notes reach choices, combined notes, and endings', () => {
    const edited = loadEditedStory({
        [JSON.stringify(['SC_TIPS', 'age'])]: 'Edited age note',
        [JSON.stringify(['SC_TIPS', 'account'])]: 'Edited account note',
        [JSON.stringify(['SC_TIPS', 'number'])]: 'Edited number note'
    });

    assert.equal(edited.story.start.choices[0].tip, 'Edited age note');
    assert.equal(edited.story.start.choices[1].tip, 'Edited age note');
    assert.equal(
        edited.story.adultAccount.choices[0].tip,
        'Edited age note Edited account note'
    );
    assert.ok(edited.endings.number.detail.startsWith('Edited number note '));
});

test('individual editor notes take precedence over shared edits, including empty text', () => {
    const edited = loadEditedStory({
        [JSON.stringify(['SC_TIPS', 'age'])]: 'Shared $& [age] note',
        [JSON.stringify(['SC_TIPS', 'number'])]: 'Shared number note',
        [JSON.stringify(['SC_STORY', 'start', 'choices', 0, 'tip'])]: '',
        [JSON.stringify(['SC_ENDINGS', 'number', 'detail'])]: 'Custom ending'
    });

    assert.equal(edited.story.start.choices[0].tip, '');
    assert.equal(edited.story.start.choices[1].tip, 'Shared $& [age] note');
    assert.equal(edited.endings.number.detail, 'Custom ending');
});

test('saving inherited notes does not turn them into frozen individual overrides', () => {
    const key = JSON.stringify(['SC_TIPS', 'age']);
    const edited = loadEditedStory({ [key]: 'First shared note' });
    const texts = {};
    for (const item of edited.catalog.paths) {
        if (item.value !== item.inheritedValue) {
            texts[JSON.stringify(item.path)] = item.value;
        }
    }

    assert.deepEqual(texts, { [key]: 'First shared note' });
    texts[key] = 'Updated shared note';
    const reloaded = loadEditedStory(texts);
    assert.equal(reloaded.story.start.choices[0].tip, 'Updated shared note');
    const field = reloaded.catalog.paths.find((item) =>
        JSON.stringify(item.path) === JSON.stringify(['SC_STORY', 'start', 'choices', 0, 'tip'])
    );
    assert.equal(field.defaultValue, tips.age);
    assert.equal(field.inheritedValue, 'Updated shared note');
});

test('all flowchart branches reach the expected scenes or endings', () => {
    const routes = {
        start: ['school', 'school', 'adultAccount'],
        school: ['compliment', 'compliment'],
        compliment: ['dating', 'studio'],
        adultAccount: ['parents', 'parents'],
        parents: ['soccer', 'soccer'],
        soccer: ['studio', 'seasons', 'jobs'],
        seasons: ['boston', 'maine'],
        boston: ['meet'],
        maine: ['meet'],
        meet: ['end:meetingRisk', 'end:meetingNo'],
        jobs: ['gift', 'gift'],
        gift: ['boyfriend'],
        boyfriend: ['end:number', 'relationshipPressure'],
        relationshipPressure: ['end:guiltNumber', 'end:firmNo'],
        dating: ['end:number', 'numberPressure', 'numberPressure'],
        numberPressure: ['end:number', 'coldReplies'],
        coldReplies: ['end:guiltNumber', 'end:firmNo'],
        studio: ['studioPost'],
        studioPost: ['loggedOut', 'selfieAsk'],
        loggedOut: ['end:backAgain', 'instagramThreat', 'instagramThreat'],
        instagramThreat: ['end:adultThreat', 'end:respondThreat'],
        selfieAsk: ['selfieTexts', 'selfiePressure', 'selfiePressure'],
        selfiePressure: ['selfieTexts', 'coldReplies'],
        selfieTexts: ['spoon', 'end:ignoreTexts', 'end:adultTexts'],
        spoon: ['end:photoTrust']
    };
    assert.deepEqual(Object.keys(story).sort(), Object.keys(routes).sort());
    for (const [id, destinations] of Object.entries(routes)) {
        assert.deepEqual(Array.from(story[id].choices, (choice) => choice.next), destinations, id);
    }
    const reached = new Set();
    const reachedEndings = new Set();
    function visit(id, trail = []) {
        assert.ok(!trail.includes(id), `Story cycle: ${[...trail, id].join(' → ')}`);
        assert.ok(story[id], `Missing scene ${id}`);
        reached.add(id);
        for (const choice of story[id].choices) {
            if (choice.next.startsWith('end:')) {
                const end = choice.next.slice(4);
                assert.ok(endings[end], `Missing ending ${end}`);
                reachedEndings.add(end);
            } else {
                visit(choice.next, [...trail, id]);
            }
        }
    }
    visit('start');
    assert.equal(reached.size, Object.keys(story).length);
    assert.deepEqual([...reachedEndings].sort(), Object.keys(endings).filter((id) => id !== 'help').sort());
});

test('location and meetup chat stays in the game until a number is shared', () => {
    assert.match(story.start.context, /only survivors.*next few weeks.*flirty/);
    assert.match(story.studio.context, /former dance director's daughter took over/);
    assert.match(story.studio.context, /rebrand.*initials.*Anna Stephen's Studio.*third.*blue costume.*Instagram/);
    assert.match(story.meet.context, /two hours apart.*few more weeks of game chat/);
    assert.doesNotMatch(story.meet.context, /diagram/);
    assert.equal(story.meet.app, 'game');
    assert.equal(story.instagramThreat.app, 'instagram');
    assert.equal(story.loggedOut.app, 'offline');
    assert.equal(story.spoon.app, 'texts');
});

test('identifying disclosures carry the corresponding learning notes', () => {
    for (const id of ['compliment', 'adultAccount', 'parents', 'soccer', 'seasons', 'jobs']) {
        for (const choice of story[id].choices) {
            assert.ok(choice.tip?.length, `${id}: ${choice.label}`);
        }
    }
    assert.match(tips.number, /phone number alone does not grant access to your camera roll or accounts/);
    assert.match(tips.number, /scams.*account-recovery.*blackmail/);
    assert.match(tips.safety, /age-appropriate.*trusted adult.*timeline/);
});

test('new two-speaker dialogue stays editable without moving existing message overrides', () => {
    assert.deepEqual(Array.from(story.studio.openingMessages, (message) => message.from), [
        'them', 'you', 'them', 'you'
    ]);
    assert.match(story.studio.openingMessages[0].text, /you dance\?.*soccer/);
    assert.match(story.studio.openingMessages[1].text, /Anna Stephen's studio.*initials/);
    assert.match(story.studio.openingMessages[3].text, /third in my solo!\u{1F61C}\u{1F61D}/u);
    assert.equal(story.dating.openingMessages[0].text, 'what??? they must');
    assert.equal(story.dating.openingMessages[1].from, 'you');
    assert.equal(story.dating.openingMessages[1].text, 'no, no one\'s ever asked me out :/');

    const edited = loadEditedStory({
        [JSON.stringify(['SC_STORY', 'studio', 'messages', 0])]: 'Edited costume message',
        [JSON.stringify(['SC_STORY', 'dating', 'messages', 1])]: 'Edited number request',
        [JSON.stringify(['SC_STORY', 'studio', 'openingMessages', 1, 'text'])]: 'Edited studio story'
    });
    assert.equal(edited.story.studio.messages[0], 'Edited costume message');
    assert.equal(edited.story.dating.messages[1], 'Edited number request');
    assert.equal(edited.story.studio.openingMessages[1].text, 'Edited studio story');
    assert.equal(edited.story.studio.openingMessages[1].from, 'you');
    assert.ok(!edited.catalog.paths.some((item) => item.path.at(-1) === 'from'));
});
