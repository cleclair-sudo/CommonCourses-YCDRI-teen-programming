const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const file = path.join(__dirname, '..', 'games', 'phone', 'phone.js');
const source = fs.readFileSync(file, 'utf8');
const data = source.slice(0, source.indexOf('const $ ='));
const { adventure, reveals, endings, actionHints } = vm.runInNewContext(
    data + '\n({ adventure, reveals, endings, actionHints });'
);

test('each revised terminal choice shows its reveal before the correct explanation', () => {
    const routes = [
        ['original', 'scroll', 'end_scroll'],
        ['notifications', 'deleteComment', 'end_delete_comment'],
        ['notifications', 'reportComments', 'end_report_comments'],
        ['notifications', 'likeComment', 'end_like_details'],
        ['notifications', 'reply', 'end_reply'],
        ['teammate', 'repost', 'end_repost_stitch'],
        ['teammate', 'likePost', 'end_like_stitch'],
        ['teammate', 'messageTeammate', 'end_message_teammate'],
        ['teammate', 'reportPost', 'end_report_stitch']
    ];
    const reached = new Set();
    for (const [scene, action, ending] of routes) {
        const id = adventure[scene].paths[action];
        assert.ok(reveals[id], `${scene}/${action} skipped its reveal`);
        assert.equal(reveals[id].ending, ending);
        assert.ok(endings[ending], `Missing explanation for ${scene}/${action}`);
        reached.add(id);
    }
    assert.deepEqual([...reached].sort(), Object.keys(reveals).sort());
    assert.equal(adventure.followup.paths.screenrecord, 'end_evidence');
    assert.ok(!adventure.teammate.paths.scroll, 'The old scroll route must not replace liking the stitch');
});

test('the reveals preserve misidentification, consequences, and the flowchart timing', () => {
    assert.match(reveals.reveal_scroll.context, /another POV.*isn’t the girl.*relieved/);
    for (const action of ['deleteComment', 'reportComments', 'likeComment', 'reply']) {
        const reveal = reveals[adventure.notifications.paths[action]];
        assert.match(reveal.context, /few days later.*same name and similar features.*isn’t actually/);
        assert.match(reveal.context, /little sister.*bus stop.*threatening letters.*chalk messages.*really unsafe/);
    }
    for (const action of ['repost', 'likePost', 'messageTeammate', 'reportPost']) {
        const reveal = reveals[adventure.teammate.paths[action]];
        assert.match(reveal.context, /same name and similar features.*isn’t actually.*hurtful.*comments.*own videos/);
        assert.match(reveal.context, action === 'repost' || action === 'likePost' ? /few days later/ : /few hours later/);
    }
    assert.match(reveals.reveal_message_teammate.context, /waiting for your teammate to respond/);
    assert.match(reveals.reveal_report_stitch.context, /waiting to see if Tik Tok takes it down/);
});

test('the revised replies and explanations teach the distinct consequences', () => {
    assert.match(actionHints.notifications.reply, /emphasizing that this is the girl.*take action/);
    for (const reply of adventure.notifications.commentOptions) {
        assert.equal(reply.rating, 'Harmful comment');
        assert.match(reply.feedback, /unverified|uncertain/);
    }
    assert.match(endings.end_report_comments.detail, /too late.*right thing.*report the video and comments.*false/);
    assert.match(endings.end_like_details.detail, /good intentions.*pick and choose.*misinformation/s);
    assert.match(endings.end_reply.detail, /replying.*private personal information.*homes.*innocent/s);
    assert.match(endings.end_delete_comment.detail, /does not delete the replies.*physical location.*innocent/);
    for (const id of ['end_repost_stitch', 'end_like_stitch', 'end_message_teammate', 'end_report_stitch']) {
        assert.match(endings[id].detail, /Personal appearance and skills.*unrelated.*larger fight/);
    }
    assert.match(endings.end_evidence.detail, /delete, edit, and digitally alter.*repeated pattern.*no screen recording/s);
});
