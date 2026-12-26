const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const gameDir = path.join(__dirname, '..', 'games', 'survival');
const source = fs.readFileSync(path.join(gameDir, 'story.js'), 'utf8');
const { story, endings, tips } = vm.runInNewContext(
    source + '\n({ story: SC_STORY, endings: SC_ENDINGS, tips: SC_TIPS });',
    { window: {} }
);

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

test('the studio and texting scenes preserve the supplied narrative', () => {
    assert.match(story.start.context, /only survivors.*next few weeks.*flirty/);
    assert.match(story.studio.context, /former dance director's daughter took over/);
    assert.match(story.studio.context, /rebrand.*initials.*Anna Stephen's Studio.*third.*blue costume.*Instagram/);
    assert.match(story.meet.context, /two hours apart.*few more weeks of texting/);
    assert.doesNotMatch(story.meet.context, /diagram/);
    assert.equal(story.meet.app, 'texts');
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
