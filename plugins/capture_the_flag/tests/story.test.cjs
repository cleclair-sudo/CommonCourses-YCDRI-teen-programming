const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const gameDir = path.join(__dirname, '..', 'games', 'arena');
const storySource = fs.readFileSync(path.join(gameDir, 'story.js'), 'utf8');
const editorSource = fs.readFileSync(
    path.join(__dirname, '..', '..', '_game_editor', 'static', 'game-text.js'),
    'utf8'
);
const worldSource = fs.readFileSync(path.join(gameDir, 'world.js'), 'utf8');

function loadStory(overrides = {}) {
    const window = { commonCourseGameTextOverrides: { arena: overrides } };
    return vm.runInNewContext(
        editorSource + '\n' + storySource +
            '\n({ story: CTF_STORY, catalog: window.CommonCourseGameTextCatalog });',
        { window }
    );
}

test('new chat keeps the requested order and existing editor message paths', () => {
    const key = JSON.stringify(['CTF_STORY', 'escalation', 'messages', 0, 1]);
    const edited = loadStory({ [key]: 'Edited ending message' });
    const escalation = edited.story.escalation;
    assert.deepEqual(Array.from(escalation.openingMessages, (line) => line.from), [
        'You', 'SammyP', 'You', 'SammyP', 'You', 'SammyP', 'You'
    ]);
    assert.equal(escalation.messages[0][1], 'Edited ending message');
    assert.ok(edited.catalog.paths.some((item) =>
        JSON.stringify(item.path) === JSON.stringify(['CTF_STORY', 'escalation', 'openingMessages', 1, 'text'])
    ));
    assert.ok(!edited.catalog.paths.some((item) =>
        item.path.includes('openingMessages') && item.path.at(-1) === 'from'
    ));
    assert.equal(edited.story.team.messages[0][1],
        "YO, just played with @eggyfried and I don't think there's ever been someone worse at this game");
    assert.equal(edited.story.pileOn.messages.length, 5);
    assert.equal(edited.story.humor.followupMessages[1].text, 'hmmmm, depends on where we were playing');
});

test('both ambushes and the original jail use 15 seconds', () => {
    const CtfWorld = vm.runInNewContext(worldSource + '\nCtfWorld;');
    const world = Object.create(CtfWorld.prototype);
    for (const phase of [
        ...world.jailPhases(),
        ...world.ambushPhases(true),
        ...world.ambushPhases(false)
    ]) {
        if (phase.capture === 'You') assert.equal(phase.jailSeconds, 15);
    }
});

test('ambush movement does not consume the jail countdown before capture completes', () => {
    const CtfWorld = vm.runInNewContext(worldSource + '\nCtfWorld;');
    const world = Object.create(CtfWorld.prototype);
    world.clock = 0;
    world.player = { x: 14.5, z: 4, jail: 15, storyJail: true, shortJail: true };
    world.jailRemaining = 15;
    world.transition = {
        phases: [{ duration: 6, capture: 'You', jailSeconds: 15 }],
        index: 0,
        elapsed: 0
    };
    world.activeBots = () => [];
    world.updatePlayer = () => {};
    world.resolveTags = () => {};
    world.updateIgnoredJail = () => {};
    world.status = {};
    world.updateStory(3);
    assert.equal(world.jailRemaining, 15);
    assert.equal(world.transition.elapsed, 3);
});
