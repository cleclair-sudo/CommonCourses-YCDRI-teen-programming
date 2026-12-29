'use strict';

const ctfChoice = (label, next, hint = '', reply = '') => ({ label, next, hint, reply });

const CTF_CHATTER = {
    duel: [
        { from: 'Bluemymind', text: 'still waiting for you to catch up' },
        { from: 'Bluemymind', text: 'that flag is not going to grab itself' },
        { from: 'Bluemymind', text: 'another lap before you get here?' },
        { from: 'Bluemymind', text: 'I love playing against idiots. Easy points for me. You SUCK DUDE.' }
    ],
    team: [
        { from: 'Bluemymind', text: 'try keeping up this round' },
        { from: 'frizzB67', text: 'we are already across the map' },
        { from: 'SammyP', text: 'your team is doing all the work' },
        { from: 'Redline', text: 'that flag is staying right here' },
        { from: 'PixelRush', text: 'saw that move coming' }
    ],
    jail: [
        { from: 'Bluemymind', text: 'we can handle the flag without you' },
        { from: 'frizzB67', text: 'back in jail already?' },
        { from: 'SammyP', text: 'that was a short escape' },
        { from: 'Redline', text: 'same route every time' }
    ]
};

const ctfChatter = (kind) => CTF_CHATTER[kind].map((line) => ({ ...line }));

const CTF_FEEDBACK = {
    humor: 'Sometimes, acting like we aren’t bothered by bullying actually gets them to stop. Bullies try to get a reaction out of you, and responding with a deadpan or a joke back can help to make the conversation feel lighter or move in a new direction.',
    leave: 'You made a great choice in logging off for the moment. You recognized that you were feeling upset and judged, and removed yourself from the situation. Sometimes, we stay in uncomfortable or upsetting situations for too long because we think we’re overreacting and/or fear judgement for setting boundaries. You’ve now asked them multiple times to stop and they haven’t listened, so it’s unlikely that they will. You’re just a random username on the screen to them. In a case like this, where you’re playing with random strangers on the internet, you should not feel obligated to keep interacting with them. Even if a similar situation happens with your friends, it’s always a good idea to take a break when you’re feeling upset. Sometimes, the phyiscal act of you leaving a game can have more impact in the bullies realizing how much their actions upset you than if you said something.',
    tryAgain: 'You made a great choice in logging off for the moment. You recognized that you were feeling upset and judged, and removed yourself from the situation. Sometimes, we stay in uncomfortable or upsetting situations for too long because we think we’re overreacting and/or fear judgement for setting boundaries. In a case like this, where you’re playing with random strangers on the internet, you should not feel obligated to keep interacting with them. Even if a similar situation happens with your friends, it’s always a good idea to take a break when you’re feeling upset. Would you like to try playing again?',
    apology: 'While apologizing in the immediate moment might feel like it makes the drama just go away and stop, it actually reaffirms to the bullies that their behavior is normal and acceptable. Even if you apologize in the game right now, they’ll probably continue to tease you. Just because you verbally agreed that their teasing shouldn’t actually bother you doesn’t mean that it isn’t still upsetting you. Instead, as they continue to joke about you, your feelings might get worse and worse; you may start to convince yourself that what they’re saying is true. With random usernames and avatars on the screen, it’s easy to forget that there are real people behind them, with real feelings that you’re hurting. What might be a better choice?',
    teamApology: 'Just because everyone else is agreeing with the person making fun of you, it doesn’t mean that they’re right or that your feelings are invalid. While apologizing in the immediate moment might feel like it makes the drama just go away and stop, it actually reaffirms to the bullies that their behavior is normal and acceptable. Even if you apologize in the game right now, they’ll probably continue to tease you. Just because you verbally agreed that their teasing shouldn’t actually bother you doesn’t mean that it isn’t still upsetting you. Instead, as they continue to joke about you, your feelings might get worse and worse; you may start to convince yourself that what they’re saying is true. With random usernames and avatars on the screen, it’s easy to forget that there are real people behind them, with real feelings that you’re hurting. What might be a better choice?',
    block: 'Blocking another user does two things: it prevents them from accessing your profile and it prevents you from seeing their messages and profile as well. In this case, once you block the user, you should no longer be able to see their messages in the chat. In game-based apps such as Roblox, this means that they can’t follow you into other experiences and the app will try to prevent you from joining the same server, though it is not a guarantee. If they’re making you upset or uncomfortable, that’s enough reason to block them. It won’t notify them, and if they realize they can’t access you/your profile anymore, they can’t say anything about it in retaliation because they’re blocked.',
    report: 'It’s important to report someone for threatening and harassing language. Even though it won’t immediately solve the issue of them bullying you, apps track reports on the same account and review messages. You could help prevent someone else from being harassed like you were. Is there an action you could take in addition to this that would help you in the moment?',
    retaliation: 'It’s good that you want to defend yourself, but especially on the internet, when we can’t see the person on the other side of the screen, disagreements turn into arguments that go too far. At this point in the game, you have tried to defend yourself multiple times and not only have they not listened, but they’ve severely escalated their attack. Once someone reaches a certain point like this where they’re calling you slurs and death threats, they are beyond reasoning with. By engaging with their behavior, you’re increasing the likelihood that they continue to escalate. You also don’t want to end up stooping to their level, which is a) also bullying, and b) could get you banned. What’s a better choice you could make?',
    leaveGrief: 'You made a great choice in logging off for the moment. You recognized that you were feeling upset and judged, and removed yourself from the situation. Not only did they keep making fun of you, but they also kept purposefully going for you in the game and teaming up on you. Sometimes, we stay in uncomfortable or upsetting situations for too long because we think we’re overreacting and/or fear judgement for setting boundaries. They have not listened to your requests to stop, and have only escalated their behavior, so it seems unlikely that they will listen if you call them out. In a case like this, where you’re playing with random strangers on the internet, you should not feel obligated to keep interacting with them. Even if a similar situation happens with your friends, it’s always a good idea to take a break when you’re feeling upset. With your friends, however, it is a good idea to talk with them about how they’re hurting your feelings. Your friends should respect your request to stop. Is there another action you could pair with logging out?',
    leaveEscalation: 'You made a great choice in logging off for the moment. You recognized that you were feeling upset and judged, and removed yourself from the situation. Sometimes, we stay in uncomfortable or upsetting situations for too long because we think we’re overreacting and/or fear judgement for setting boundaries. You’ve now asked them multiple times to stop and they haven’t listened, so it’s unlikely that they will.At this point, they’ve escalated their attacks so much that your words probably won’t stop them. You’re just a random username on the screen to them. In a case like this, where you’re playing with random strangers on the internet, you should not feel obligated to keep interacting with them. Even if a similar situation happens with your friends, it’s always a good idea to take a break when you’re feeling upset. Sometimes, the phyiscal act of you leaving a game can have more impact in the bullies realizing how much their actions upset you than if you said something. Is there another action you could pair with this?',
    different: 'Good choice. No need to have a repeat of the last time you played and got made fun of. It’s good to try to avoid situations where cyberbullying can happen once you recognize them. There are plenty of other games you can play instead.'
};

const CTF_HINTS = {
    subtle: 'You want them to stop, but don’t want them to start making fun of you for being a “snowflake” that can’t take a joke.',
    newbie: 'They didn’t take your subtle hint to stop, so maybe if you explain that you’ve never played before they’ll lay off.',
    humor: 'They didn’t respond apologetically the last time you tried to ask them to stop, so you decide to try a different strategy. Maybe playing it cool will make them lay off.',
    teamHumor: 'They didn’t respond apologetically the last time you tried to ask them to stop, so you decide to try a different strategy and not even ask them to stop, just lean into their joke. Maybe playing it cool will make them lay off.',
    boundary: 'They’ve spent the whole game joking about how bad you are and you’re tired of it. You ask them to stop and tell them that you’ve never played before.',
    prove: 'Now you feel like you’ll be proving them right if you don’t keep playing.',
    follow: 'They’ve been successfully evading the red team and completing the missions to help capture the flag, so you decide to stick even closer to them this time. Hopefully, if you’re between the two of them, you won’t be captured again.',
    otherWay: 'Last time you followed one of them, they led you straight into the enemy’s arms. You think your own teammates might be purposefully getting you in jail and test your theory by running in the other direction.',
    callOut: 'They’re just being jerks and shouldn’t act like this. You decide to hold strong and defend yourself again.',
    block: 'You don’t want to have any more accidental interactions with these people, so you block them.',
    blockPerson: 'You don’t want to have any more accidental interactions with this person, so you block them.',
    report: 'Saying slurs and telling people to kill themselves at all, and over a game at that, is not okay. You decide to report them on Roblox.',
    leaveEscalation: 'You don’t feel comfortable playing anymore and you’re honestly a bit freaked out.',
    attack: 'They want to take it that far? Fine, let’s see if they like it being dished back to them.'
};

const CTF_GRIEF_CHOICES = [
    ctfChoice('BLOCK THEM', 'blocked', CTF_HINTS.block),
    ctfChoice('CALL THEM OUT', 'escalation', CTF_HINTS.callOut, 'You’re being mean and teaming up on me. Please stop.'),
    ctfChoice('LOG OFF', 'leaveGrief', 'Instead of getting better, the game just keeps getting worse. Not only are they making fun of you, but now they’re all teaming up to attack you. You’re tired of it and just want to be done.')
];

const CTF_STORY = {
    welcome: {
        title: 'Capture the Flag',
        context: 'You finally got a computer for your birthday and can now play the games all of your friends have been talking about. You download Roblox and make an account. As you’re scrolling through the different game options, you see one that says Capture the Flag. You’ve played that before in gym class, so you decide it’s a good one to start with. You join the lobby and wait for other players. Someone else enters the chat room and the game immediately starts. It’s just you and one other player and he wins.',
        stage: 'firstRound', mode: 'duel',
        choices: [ctfChoice('PLAY AGAIN', 'rematch')]
    },
    rematch: {
        title: 'Play again',
        context: 'You and @Bluemymind keep playing and he’s running laps around you. He keeps trash talking and saying that you’re dogwater, trashbucket, etc. You haven’t won once.',
        messages: [['Bluemymind', 'dogwater'], ['Bluemymind', 'trashbucket']],
        chatter: ctfChatter('duel'),
        stage: 'duel',
        choices: [
            ctfChoice('KEEP PLAYING 1 V 1 WITH @BLUEMYMIND', 'duel', 'There’s a chance you could still beat him!!! ... right?'),
            ctfChoice('RELOAD FOR LARGER TEAM GAME', 'team', 'Hopefully the skill level of players will be a little more balanced with larger groups.')
        ]
    },
    duel: {
        title: 'One versus one',
        context: '@Bluemymind keeps commenting on your skills, saying that he’s never seen anyone play SO horribly and he’s honestly getting second hand embarrassment for you.',
        messages: [['Bluemymind', 'second hand embarrassment for you.']],
        chatter: ctfChatter('duel'),
        choices: [
            ctfChoice('JOKINGLY ASK HIM TO KNOCK IT OFF (AHA DON’T WORRY, I KNOW THAT YOU’RE WINNING, NOT TOO MUCH ON ME NOW)', 'duelHint', CTF_HINTS.subtle, 'AHA DON’T WORRY, I KNOW THAT YOU’RE WINNING, NOT TOO MUCH ON ME NOW'),
            ctfChoice('TELL THEM YOU’RE BOTHERED AND ASK THEM TO STOP', 'duelBoundary', 'He’s spent the whole game joking about how bad you are and you’re tired of it. You ask him to stop and tell him that you’ve never played before.', 'I’ve never played before. Please stop making fun of me.')
        ]
    },
    duelHint: {
        title: 'Game chat',
        context: '@bluemymind responds saying, “it’s not my fault that you’re so awful”',
        messages: [['Bluemymind', 'it’s not my fault that you’re so awful']],
        chatter: ctfChatter('duel'),
        choices: [
            ctfChoice('SEND A JOKING REPLY BACK (“I’M SOBBING”)', 'humor', CTF_HINTS.humor, 'I’M SOBBING'),
            ctfChoice('TRY TO EXPLAIN THAT YOU’RE A NEWBIE', 'duelBoundary', CTF_HINTS.newbie, 'I’ve never played before. I’m still learning.')
        ]
    },
    duelBoundary: {
        title: 'Game chat',
        context: '@Bluemymind responds back “damn, it was just a joke, you really are a crybaby now, you should play better if you don’t want to be insulted” You’re feeling bit embarrassed and upset.',
        messages: [['Bluemymind', 'damn, it was just a joke, you really are a crybaby now, you should play better if you don’t want to be insulted']],
        chatter: ctfChatter('duel'),
        choices: [
            ctfChoice('LOG OFF', 'leave', 'You’ve asked them to stop making fun of you and they haven’t listened. The game isn’t even fun anymore, so you log off at the soonest opportunity.'),
            ctfChoice('APOLOGIZE AND KEEP PLAYING', 'apology', 'You feel stupid for being so dramatic, and it’s not like you think they’re wrong. You decide to apologize for being so dramatic and continue playing the game.', 'Sorry for being so dramatic.'),
            ctfChoice('TELL THEM OFF', 'escalation', 'They’re just being a jerk and shouldn’t act like this. You decide to hold strong and defend yourself again.', 'You’re being mean. Stop making fun of me.'),
            ctfChoice('BLOCK THEM', 'blocked', 'You don’t want to have any more accidental interactions with him since he’s people, so you block them.')
        ]
    },
    humor: {
        title: 'Game chat',
        context: 'Your plan works! @Bluemymind replies back and says “Wait, but he’s funny?” The conversation shifts to if you were playing capture the flag in real life, how far away someone would have to be to hear you cry. The game continues and you’re able to build up your confidence on the controller without the whole game being jokes at your expense.',
        messages: [['Bluemymind', 'Wait, but he’s funny?']],
        followupMessages: [
            { from: 'Bluemymind', text: 'if you actually were crying and we were playing in real life, think i would be able to find and tag you' },
            { from: 'You', text: 'hmmmm, depends on where we were playing' }
        ],
        stage: 'humor',
        choices: [ctfChoice('Continue', 'finishHumor')]
    },
    team: {
        title: 'Team game',
        context: 'More players are in the waiting room and you start a team game. @bluemymind immediately starts the chat by saying that they were just playing with you and absolutely dominating, talking about how poorly you played.',
        messages: [['Bluemymind', "YO, just played with @eggyfried and I don't think there's ever been someone worse at this game"]],
        mode: 'team', stage: 'team',
        chatter: ctfChatter('team'),
        choices: [
            ctfChoice('IGNORE THEM', 'pileOn', 'You hope that the game will move along and hopefully a different topic of conversation will come up, so you don’t engage with the chat.'),
            ctfChoice('MAKE A JOKE ABOUT YOURSELF AND PLAY ALONG', 'pileOn', 'It is funny that you slipped that last time, so you decide to laugh along.', 'Apparently my best move is slipping!'),
            ctfChoice('DEFEND YOURSELF', 'embarrassed', 'You tell them that you’ve never played before in the hopes that they’ll lay off.', 'I’ve never played before. I’m still learning.')
        ]
    },
    pileOn: {
        title: 'Game chat',
        chatter: ctfChatter('team'),
        context: 'They continue to make jokes that you’re the butt of and now everyone is joining in. At first you thought it was kind of funny/weren’t too bothered but now that they haven’t stopped, you’re getting a little self-conscious.',
        messages: [
            ['Bluemymind', 'this is supposed to be capture the flag, not constantly end up in jail'],
            ['frizzB67', 'kinda pathetic'],
            ['SammyP', 'rotton eggyfried'],
            ['Redline', '@eggyfried must think this is opposite day'],
            ['PixelRush', "hey red team, you guys can take @eggyfried, he's dead weight"]
        ],
        choices: [
            ctfChoice('IGNORE/ CONTINUE TO PLAY', 'jail', 'You guess that this is just how online game chats go, and feel a bit silly for taking these comments to heart.'),
            ctfChoice('JOKINGLY ASK THEM TO KNOCK IT OFF (AHA NOT TOO MUCH ON YOUR BOY” )', 'teamHint', CTF_HINTS.subtle, 'AHA NOT TOO MUCH ON YOUR BOY'),
            ctfChoice('TELL THEM YOU’RE BOTHERED AND ASK THEM TO STOP', 'embarrassed', CTF_HINTS.boundary, 'Please stop making fun of me. I’ve never played before.')
        ]
    },
    teamHint: {
        title: 'Game chat',
        context: '@bluemymind responds saying, “it’s not our fault that you’re so awful” Others chime in reemphasizing how bad you are',
        messages: [['Bluemymind', 'it’s not our fault that you’re so awful']],
        chatter: ctfChatter('team'),
        choices: [
            ctfChoice('SEND A JOKING REPLY BACK (“I’M SOBBING”)', 'teamHumor', CTF_HINTS.teamHumor, 'I’M SOBBING'),
            ctfChoice('KEEP PLAYING', 'jail', CTF_HINTS.prove),
            ctfChoice('TRY TO EXPLAIN THAT YOU’RE A NEWBIE', 'embarrassed', CTF_HINTS.newbie, 'I’ve never played before. I’m still learning.')
        ]
    },
    teamHumor: {
        title: 'Game chat',
        context: 'Your plan works! @SammyP replies back and says “Wait, but he’s funny?” The conversation gets shifted to if you were all playing capture the flag in real life, how far away someone would have to be to hear you cry. The game continues and you’re able to build up your confidence on the controller without the whole game being jokes at your expense.',
        messages: [['SammyP', 'Wait, but he’s funny?']],
        stage: 'humor',
        choices: [ctfChoice('Continue', 'finishHumor')]
    },
    embarrassed: {
        title: 'Game chat',
        chatter: ctfChatter('team'),
        context: 'They give answers that make you feel more embarrassed.',
        choices: [
            ctfChoice('LOG OFF', 'tryAgain', 'You started playing to have fun, not feel dumb. You decide to take a break and log off.'),
            ctfChoice('KEEP PLAYING', 'jail', CTF_HINTS.prove)
        ]
    },
    nextDay: {
        title: 'The next day',
        context: 'You log back on the next day and try to play again. You play a few games and are getting a bit more confident. It seems like you’re finally getting used to your controller. After your team wins the game, you go to play it again. You recognize the username @SammyP as one of the players saying mean stuff about you before. This feels like the same situation happening as last time. What do you do?',
        mode: 'team', stage: 'newDay',
        choices: [
            ctfChoice('BLOCK THEM', 'blockedNextDay', CTF_HINTS.blockPerson),
            ctfChoice('LOG OFF/TRY DIFFERENT GAME', 'finishDifferent', 'You don’t want to deal with the same situation as yesterday, so you decide to log out of the game entirely and pick something new.'),
            ctfChoice('KEEP PLAYING', 'jail', 'You feel like you’re playing better than yesterday and want to prove @SammyP wrong, especially if he says something again.')
        ]
    },
    jail: {
        title: 'Waiting in jail',
        chatter: ctfChatter('jail'),
        context: 'You keep playing, but the red team tags you again. Your jail timer is 15 seconds. Your blue teammates keep playing and winning against red, but they avoid you instead of coming to rescue you.',
        stage: 'jail',
        choices: [
            ctfChoice('MESSAGE THE BLUE TEAM ASKING THEM TO RESCUE YOU', 'rescue', 'You want to help and keep playing, so you ask your teammates to save you again.', 'Blue team, can you rescue me?'),
            ctfChoice('WAIT A BIT LONGER FOR THEM TO RESCUE YOU', 'jailComment', 'You don’t want to prove them right by putting their characters in danger of the red team just because you aren’t good.')
        ]
    },
    rescue: {
        title: 'Back in blue territory',
        context: 'You get no response. Your 15 second jailtime window is finally up, and you get transported back into blue territory. You see your blue teammate @bluemymind and they finally respond saying “Whoops, must have missed it, follow me”',
        messages: [['Bluemymind', 'Whoops, must have missed it, follow me']],
        stage: 'release',
        choices: [ctfChoice('FOLLOW THEM', 'ambush')]
    },
    ambush: {
        title: 'In the woods',
        context: 'You follow them through the woods and suddenly see a flash of red. You quickly type in the blue chat “Watch out, red nearby.” You turn to motion to your teammate, but they’ve disappeared and you’re surrounded by red players and get tagged.',
        messages: [['You', 'Watch out, red nearby.']],
        stage: 'firstAmbush',
        choices: [
            ctfChoice('MESSAGE ASKING THE BLUE TEAM FOR A RESCUE', 'secondInvite', 'Your teammate was just there, he must have been able to get away from the red.', 'Blue team, can you rescue me again?'),
            ctfChoice('WAIT OUT THE WINDOW', 'jailComment', 'You feel like you’re dead weight after being captured again and just want to get back into the game without more drama.')
        ]
    },
    secondInvite: {
        title: 'Back in blue territory',
        context: '@frizzB67 and @bluemymind, your two other teammates, message back “sorry, busy” and “gotta wait it out.” Once you’ve respawned in blue territory, you see both of your teammates waving at you.',
        messages: [['frizzB67', 'sorry, busy'], ['Bluemymind', 'gotta wait it out.']],
        stage: 'release',
        choices: [
            ctfChoice('FOLLOW THEM AGAIN', 'secondAmbush', CTF_HINTS.follow),
            ctfChoice('GO THE OTHER WAY', 'grief', CTF_HINTS.otherWay)
        ]
    },
    jailComment: {
        title: 'Game chat',
        chatter: ctfChatter('jail'),
        context: 'While you’re waiting, someone comments in the chat: “When the blue team is doing just as well, even better, when @eggyfried is in jail” One of your teammates, @bluemymind, comments in the chat saying “Don’t you remember @$ammyP, you aren’t allowed to joke about @eggyfried anymore, or they’re gonna cry”',
        messages: [
            ['SammyP', 'When the blue team is doing just as well, even better, when @eggyfried is in jail'],
            ['Bluemymind', 'Don’t you remember @$ammyP, you aren’t allowed to joke about @eggyfried anymore, or they’re gonna cry']
        ],
        choices: [
            ctfChoice('IGNORE THE MESSAGE', 'respawn', 'They’re trying to bait you and you’ve learned from how they responded to you defending yourself last time that you asking them to stop won’t do anything. You decide to just ignore the message and hope they stop when they get no response from you.'),
            ctfChoice('SEND A JOKING REPLY BACK (“I’M SOBBING”)', 'teamHumor', CTF_HINTS.humor, 'I’M SOBBING'),
            ctfChoice('DEFEND YOURSELF', 'teamBoundary', 'They won’t stop trying to embarrass you and make fun of you for playing. You already asked them once, but maybe if you repeat it they’ll listen', 'I’ve already asked you to stop. Please stop making fun of me.')
        ]
    },
    teamBoundary: {
        title: 'Game chat',
        context: '@SammyP responds back “damn, it was just a joke, you really are a crybaby now” The other players start piling on, saying that you’re being super sensitive, etc, that you should play better if you don’t want to be insulted...You’re feeling really embarrassed and upset.',
        messages: [['SammyP', 'damn, it was just a joke, you really are a crybaby now']],
        chatter: ctfChatter('jail'),
        choices: [
            ctfChoice('LOG OFF', 'leave', 'You’ve now asked them multiple times to stop making fun of you and they haven’t listened. The game isn’t even fun anymore, so you log off at the soonest opportunity.'),
            ctfChoice('APOLOGIZE AND KEEP PLAYING', 'teamApology', 'You feel stupid for being so dramatic and since every single player is saying it, they’re probably right. You decide to apologize for being so dramatic and continue playing the game.', 'Sorry for being so dramatic.'),
            ctfChoice('TELL THEM OFF', 'escalation', CTF_HINTS.callOut, 'You’re being mean. Stop making fun of me.'),
            ctfChoice('DON’T RESPOND AND KEEP PLAYING', 'respawn', 'Both of the times you’ve tried to defend yourself it has only made things worse. You decide to keep your head down this time and just focus on the game.'),
            ctfChoice('BLOCK THEM', 'blocked', CTF_HINTS.block)
        ]
    },
    respawn: {
        title: 'Back in blue territory',
        context: 'Your wait window is up and you respawn in blue territory. you see both of your teammates waving at you.',
        stage: 'release',
        choices: [
            ctfChoice('FOLLOW THEM', 'respawnAmbush', CTF_HINTS.follow),
            ctfChoice('GO THE OTHER WAY', 'grief', 'Your teammates have been making fun of you, so you don’t really want to play right next to them')
        ]
    },
    secondAmbush: {
        title: 'In the woods',
        context: 'You follow them into the woods, and again, you’re suddenly ambushed by reds and your blue teammates leave you to be captured. Now that it’s happened twice, you’re pretty convinced that they’re setting you up. How do you move forward.',
        prompt: 'What do you do?',
        stage: 'ambush',
        choices: CTF_GRIEF_CHOICES.map((choice) => ({ ...choice }))
    },
    respawnAmbush: {
        title: 'In the woods',
        context: 'You follow them into the woods, and you’re suddenly ambushed by reds, with your blue teammates leaving you to be captured. Now that it’s happened twice, you’re pretty convinced that they’re setting you up. How do you move forward.',
        prompt: 'What do you do?',
        stage: 'ambush',
        choices: CTF_GRIEF_CHOICES.map((choice) => ({ ...choice }))
    },
    grief: {
        title: 'The other way',
        context: 'You start running the other way. Instead of continuing in your direction, you see your teammates’ icons coming toward you. You turn around and see that the reds are all running at you from the direction your teammates tried to bring you, and your teammates are watching. It’s clear that everyone is ganging up on you.',
        prompt: 'What do you do?',
        stage: 'otherWay',
        choices: CTF_GRIEF_CHOICES.map((choice) => ({ ...choice }))
    },
    escalation: {
        title: 'Game chat',
        context: 'You tell them they’re being mean and ask them to stop. @SammyP brushes it off as a joke, and you push back that it isn’t funny to you. The argument goes back and forth for a few messages before @SammyP’s replies turn personal. They call you names, including the R word, and after another exchange suddenly tell you to “KYS.”',
        openingMessages: [
            { from: 'You', text: 'not funny' },
            { from: 'SammyP', text: 'yeah yeah, whatever' },
            { from: 'You', text: "I mean it, you're being a jerk" },
            { from: 'SammyP', text: "please, you're just terrible and are being a sore sport" },
            { from: 'You', text: 'no, you really need to stop' },
            { from: 'SammyP', text: '@eggyfried is a r*****, piece of scum' },
            { from: 'You', text: "I didn't do anything, stop being mean" }
        ],
        messages: [['SammyP', 'KYS']],
        choices: [
            ctfChoice('REPORT', 'reported', CTF_HINTS.report),
            ctfChoice('BLOCK THEM', 'blockedEscalation', CTF_HINTS.blockPerson),
            ctfChoice('LOG OFF', 'leaveEscalation', CTF_HINTS.leaveEscalation),
            ctfChoice('ATTACK THEM IN RETURN', 'retaliation', CTF_HINTS.attack, 'You’re one to talk.')
        ]
    }
};

const CTF_ENDINGS = {
    finishHumor: { text: CTF_FEEDBACK.humor },
    leave: { text: CTF_FEEDBACK.leave, effect: 'pause' },
    tryAgain: {
        text: CTF_FEEDBACK.tryAgain, effect: 'pause',
        choices: [ctfChoice('YES', 'nextDay'), ctfChoice('NO', 'courseMenu')]
    },
    apology: { text: CTF_FEEDBACK.apology, back: true },
    teamApology: { text: CTF_FEEDBACK.teamApology, back: true },
    blocked: {
        text: CTF_FEEDBACK.block + ' Blocking the player does not end the game however. Is there another action you would pair with this?',
        effect: 'block', back: true
    },
    blockedEscalation: {
        text: CTF_FEEDBACK.block.replace('If they’re making you upset or uncomfortable,', 'In the future, don’t feel like you need to wait until the situation gets extreme to block someone. If they’re making you upset or uncomfortable,') + ' Blocking the player does not end the game however. Is there another action you would pair with this?',
        effect: 'block', back: true
    },
    blockedNextDay: { text: CTF_FEEDBACK.block, effect: 'block' },
    reported: { text: CTF_FEEDBACK.report, effect: 'report', back: true },
    retaliation: { text: CTF_FEEDBACK.retaliation, back: true },
    leaveGrief: { text: CTF_FEEDBACK.leaveGrief, effect: 'pause', back: true },
    leaveEscalation: { text: CTF_FEEDBACK.leaveEscalation, effect: 'pause', back: true },
    finishDifferent: { text: CTF_FEEDBACK.different, effect: 'pause' }
};

window.CommonCourseGameText?.register('capture_the_flag', 'arena', {
    CTF_STORY,
    CTF_ENDINGS
});
