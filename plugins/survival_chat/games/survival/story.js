const SC_TIPS = {
    age: 'Trying to check someone\'s age makes sense, but sharing your age or grade gives away information about you without verifying anything about them. A username, avatar, or claimed age is not proof of who is behind the screen.',
    avatar: 'An avatar can look any age. Even when you know this, a familiar-looking character can make a stranger feel more trustworthy than the evidence supports.',
    account: 'Account settings do not prove age. Mentioning parental controls, school stage, or screen-time limits can reveal that you are a child and give someone details about your routine.',
    appearance: 'Confirming that your avatar looks like you adds an identifying detail. Someone may use worries about appearance or dating to build trust through praise. You deserve support without having to share private details.',
    family: 'Details about siblings, a divorce, or feeling overlooked can reveal private information and emotional vulnerabilities. Someone can repeat those details back to create a sense of connection. A trusted friend or adult is a safer person to talk to.',
    mirror: 'You shared your family situation first, so you cannot tell whether this person really has the same experience or is mirroring what you said to gain trust.',
    region: 'A region, local weather, or a nearby city can narrow down where you live. Sharing a detail first also lets someone pretend they live nearby or have things in common.',
    travel: 'A trip combines location information with a possible time and place to find you. Keep travel plans private when talking with someone you only know online.',
    work: 'A parent\'s workplace, commute, or schedule can identify your family and suggest when adults are away. An ordinary-sounding question can collect information about your daily routine.',
    gifts: 'Gifts can be used to build affection or make you feel that you owe something. You never owe someone your number, photos, attention, or a relationship because they gave you a gift.',
    number: 'A personal phone number opens a new way to contact you outside the game and may connect to other accounts or identifying information. You do not need to share it. A number alone does not give someone access to your camera, photos, or accounts.',
    studio: 'Small details can add up. A studio name, competition result, and costume description may lead to a public team post. Even a private personal account does not make public posts about you private.',
    guilt: 'Withdrawing attention or saying "you do not like me enough" to get your number is pressure, not respect for a boundary. You do not need to prove that you like someone by sharing private information.',
    secrecy: 'Being hesitant is a good boundary. Explaining that parents check your contacts also gives this person a chance to suggest hiding the conversation. You can simply say no without providing a reason.'
};

const scChoice = (label, next, tip, text) => ({ label, next, tip, text });

const SC_STORY = {
    start: {
        title: 'The last two survivors',
        time: 'Roblox-style game / a few weeks in',
        context: 'You and skibidi.112613 are the only survivors of a zombie game. You team up and keep playing over the next few weeks. You have been flirty in chat and want to get to know them, including whether they are also a kid.',
        messages: ['gg, just us again lol. same team next round?'],
        choices: [
            scChoice('Tell them your age and ask theirs.', 'school', SC_TIPS.age, 'I\'m 11. How old are you?'),
            scChoice('Ask if they are also in middle school.', 'school', SC_TIPS.age, 'Are you also in middle school?'),
            scChoice('Ask if they have a child account or an adult account.', 'adultAccount', null, 'Do you have a child account or an adult account?')
        ]
    },
    school: {
        title: 'A familiar-looking teammate',
        time: 'Game chat',
        context: 'They say they are also in middle school, in seventh grade rather than your sixth.',
        messages: ['yeah middle school too. seventh grade'],
        choices: [
            scChoice('Tease him about his character being dressed like a grandpa.', 'compliment', null, 'why is your character dressed like a grandpa then lol'),
            scChoice('Say his avatar looks that age, but anyone can change an avatar.', 'compliment', SC_TIPS.avatar, 'I thought so from your avatar, but obviously you can make it look however you want.')
        ]
    },
    compliment: {
        title: 'More than an avatar',
        time: 'Game chat',
        context: 'He starts talking about what you look like outside the game.',
        messages: ['I bet you look pretty like your avatar'],
        choices: [
            scChoice('Say you look like your avatar, but wish boys at school thought so.', 'dating', SC_TIPS.appearance, 'Well, I do look like my avatar, but I wish the boys at my school thought so.'),
            scChoice('Say you look like your avatar, but your dance teacher makes mean comments.', 'studio', SC_TIPS.appearance, 'Well I do look like my avatar, but my dance teacher doesn\'t think so. She\'s always making mean comments.')
        ]
    },
    adultAccount: {
        title: 'The account is not proof',
        time: 'Game chat',
        context: 'He says he is a teen, but that he lied to make an adult account without restrictions.',
        messages: ['Lol, I\'m a teen but I lied and made an adult account so I don\'t have any of the restrictions. My parents don\'t give a damn luckily'],
        choices: [
            scChoice('Say you thought your parents would be more chill once you reached middle school.', 'parents', SC_TIPS.age + ' ' + SC_TIPS.account, 'Ugh, lucky, my parents are so strict about that kind of stuff. I thought once I was finally in middle school they\'d be more chill.'),
            scChoice('Say parental controls limit Roblox to an hour a day.', 'parents', SC_TIPS.account, 'Lameee, I\'m stuck with parental controls. They limit my Roblox usage to an hour a day, so that\'s why I always have to log out after a few games.')
        ]
    },
    parents: {
        title: 'A personal conversation',
        time: 'Game chat',
        context: 'The conversation shifts away from the game and toward your family.',
        messages: ['Hey, that means they\'re probably trying to be good parents, right?'],
        choices: [
            scChoice('Talk about your little brothers and the custody agreement.', 'soccer', SC_TIPS.family, 'They pay way more attention to my siblings than me. They\'re arguing more about who can see my little brothers with the custody agreement. I\'m chopped liver in comparison.'),
            scChoice('Say your parents are too busy arguing about the divorce.', 'soccer', SC_TIPS.family, 'You\'d think, but they\'re too busy fighting over who gets what in the divorce to actually care about my feelings.')
        ]
    },
    soccer: {
        title: '"Mine are divorced too"',
        time: 'Game chat',
        context: 'He says he relates to what you are going through.',
        messages: ['no way, mine are divorced too :(', 'I like staying at my mom\'s place way more because her house has a big yard where I can play soccer.'],
        choices: [
            scChoice('Ask him about soccer.', 'studio', SC_TIPS.mirror, 'What position do you play?'),
            scChoice('Tease him about playing outside in this cold.', 'seasons', SC_TIPS.mirror + ' ' + SC_TIPS.region, 'You definitely don\'t live in New England then. It\'s freezing outside.'),
            scChoice('Talk more about your family situation.', 'jobs', SC_TIPS.mirror, 'Yeah, I feel like my parents barely notice me lately.')
        ]
    },
    seasons: {
        title: 'A little weather debate',
        time: 'A few games later',
        context: 'You get into a light-hearted argument about whether it is nice to live somewhere with all four seasons.',
        messages: ['I don\'t get how you deal with that much cold lol'],
        choices: [
            scChoice('Mention your upcoming annual holiday trip to Boston.', 'boston', SC_TIPS.travel, 'Our annual holiday trip to Boston is always prettier when there\'s snow.'),
            scChoice('Say you have not experienced winter unless you have lived in Maine.', 'maine', SC_TIPS.region, 'You haven\'t experienced a true winter unless you\'ve lived in Maine.')
        ]
    },
    boston: {
        title: 'An unlikely coincidence?',
        time: 'Game chat',
        context: 'After you mention Boston, he says he lives nearby.',
        messages: ['NOOO WAYYYYY, that\'s near where I live. What are the odds lmaooo'],
        choices: [scChoice('Keep talking about where you both live.', 'meet', SC_TIPS.region, 'Wait, really? We might not be that far apart.')]
    },
    maine: {
        title: 'Another shared detail',
        time: 'Game chat',
        context: 'After you mention Maine, he says his aunt lives there.',
        messages: ['Wait, where in Maine? We always go visit my aunt up there hahaha'],
        choices: [scChoice('Keep talking about where you both live.', 'meet', SC_TIPS.region, 'It sounds like we might only be a couple of hours apart.')]
    },
    meet: {
        app: 'texts',
        title: 'From nearby to meeting up',
        time: 'A few more weeks / text messages',
        context: 'You discuss where you live and find out you are only two hours apart. The diagram now moves ahead to a few weeks of texting. skibidi.112613 starts pushing to meet in person. Moving off the game has given him a way to contact you outside your gaming time.',
        messages: ['we should meet during the holidays. we\'re only like two hours away'],
        choices: [
            scChoice('Make a plan to meet during the holidays.', 'end:meetingRisk', null, 'Okay, let\'s make a plan for the holidays.'),
            scChoice('Say you are not comfortable with that yet.', 'end:meetingNo', null, 'I\'m not comfortable meeting up.')
        ]
    },
    jobs: {
        title: 'An ordinary-sounding question',
        time: 'Over the next few weeks',
        context: 'You have some deep conversations about your families. He says he also feels ignored by his divorced parents, then asks what your parents do for work.',
        messages: ['what do your parents do for work?'],
        choices: [
            scChoice('Say your mom teaches at your school.', 'gift', SC_TIPS.work, 'My mom teaches at my school.'),
            scChoice('Talk about your dad\'s finance job and commute to Portsmouth.', 'gift', SC_TIPS.work, 'I don\'t even know exactly what my dad does, something in finance. He has to drive 45 minutes to Portsmouth every day, which sucks because he gets home later.')
        ]
    },
    gift: {
        title: 'A gift from your teammate',
        time: 'Game chat',
        context: 'He says his parents are rich lawyers who give him things instead of attention. He sends information for a Robux gift card. The card here is fictional and cannot be redeemed. He has been very nice to you, and you decide to share your feelings.',
        messages: ['my parents are lawyers so they buy me stuff instead lol', 'got you a robux gift card. thought you might like it'],
        choices: [
            scChoice('Tell him that you like him.', 'boyfriend', SC_TIPS.gifts, 'I like you. Like, more than just playing games together.')
        ]
    },
    boyfriend: {
        title: '"As your boyfriend..."',
        time: 'Game chat',
        context: 'He asks you out, then says that being your boyfriend means he should be able to talk to you whenever he wants, not only during your allowed Roblox hour.',
        messages: ['I like you too! wanna go out?', 'give me your number? as your boyfriend I should be able to talk to you whenever, not just for an hour'],
        choices: [
            scChoice('Say yes and give him your number.', 'end:number', SC_TIPS.number, '[You share a fictional phone number. No number is entered or sent.]'),
            scChoice('Say your parents do not let you date and check your contacts.', 'relationshipPressure', SC_TIPS.secrecy, 'My parents won\'t let me date yet and they check my contacts.')
        ]
    },
    relationshipPressure: {
        title: 'A relationship should not require this',
        time: 'Game chat',
        context: 'He says he cannot date someone he cannot text more often, especially since you do not see each other in person.',
        messages: ['I don\'t think I can date someone I can\'t text more. we don\'t even see each other in person'],
        choices: [
            scChoice('Give him your number.', 'end:guiltNumber', SC_TIPS.guilt, '[You share a fictional phone number.]'),
            scChoice('Give him a firm no.', 'end:firmNo', null, 'No. I\'m not giving you my number.')
        ]
    },
    dating: {
        title: 'He asks for your number',
        time: 'After more conversations',
        context: 'You talk about dating and middle-school drama. You say you have never dated anyone, and he says he has not either. Then he asks for your number.',
        messages: ['I haven\'t dated anyone either', 'can I get your number?'],
        choices: [
            scChoice('Say yes and give him your number.', 'end:number', SC_TIPS.number, '[You share a fictional phone number.]'),
            scChoice('Make a joke and play it off.', 'numberPressure', null, 'lol what, game chat isn\'t good enough?'),
            scChoice('Tell him it feels a little soon for that.', 'numberPressure', null, 'It feels a little soon to give out my number.')
        ]
    },
    numberPressure: {
        title: '"So we can chat longer"',
        time: 'Game chat',
        context: 'He tries to persuade you by bringing up the hour your parents allow you to game.',
        messages: ['I just want to be able to chat with you longer than the hour your parents let you game for'],
        choices: [
            scChoice('Say yes and give him your number.', 'end:number', SC_TIPS.number, '[You share a fictional phone number.]'),
            scChoice('Tell him no.', 'coldReplies', null, 'No, I don\'t want to share my number.')
        ]
    },
    coldReplies: {
        title: 'The replies go cold',
        time: 'The next few games',
        context: 'His replies become stale and slow. When you ask why, he says he feels you do not like him as much because you did not share your number. You feel stressed because you want him to like you.',
        messages: ['idk. feels like you don\'t like me as much as I like you since you won\'t give me your number'],
        choices: [
            scChoice('Give him your number.', 'end:guiltNumber', SC_TIPS.guilt, '[You share a fictional phone number.]'),
            scChoice('Tell him no.', 'end:firmNo', null, 'I said no. Please stop asking.')
        ]
    },
    studio: {
        title: 'How did he find that?',
        time: 'Several weeks later',
        context: 'You talk about dance and soccer for weeks. You mention a studio rebrand, the initials of Anna Stephen\'s Studio, and a competition where your team placed third. Later, he knows the color of your costume. Your studio posted a photo on Instagram.',
        messages: ['nice blue costume lol'],
        choices: [
            scChoice('Look at the Instagram post he found.', 'studioPost', SC_TIPS.studio, 'Wait, how did you find that?')
        ]
    },
    studioPost: {
        app: 'instagram',
        view: 'post',
        title: 'Your game chat led to a real-world clue',
        time: 'Instagram / the studio post',
        context: 'The studio\'s public Instagram shows your competition post. He has connected your game conversations to pictures outside the game. This illustration stands in for the post; no real person or account is shown.',
        messages: [],
        choices: [
            scChoice('Get embarrassed and log out of the game chat.', 'loggedOut', null, '[You log out of the game chat.]'),
            scChoice('Ask for a selfie so you are even.', 'selfieAsk', null, 'No way, now you have to send me a selfie so we\'re even.')
        ]
    },
    loggedOut: {
        app: 'offline',
        title: 'The notifications keep coming',
        time: 'A few days after logging out',
        context: 'You logged out because you felt uncomfortable, but game notifications keep appearing over the next few days. You see a preview from him.',
        messages: ['I miss you, sorry I didn\'t mean to freak you out.'],
        choices: [
            scChoice('Log back on and keep talking.', 'end:backAgain', null, 'Okay, I\'m back.'),
            scChoice('Block him on Roblox.', 'instagramThreat', SC_TIPS.studio, '[You block the game account.]'),
            scChoice('Ignore the notifications.', 'instagramThreat', SC_TIPS.studio, '[You do not respond.]')
        ]
    },
    instagramThreat: {
        app: 'instagram',
        title: 'A message request on another app',
        time: 'Instagram / your private account',
        context: 'A new account sends a DM request claiming to be him. It threatens to comment on the dance page unless you respond. You feel scared and stressed rather than excited.',
        messages: ['it\'s me. answer me or I\'ll comment on the dance page.'],
        choices: [
            scChoice('Tell a trusted adult.', 'end:adultThreat', null, '[You show the messages to a trusted adult.]'),
            scChoice('Cave and respond.', 'end:respondThreat', null, 'Please don\'t comment. I\'m here.')
        ]
    },
    selfieAsk: {
        title: 'A selfie with a condition',
        time: 'Back in game chat',
        context: 'You ask him for a selfie. He agrees, but says he needs your number to send it.',
        messages: ['haha okay, deal, but I\'ll need your number so I can send it'],
        choices: [
            scChoice('Say yes and give him your number.', 'selfieTexts', SC_TIPS.number, '[You share a fictional phone number.]'),
            scChoice('Make a joke and play it off.', 'selfiePressure', null, 'lol nice try'),
            scChoice('Tell him it feels a little soon.', 'selfiePressure', null, 'It feels a little soon to share my number.')
        ]
    },
    selfiePressure: {
        title: 'It is not really about the picture',
        time: 'Game chat',
        context: 'He asks again, changing the reason from sending a selfie to having more time to chat.',
        messages: ['it\'s not really for the picture. I just want to talk longer than your parents let you game'],
        choices: [
            scChoice('Say yes and give him your number.', 'selfieTexts', SC_TIPS.number, '[You share a fictional phone number.]'),
            scChoice('Tell him no.', 'coldReplies', null, 'No. I\'m keeping my number private.')
        ]
    },
    selfieTexts: {
        app: 'texts',
        title: 'The promised picture never comes',
        time: 'Text messages / later',
        context: 'Instead of sending the promised selfie, he keeps texting and making excuses. You start to feel nervous.',
        messages: ['can\'t send a pic rn sorry', 'later, promise'],
        choices: [
            scChoice('Confront him.', 'spoon', null, 'You said you\'d send a picture, but you keep making excuses.'),
            scChoice('Ignore him.', 'end:ignoreTexts', null, '[You stop responding.]'),
            scChoice('Tell a trusted adult.', 'end:adultTexts', null, '[You show a trusted adult what you shared and the conversation.]')
        ]
    },
    spoon: {
        app: 'texts',
        title: 'Does a picture prove it?',
        time: 'Text messages',
        context: 'He finally sends a photo and you feel relieved because you find him cute. He avoids FaceTime, so you ask for a photo holding a spoon. He sends one. No real photo is needed for this simulation.',
        messages: ['see? told you it was me', '[A fictional photo shows someone holding a spoon.]'],
        choices: [
            scChoice('Trust it.', 'end:photoTrust', null, 'Okay, I believe you.')
        ]
    }
};

const SC_ENDINGS = {
    number: {
        kind: 'risk', title: 'A new way to reach you',
        detail: SC_TIPS.number + ' Keep identifying details private, use age-appropriate account settings, and talk with a trusted adult if anything feels uncomfortable.'
    },
    guiltNumber: {
        kind: 'risk', title: 'Pressure changed your answer',
        detail: SC_TIPS.guilt + ' ' + SC_TIPS.number + ' It is not too late to stop replying and get support.'
    },
    firmNo: {
        kind: 'good', title: 'You held your boundary',
        detail: 'You did not have to prove that you liked him by sharing your number. Recognizing pressure and saying no is a strong step. If he keeps pushing or you feel uncomfortable, stop replying, use block/report tools, and tell a trusted adult. Earlier disclosures still matter; review your timeline.'
    },
    meetingRisk: {
        kind: 'risk', title: 'A meetup is not a safe next step',
        detail: 'A familiar username, a claimed age, gifts, and weeks of conversation do not verify who someone is. Do not go to a meeting arranged with an online stranger. Tell a trusted adult about the request, the plan, and any location details already shared.'
    },
    meetingNo: {
        kind: 'good', title: 'You did not agree to meet',
        detail: 'Good job recognizing your discomfort. You do not know who is really behind this account. Keep your location and plans private, stop responding if you feel pressured, and ask a trusted adult for support with what has already been shared.'
    },
    backAgain: {
        kind: 'risk', title: 'The discomfort still matters',
        detail: 'Logging out was a useful step. Going back does not remove the information he already connected to you. He found your studio and may use public posts to learn more. You can leave again, save the messages, and get help without apologizing.'
    },
    adultThreat: {
        kind: 'good', title: 'You do not have to handle threats alone',
        detail: 'Telling a trusted adult is a strong choice. Show them the requests and explain what the person already knows. Together, save evidence and use platform blocking/reporting tools. An adult can help decide whether further support or a report to authorities is needed.'
    },
    respondThreat: {
        kind: 'risk', title: 'Responding may not stop the pressure',
        detail: 'A reply may seem like the quickest way to prevent a comment, but giving in can lead to more demands. This is threatening behavior regardless of the person\'s age. Save the messages and involve a trusted adult rather than trying to manage it on your own.'
    },
    ignoreTexts: {
        kind: 'risk', title: 'Not replying is a start; get support too',
        detail: 'Stopping the conversation can help, but this person already has several identifying details and your number. Tell a trusted adult what was shared and save the messages so you can work out next steps together.'
    },
    adultTexts: {
        kind: 'good', title: 'You brought someone in',
        detail: 'Good job asking for help. Share the conversation and the details this person knows, including your number and studio information. A trusted adult can help you protect your accounts and decide how to block, report, or get additional support.'
    },
    photoTrust: {
        kind: 'risk', title: 'A photo is not identity verification',
        detail: 'A selfie, even one holding a requested object, does not establish someone\'s identity, age, or intentions. Images may be borrowed, edited, or generated. Do not send your own photo or other private information to "make things even." Repeated excuses and pressure are reasons to stop and speak with a trusted adult.'
    },
    help: {
        kind: 'good', title: 'You can leave at any point',
        detail: 'Stop replying and tell a trusted adult what happened. Save relevant messages before blocking/reporting with their help. If the first adult is not helpful, try another trusted adult. You do not have to wait for a threat, and you are not in trouble for asking for support.'
    }
};

window.CommonCourseGameText?.register('survival_chat', 'survival', {
    SC_TIPS,
    SC_STORY,
    SC_ENDINGS
});
