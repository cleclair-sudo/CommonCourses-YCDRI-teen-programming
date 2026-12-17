'use strict';

const CTF_NOTES = {
    boundary: 'You are allowed to ask someone to stop. If they ignore that boundary, it is their responsibility, not a failure of your wording or your gaming skills.',
    humor: 'Humor sometimes changes a conversation, but you never have to laugh along or hide hurt feelings to keep playing. If the behavior returns, you can block, report, or leave.',
    apology: 'You do not owe an apology for feeling hurt. Agreeing with insults does not make them true, and a group joining in does not make the behavior okay.',
    retaliation: 'Wanting to defend yourself makes sense. Trading insults can escalate the situation and may break the rules too. You can protect yourself without arguing back.',
    block: 'In this simulation, blocking hides these players and their chat. On real platforms, blocking can limit contact, but the exact effects vary. It does not guarantee a different server or stop someone using another account. Pair it with leaving or getting help if needed.',
    report: 'This is a practice report, not a real submission. On a real platform, report the specific messages or behavior and keep evidence privately when safe. Moderation may take time; reporting does not immediately remove someone or make you safe.',
    leave: 'Taking a break is a valid choice, not a loss. You do not have to stay in an upsetting game or prove yourself. A trusted adult can help you decide what to do next.',
    grief: 'Repeatedly setting you up to be captured is griefing, not just ordinary competition. You do not have to keep following teammates who are deliberately making the game miserable.'
};

const ctfChoice = (label, next, note = '', reply = '') => ({ label, next, note, reply });

const CTF_STORY = {
    welcome: {
        chapter: '01 / YOUR FIRST SERVER',
        title: 'A new computer. A new game.',
        context: 'You finally got a computer for your birthday and join a Capture the Flag game as @eggyfried. Only one other player joins: @Bluemymind. The game starts, and he wins the first round.',
        mode: 'duel',
        choices: [ctfChoice('Play again', 'rematch')]
    },
    rematch: {
        chapter: '01 / ONE VERSUS ONE',
        title: 'It stops feeling friendly.',
        context: 'You start another round with @Bluemymind. Instead of keeping the competition friendly, they begin insulting your skills. Winning or losing does not make that okay.',
        messages: [['Bluemymind', 'dogwater. actual trashbucket lol']],
        choices: [
            ctfChoice('Keep playing 1 v 1 with @Bluemymind', 'duel'),
            ctfChoice('Reload for a larger team game', 'team')
        ]
    },
    duel: {
        chapter: '01 / REPEATED TRASH TALK',
        title: 'Still just a joke?',
        context: '@Bluemymind keeps commenting on every mistake. You want it to stop.',
        messages: [['Bluemymind', 'never seen anyone play this badly. secondhand embarrassment']],
        choices: [
            ctfChoice('Jokingly ask them to knock it off', 'duelHint', '', 'Aha, I am still learning. Not too much on me now.'),
            ctfChoice('Tell them it bothers you and ask them to stop', 'duelBoundary', CTF_NOTES.boundary, 'I am new here. The comments are bothering me. Please stop.')
        ]
    },
    duelHint: {
        chapter: '01 / A HINT IGNORED',
        title: 'They do not take the hint.',
        context: 'You tried keeping things light, but the comments continue.',
        messages: [['Bluemymind', 'not my fault you are so awful']],
        choices: [
            ctfChoice('Send a joking reply back', 'humor', CTF_NOTES.humor, 'I am sobbing.'),
            ctfChoice('Explain that you are a newbie', 'duelBoundary', CTF_NOTES.boundary, 'It is my first time playing. Can you stop making fun of me?')
        ]
    },
    duelBoundary: {
        chapter: '01 / YOUR BOUNDARY MATTERS',
        title: 'They blame you for being upset.',
        context: 'They dismiss your request to stop. You feel embarrassed and upset.',
        messages: [['Bluemymind', 'it was just a joke. play better if you do not want comments']],
        choices: [
            ctfChoice('Log off', 'breakEnd', CTF_NOTES.leave),
            ctfChoice('Apologize and keep playing', 'apology', CTF_NOTES.apology, 'Sorry, I guess I was being dramatic.'),
            ctfChoice('Tell them off', 'escalation', CTF_NOTES.retaliation, 'You are being mean. Stop.'),
            ctfChoice('Block them', 'blocked', CTF_NOTES.block)
        ]
    },
    team: {
        chapter: '02 / TEAM SERVER',
        title: 'A bigger lobby. The same player.',
        context: 'You reload, hoping the skill levels will be more balanced. @Bluemymind is in this lobby too, and starts telling everyone how badly you played.',
        mode: 'team',
        messages: [['Server', 'Team match: @eggyfried, @Bluemymind, and @frizzB67 on blue.'], ['Bluemymind', 'just played eggyfried. still learning the controls lol']],
        choices: [
            ctfChoice('Ignore the comments', 'pileOn'),
            ctfChoice('Make a joke about yourself and play along', 'pileOn', '', 'Okay, that last slip was pretty funny.'),
            ctfChoice('Defend yourself: explain you are new', 'embarrassed', CTF_NOTES.boundary, 'I have never played before. Give me a chance.')
        ]
    },
    pileOn: {
        chapter: '02 / EVERYONE JOINS IN',
        title: 'The joke keeps going.',
        context: 'More players join in. At first it did not bother you much, but now you feel self-conscious. Being outnumbered does not mean they are right.',
        messages: [['SammyP', 'blue team really got the beginner today'], ['Bluemymind', 'told you lol']],
        choices: [
            ctfChoice('Ignore them and continue to play', 'jail'),
            ctfChoice('Jokingly ask them to knock it off', 'teamHint', '', 'Aha, not too much on your teammate.'),
            ctfChoice('Tell them it bothers you and ask them to stop', 'embarrassed', CTF_NOTES.boundary, 'The jokes are getting old. Please stop.')
        ]
    },
    teamHint: {
        chapter: '02 / A HINT IGNORED',
        title: 'They double down.',
        context: 'Others echo @Bluemymind instead of letting the joke go.',
        messages: [['Bluemymind', 'not our fault you are awful'], ['SammyP', 'yeah lol']],
        choices: [
            ctfChoice('Send a joking reply back', 'teamHumor', CTF_NOTES.humor, 'I am sobbing.'),
            ctfChoice('Explain that you are a newbie', 'embarrassed', CTF_NOTES.boundary, 'I am still learning the controls.'),
            ctfChoice('Keep playing', 'jail')
        ]
    },
    embarrassed: {
        chapter: '02 / NOTHING TO PROVE',
        title: 'You feel more embarrassed.',
        context: 'You tell them you are new and ask them to stop. Their responses leave you feeling more embarrassed. You started playing to have fun, not to feel bad.',
        messages: [['SammyP', 'we can tell you are new']],
        choices: [
            ctfChoice('Log off and take a break', 'breakAgain', CTF_NOTES.leave),
            ctfChoice('Keep playing', 'jail')
        ]
    },
    teamBoundary: {
        chapter: '02 / A BOUNDARY IGNORED',
        title: '"You are too sensitive."',
        context: 'The other players dismiss your feelings and keep piling on. That does not make your feelings invalid.',
        messages: [['SammyP', 'it was just a joke. you are so sensitive'], ['Bluemymind', 'play better then']],
        choices: [
            ctfChoice('Log off', 'breakEnd', CTF_NOTES.leave),
            ctfChoice('Apologize and keep playing', 'apology', CTF_NOTES.apology, 'Sorry for making a big deal out of it.'),
            ctfChoice('Tell them off', 'escalation', CTF_NOTES.retaliation, 'You need to stop treating me like this.'),
            ctfChoice('Block them', 'blocked', CTF_NOTES.block),
            ctfChoice('Do not respond and keep playing', 'respawn')
        ]
    },
    jail: {
        chapter: '03 / LEFT BEHIND',
        title: 'Waiting for your team.',
        context: 'In the story match, a red player tags you. Your teammates run around while you wait in jail. This story pause is separate from the practice arena score.',
        effect: 'jail',
        messages: [['Server', '@eggyfried was tagged. A teammate can rescue them.']],
        choices: [
            ctfChoice('Message the blue team asking for a rescue', 'rescue', '', 'Can someone rescue me?'),
            ctfChoice('Wait a bit longer', 'jailComment')
        ]
    },
    rescue: {
        chapter: '03 / A SUSPICIOUS INVITATION',
        title: '"Follow me."',
        context: 'No one comes. Your jail window ends and you respawn. @Bluemymind finally responds.',
        effect: 'release',
        messages: [['Bluemymind', 'whoops, missed it. follow me']],
        choices: [
            ctfChoice('Follow them', 'ambush')
        ]
    },
    jailComment: {
        chapter: '03 / BAITING A REACTION',
        title: 'Another joke at your expense.',
        context: 'While you wait, the chat turns back to you.',
        messages: [['SammyP', 'blue is doing better with eggyfried in jail'], ['Bluemymind', 'remember, no jokes or they will cry']],
        choices: [
            ctfChoice('Ignore the message', 'respawn'),
            ctfChoice('Send a joking reply', 'teamHumor', CTF_NOTES.humor, 'I am sobbing.'),
            ctfChoice('Defend yourself', 'teamBoundary', CTF_NOTES.boundary, 'I already asked you to stop.')
        ]
    },
    respawn: {
        chapter: '03 / BACK IN THE GAME',
        title: 'Your teammates wave you over.',
        context: 'Your jail window ends. You see your blue teammates waiting by the woods.',
        effect: 'release',
        choices: [
            ctfChoice('Follow them', 'secondAmbush'),
            ctfChoice('Go the other way', 'grief', CTF_NOTES.grief)
        ]
    },
    ambush: {
        chapter: '03 / NOT A TEAM EFFORT',
        title: 'Straight into red territory.',
        context: 'You follow through the woods, spot red players, and warn your team. Your teammate disappears and you are surrounded and tagged.',
        effect: 'ambush',
        messages: [['You', 'Watch out, red nearby!']],
        choices: [
            ctfChoice('Ask the blue team for a rescue', 'secondInvite', '', 'Can you help me out?'),
            ctfChoice('Wait out the jail window', 'jailComment')
        ]
    },
    secondInvite: {
        chapter: '03 / A PATTERN EMERGES',
        title: 'Another invitation.',
        context: 'Your teammates say they are busy. After you respawn, they wave you over again.',
        effect: 'release',
        messages: [['frizzB67', 'sorry, busy'], ['Bluemymind', 'gotta wait it out']],
        choices: [
            ctfChoice('Follow them again', 'secondAmbush', CTF_NOTES.grief),
            ctfChoice('Go the other way', 'grief', CTF_NOTES.grief)
        ]
    },
    secondAmbush: {
        chapter: '03 / RECOGNIZING GRIEFING',
        title: 'They leave you to be captured again.',
        context: 'You follow your teammates into the woods again. Red players surround you, and the blue teammates leave you to be captured. After the second ambush, you are convinced they are setting you up.',
        effect: 'ambush',
        choices: [
            ctfChoice('Block them', 'blocked', CTF_NOTES.block),
            ctfChoice('Call them out', 'escalation', CTF_NOTES.retaliation, 'You are setting me up on purpose. Stop.'),
            ctfChoice('Log off', 'break', CTF_NOTES.leave)
        ]
    },
    grief: {
        chapter: '03 / RECOGNIZING GRIEFING',
        title: 'They are setting you up.',
        context: 'You see the red players coming from the direction your teammates tried to lead you. The blue players stand back and watch. It is clear that they are teaming up to make you the target.',
        effect: 'grief',
        choices: [
            ctfChoice('Block them', 'blocked', CTF_NOTES.block),
            ctfChoice('Call them out', 'escalation', CTF_NOTES.retaliation, 'You are setting me up on purpose. Stop.'),
            ctfChoice('Log off', 'break', CTF_NOTES.leave)
        ]
    },
    escalation: {
        chapter: '04 / TIME TO GET SUPPORT',
        title: 'The harassment escalates.',
        context: 'The argument gets worse. @SammyP uses an ableist slur and sends a message encouraging self-harm. The exact words are not reproduced here. This is serious harassment, and it is not your fault.',
        messages: [['Server', '[A slur and a self-harm-directed message were withheld from this simulation.]']],
        choices: [
            ctfChoice('Report the harassment', 'reported', CTF_NOTES.report),
            ctfChoice('Block the players', 'blocked', CTF_NOTES.block),
            ctfChoice('Log off and get help', 'break', CTF_NOTES.leave),
            ctfChoice('Attack them in return', 'retaliation', CTF_NOTES.retaliation)
        ]
    },
    retaliation: {
        chapter: '04 / TRY A SAFER RESPONSE',
        title: 'You do not have to win an argument.',
        context: 'Firing back could escalate the harassment and put your own account at risk. No insulting message has been sent for you. What would help protect you now?',
        choices: [
            ctfChoice('Return to the safety options', 'escalation')
        ]
    },
    apology: {
        chapter: 'REFLECT / YOUR FEELINGS COUNT',
        title: 'You did not cause this.',
        context: 'Apologizing might feel like a way to make the conflict disappear, but it does not mean the comments stop hurting. The people making the comments are responsible for their behavior.',
        choices: [
            ctfChoice('Go back to the options', 'returnOptions')
        ]
    },
    humor: {
        chapter: 'REFLECT / A CHANGE IN TONE',
        title: 'The conversation moves on.',
        context: 'A player laughs at your reply and the conversation shifts away from your mistakes. You get some space to learn the controls. Humor happened to help this time; it is not your responsibility to entertain people into treating you well.',
        messages: [['Bluemymind', 'wait, okay, that was funny']],
        choices: [
            ctfChoice('Finish with a reflection', 'finishHumor')
        ]
    },
    teamHumor: {
        chapter: 'REFLECT / A CHANGE IN TONE',
        title: 'The conversation moves on.',
        context: 'SammyP laughs at your reply and the conversation shifts away from your mistakes. You get some space to learn the controls. Humor happened to help this time; it is not your responsibility to entertain people into treating you well.',
        messages: [['SammyP', 'wait, okay, that was funny']],
        choices: [
            ctfChoice('Finish with a reflection', 'finishHumor')
        ]
    },
    blocked: {
        chapter: 'SAFETY TOOL / BLOCK',
        title: 'Blocked in this practice session.',
        context: 'The fictional players and their messages are now hidden. The practice arena continues, but blocking by itself does not end a real match or guarantee that harassment cannot happen again. What else would you pair with it?',
        effect: 'block',
        choices: [
            ctfChoice('Go back to the options', 'returnOptions')
        ]
    },
    reported: {
        chapter: 'SAFETY TOOL / REPORT',
        title: 'Practice report recorded.',
        context: 'In a real game, use Report to identify the relevant player, messages, and behavior. This local practice action is not sent to any platform, and it does not remove the players. What would help you in the moment?',
        effect: 'report',
        choices: [
            ctfChoice('Go back to the options', 'returnOptions')
        ]
    },
    break: {
        chapter: 'SAFETY TOOL / TAKE A BREAK',
        title: 'You stepped away.',
        context: 'The arena is paused. You noticed that the game was not fun and gave yourself space. You can talk to a trusted adult and keep evidence privately when safe. Your friends should respect a request to stop, too.',
        effect: 'pause',
        choices: [
            ctfChoice('Go back to the options', 'returnOptions')
        ]
    },
    breakEnd: {
        chapter: 'SAFETY TOOL / TAKE A BREAK',
        title: 'You stepped away.',
        context: 'You noticed that the game was not fun and gave yourself space. Taking a break can help when people are not respecting your boundaries.',
        effect: 'pause',
        choices: [
            ctfChoice('Finish and plan a safer next session', 'finishSafety')
        ]
    },
    breakAgain: {
        chapter: 'SAFETY TOOL / TAKE A BREAK',
        title: 'You stepped away.',
        context: 'You noticed that the game was not fun and gave yourself space. Would you like to try playing again?',
        effect: 'pause',
        choices: [
            ctfChoice('Try again the next day', 'nextDay'),
            ctfChoice('Finish and plan a safer next session', 'finishSafety')
        ]
    },
    blockedNextDay: {
        chapter: 'SAFETY TOOL / BLOCK',
        title: 'Blocked in this practice session.',
        context: 'The fictional players and their messages are now hidden. On real platforms, blocking can limit contact, but it does not guarantee that you will never encounter someone again.',
        effect: 'block',
        choices: [
            ctfChoice('Finish and plan a safer next session', 'finishSafety')
        ]
    },
    nextDay: {
        chapter: '05 / THE NEXT DAY',
        title: 'A familiar username.',
        context: 'You log in the next day, play a few games, and start feeling more confident. After your team wins, you notice @SammyP from the previous session. This feels like the same situation happening again. What do you do?',
        effect: 'newDay',
        mode: 'team',
        choices: [
            ctfChoice('Block them in this server', 'blockedNextDay', CTF_NOTES.block),
            ctfChoice('Log off and try a different game', 'finishDifferent', CTF_NOTES.leave),
            ctfChoice('Keep playing', 'jail')
        ]
    }
};

const CTF_ENDINGS = {
    finishHumor: ['A lighter moment, not an obligation', 'Sometimes a joke shifts the mood. You still have the right to stop responding, set a boundary, block, report, or leave if the teasing returns.'],
    finishSafety: ['Your safety is not a scoreboard', 'For your next session, consider playing with friends you know, reviewing privacy and chat settings with a trusted adult, or using a private server when available. You never owe strangers another round.'],
    finishDifferent: ['A different game is a valid choice', 'Recognizing a situation you do not want to repeat is a useful skill. Choose an experience and people that let you have fun without being targeted.']
};

window.CommonCourseGameText?.register('capture_the_flag', 'arena', {
    CTF_NOTES,
    CTF_STORY,
    CTF_ENDINGS
});
