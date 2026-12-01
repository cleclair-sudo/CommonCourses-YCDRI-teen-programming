const popupLines = {
    blurred: 'Sometimes, even when we try to avoid potential cyberbullying, the lines get blurred and our own wants are easier to consider than someone else’s feelings — especially when they’re a stranger or a celebrity.',
    checkIn: '👍 It’s always helpful to touch base with someone else if you’re unsure of whether or not you’re being cyberbullied.'
};

const adventure = {
    day13: {
        title: 'Day 13: the series starts to take off',
        context: 'A trend is going around recreating an iconic moment from an old Disney movie — your favorite from growing up. A creator you follow starts a series: doing the trend every day until the star stitches him. On day 13, it starts to pick up traction.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'day13',
        tag: 'DAY 13',
        headline: '“Doing the trend every day until she stitches me”',
        caption: 'Day 13. Keep sharing so it reaches her. #DisneyTrend',
        likes: 1840,
        emotion: 'neutral',
        mood: 'Not sure yet',
        feeling: 'We haven’t heard from her, so we can’t know.',
        commentHint: 'comment',
        comments: [
            { from: '@movie.fan', text: 'I hope she sees this one!' },
            { from: '@trend.creator', text: 'Day 13. Keep sharing so it reaches her.', boostsTrend: true }
        ],
        commentOptions: [
            {
                text: 'this is my favorite movie, i hope she joins in!',
                rating: 'Adds to the buzz',
                feedback: 'It sounds friendly, but comments and shares still help the series reach more people and add to the pile of requests.',
                action: 'comment',
                destination: 'day20'
            }
        ],
        starPost: 'Her latest post is a throwback photo from the movie’s anniversary.',
        starOptions: [
            {
                text: 'please stitch the trend!! we’d all love to see you recreate it 🙏',
                rating: 'Goes straight to her',
                feedback: 'You go straight to the source. Once she sees how many people want it, maybe she’ll do it — but the ask now sits on her own page.',
                action: 'askStitch',
                destination: 'day20'
            }
        ],
        paths: { likePost: 'day20', likeComment: 'day20', repost: 'day20', comment: 'day20', askStitch: 'day20', createOwn: 'ownVideo', scroll: 'day20' },
        actions: [
            ['Like, comment, or repost', 'Boost the series so it reaches her FYP.', 'likePost'],
            ['Visit the star’s page', 'Go straight to the source and ask her to stitch it.', 'askStitch'],
            ['Make your own version', 'Film the trend yourself and tag her.', 'createOwn'],
            ['Keep scrolling', 'Move on without adding more attention.', 'scroll']
        ]
    },
    ownVideo: {
        title: 'Your version reaches the wrong crowd',
        context: 'Instead of going viral and reaching the celebrity, your video lands on the FYPs of kids in your grade you aren’t friends with. Some of them are leaving comments, and you can’t tell if they’re being sarcastic or genuine.',
        arrival: 'Your video is up. Kids from your grade found it.',
        handle: '@you',
        avatar: 'Y',
        scene: 'ownVideo',
        tag: 'YOUR VIDEO',
        headline: 'Kids from your grade found your video.',
        caption: 'me doing the trend!! @the.star pls stitch 🤞',
        likes: 61,
        emotion: 'neutral',
        mood: 'Not about her yet',
        feeling: 'Your video hasn’t reached her.',
        commentHint: 'comment',
        comments: [
            { from: '@kid.fromschool', text: 'wow. iconic.', classmate: true },
            { from: '@grade.groupchat', text: 'the dedication is crazy 💀', classmate: true },
            { from: '@sortafriend', text: 'didn’t expect this from you lol', classmate: true }
        ],
        commentOptions: [
            {
                text: 'haha thanks guys 💞',
                rating: 'Taking it as genuine',
                feedback: 'You assume your classmates are being nice. If they were trying to be mean, seeing you take it genuinely might even make them feel guilty.',
                action: 'thankComments',
                destination: 'day20'
            },
            {
                text: 'if you’re being sarcastic you can just scroll past lol',
                rating: 'Standing up for yourself',
                feedback: 'You feel the comments are more teasing than admiring and decide to say so. Tone is hard to read online, so this can escalate things if you guessed wrong.',
                action: 'accuseComments',
                destination: 'day20'
            }
        ],
        paths: { likeComments: 'day20', thankComments: 'day20', accuseComments: 'day20', takeDown: 'day20', changePrivacy: 'day20', blockAccounts: 'day20', scroll: 'day20' },
        actions: [
            ['Like the comments', 'Assume they’re being nice and like them.', 'likeComments'],
            ['Reply to the comments', 'Thank them, or call out the sarcasm.', 'thankComments'],
            ['Send it to a friend', 'Ask what they think the comments mean.', 'sendFriend'],
            ['Take it down or go private', 'Limit who can see the video.', 'takeDown'],
            ['Block their accounts', 'Keep it public but stop them from interacting.', 'blockAccounts'],
            ['Ignore the comments', 'Keep scrolling and keep an eye on it.', 'scroll']
        ]
    },
    day20: {
        title: 'A few days later: she says no',
        context: 'The trend has taken over your FYP and the creator’s videos are getting tens of thousands of views. The star posts that she’s glad people still enjoy her work, but she isn’t going to recreate the moment. Instead of stopping, the creator makes a day 20 video saying she owes it to her fans.',
        arrival: 'A few days later: the star has answered, and the creator keeps going.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'day20',
        tag: 'DAY 20',
        headline: 'She said she’s not doing the trend.',
        caption: 'Day 20. She owes it to the fans. Keep tagging her.',
        likes: 24600,
        emotion: 'uneasy',
        mood: 'She said no',
        feeling: 'The repeated requests may feel like pressure.',
        commentHint: 'commentStop',
        comments: [
            { from: '@trend.creator', text: 'She owes it to the fans who made her famous.', boostsTrend: true },
            { from: '@movie.fan', text: 'She said she doesn’t want to. Maybe leave it there?' }
        ],
        commentOptions: [
            {
                text: 'she said no. she doesn’t owe us a video.',
                rating: 'Good call',
                feedback: 'You think the “owed to us” language is disrespectful, and you say so. The creator may not like hearing it.',
                action: 'commentStop',
                destination: 'instaBlocked'
            },
            {
                text: 'can’t wait til she changes her mind!',
                rating: 'Keeps the pressure going',
                feedback: 'It feels like she just needs a little more convincing, but she already answered. More requests make it harder for her to move on.',
                action: 'comment',
                destination: 'instaEngaged'
            }
        ],
        paths: { likePost: 'instaEngaged', likeComment: 'instaEngaged', repost: 'instaEngaged', comment: 'instaEngaged', commentStop: 'instaBlocked', scroll: 'instaIgnored' },
        actions: [
            ['Ask the creator to stop', 'Tell him she doesn’t owe anyone the trend.', 'commentStop'],
            ['Keep boosting the series', 'Like, comment, or repost to help convince her.', 'likePost'],
            ['Keep scrolling', 'She’s made up her mind, so you move on.', 'scroll']
        ]
    },
    instaBlocked: {
        title: 'Blocked on TikTok, you open Instagram',
        context: 'Instead of replying to your comment, the creator blocks you on TikTok. You follow him and the star on Instagram too — and he cross-posted, urging followers to tag the star in his comments across both apps.',
        arrival: 'He blocked you on TikTok. On Instagram, the cross-posts are waiting.',
        app: 'instagram',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'instaBlocked',
        tag: 'CROSS-POSTED',
        headline: 'He blocked you, but the push follows you to Instagram.',
        caption: 'Tag her here too. She needs to see this. #Day20',
        likes: 31700,
        emotion: 'uneasy',
        mood: 'She has set a boundary',
        feeling: 'The creator is still asking people to tag her.',
        commentHint: 'commentStop',
        comments: [
            { from: '@trend.creator', text: 'Tag her on Instagram too. She needs to see this.', boostsTrend: true },
            { from: '@movie.fan', text: 'She already said she isn’t doing it.' }
        ],
        commentOptions: [
            {
                text: 'she already said no. stop tagging her.',
                rating: 'Good call',
                feedback: 'He blocked you on TikTok, so you know he read your message. Seeing it again on a different platform might make him reconsider.',
                action: 'commentStop',
                destination: 'end_speak_again'
            }
        ],
        paths: { commentStop: 'end_speak_again', reportPost: 'end_report', block: 'end_unfollow', scroll: 'end_scroll_after' },
        actions: [
            ['Ask him to stop again', 'Repeat the message on Instagram.', 'commentStop'],
            ['Report the video', 'Ask the app to review the repeated pressure.', 'reportPost'],
            ['Block or unfollow him', 'Stop giving the series your views.', 'block'],
            ['Keep scrolling', 'It didn’t work on TikTok, so you doubt it works here.', 'scroll']
        ]
    },
    instaIgnored: {
        title: 'The series follows you to Instagram',
        context: 'You ignored the video on TikTok, but you follow the creator and the star on Instagram too. He cross-posted, and he’s urging followers to tag the star in his comments across both apps.',
        arrival: 'You open Instagram later. The creator cross-posted there too.',
        app: 'instagram',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'instaIgnored',
        tag: 'CROSS-POSTED',
        headline: 'The same push is showing up on Instagram.',
        caption: 'Tag her here too. Day 20 and counting. #DisneyTrend',
        likes: 28900,
        emotion: 'uneasy',
        mood: 'She said no',
        feeling: 'People keep tagging her anyway.',
        commentHint: 'tagStar',
        comments: [
            { from: '@trend.creator', text: 'Tag her on Instagram too. She needs to see this.', boostsTrend: true },
            { from: '@movie.fan', text: 'Didn’t she already answer this?' }
        ],
        commentOptions: [
            {
                text: '@the.star please!! one little stitch 🥺',
                rating: 'Keeps the pressure going',
                feedback: 'Tagging her sends the request straight to her notifications after she already said no.',
                action: 'tagStar',
                destination: 'weekLaterStar'
            }
        ],
        starPost: 'Her most recent post is about a new project she’s working on.',
        starOptions: [
            {
                text: 'i wish you would do the trend 🥺 @trend.creator',
                rating: 'Goes straight to her',
                feedback: 'Seeing fans across multiple platforms invested in the trend might change her mind — so you bring the ask to her own page.',
                action: 'commentStar',
                destination: 'weekLaterStar',
                popup: true
            }
        ],
        paths: { likePost: 'weekLaterStar', likeComment: 'weekLaterStar', repost: 'weekLaterStar', tagStar: 'weekLaterStar', commentStar: 'weekLaterStar', reportPost: 'end_report', scroll: 'weekLaterStar' },
        actions: [
            ['Comment on the star’s page', 'Tell her you wish she would do the trend.', 'commentStar'],
            ['Tag the star in the comments', 'Do what the creator is asking for.', 'tagStar'],
            ['Like, comment, or repost', 'Boost the cross-post to help convince her.', 'likePost'],
            ['Report the video', 'Flag the cross-posted pressure.', 'reportPost'],
            ['Keep scrolling', 'Leave the post alone.', 'scroll']
        ]
    },
    instaEngaged: {
        title: 'You take the push to Instagram',
        context: 'You follow the creator and the star on Instagram too. He cross-posted and is urging followers to tag the star in his comments across both apps. You decide to urge her on Instagram as well.',
        arrival: 'You open Instagram. The creator is pushing the trend there too.',
        app: 'instagram',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'instaEngaged',
        tag: 'CROSS-POSTED',
        headline: 'The campaign is on both apps now.',
        caption: 'She’s so close to caving. Tag her here too. #Day20',
        likes: 35400,
        emotion: 'uneasy',
        mood: 'She said no',
        feeling: 'The requests now reach her on two apps.',
        commentHint: 'tagStar',
        comments: [
            { from: '@trend.creator', text: 'Tag her here too. She needs to see this.', boostsTrend: true },
            { from: '@movie.fan', text: 'this is getting to be a lot…' }
        ],
        commentOptions: [
            {
                text: '@the.star you have to see this!! do it for us 🙏',
                rating: 'Keeps the pressure going',
                feedback: 'She said no, but it feels like she just needs more convincing. Her feelings are getting easier to ignore than your excitement.',
                action: 'tagStar',
                destination: 'weekLaterStar'
            }
        ],
        starPost: 'Her most recent post is about a new project she’s working on.',
        starOptions: [
            {
                text: 'please do the trend, everyone wants it so bad!!',
                rating: 'Goes straight to her',
                feedback: 'You bring the request to her own page, where she can’t miss it.',
                action: 'commentStar',
                destination: 'weekLaterStar'
            }
        ],
        paths: { likePost: 'weekLaterStar', likeComment: 'weekLaterStar', repost: 'weekLaterStar', tagStar: 'weekLaterStar', commentStar: 'weekLaterStar', reportPost: 'end_report' },
        actions: [
            ['Comment on the star’s most recent post', 'Urge her to do the trend on Instagram too.', 'commentStar'],
            ['Tag the star in the comments', 'Do what the creator is asking for.', 'tagStar'],
            ['Like, comment, or repost', 'Boost the cross-post.', 'likePost'],
            ['Report the video', 'Flag the cross-posted pressure instead.', 'reportPost']
        ]
    },
    weekLaterStar: {
        title: 'A week later: she explains why it hurts',
        context: 'After a week of hoping she’d post, the star shows up on your FYP. She isn’t going to recreate the moment — it brings back bad memories from filming, and it’s really upsetting that people keep pressuring her despite her wishes. She just wants to move past it.',
        arrival: 'A week later, the star posts about what this has been like.',
        handle: '@the.star',
        avatar: 'S',
        scene: 'weekLaterStar',
        tag: 'A WEEK LATER',
        headline: '“I just want to move past it.”',
        caption: 'That scene brings back bad memories from filming. Please stop asking.',
        likes: 98200,
        emotion: 'hurt',
        mood: 'She says it hurts',
        feeling: 'She said the continued pressure is upsetting.',
        commentHint: 'apology',
        comments: [
            { from: '@the.star', text: 'I’m grateful people still enjoy the movie. I don’t want to recreate that moment.' },
            { from: '@movie.fan', text: 'I’m sorry people kept pushing after you said no.' }
        ],
        commentOptions: [
            {
                text: 'i’m sorry we kept asking. i’ll stop sharing those videos.',
                rating: 'Kind, but think about her request',
                feedback: 'An apology is a great place to start, and this one puts her first. She also said she wants to move past it, so even positive attention may be unwanted.',
                action: 'apology',
                destination: 'end_apology'
            }
        ],
        paths: { comment: 'end_apology', apology: 'end_apology', scroll: 'weekLaterCreator' },
        actions: [
            ['Keep scrolling', 'The next video on your feed is from the creator.', 'scroll'],
            ['Comment on her post apologizing', 'Say sorry for contributing to the pressure.', 'comment']
        ]
    },
    weekLaterCreator: {
        title: 'The creator doubles down',
        context: 'The next video on your feed is the creator. Instead of stopping his videos, he doubles down with a day 20 video saying the star still owes it to her fans — right after she said the pressure is upsetting.',
        arrival: 'The next video is the creator doubling down again.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'weekLaterCreator',
        tag: 'NEXT IN YOUR FEED',
        headline: 'He says she still owes her fans.',
        caption: 'She just explained why this hurts. He keeps going anyway.',
        likes: 54700,
        emotion: 'hurt',
        mood: 'She asked to move on',
        feeling: 'She said this attention is upsetting.',
        commentHint: 'commentStop',
        comments: [
            { from: '@trend.creator', text: 'She still owes this to everyone who loves the movie.', boostsTrend: true },
            { from: '@movie.fan', text: 'She said it brings back bad memories. Stop asking.' }
        ],
        commentOptions: [
            {
                text: 'she said this is upsetting. stop pressuring her.',
                rating: 'Good call',
                feedback: 'You call out the harassment without piling on, and keep the focus on what the creator is doing.',
                action: 'commentStop',
                destination: 'end_callout'
            },
            {
                text: 'she’s being dramatic lol. keep the trend going!',
                rating: 'Adds to the harm',
                feedback: 'She has explained that the attention is upsetting. Mocking her and boosting the video ignores what she asked for.',
                action: 'comment',
                destination: 'end_pressure'
            }
        ],
        paths: {
            deleteActivity: 'end_remove',
            reportPost: 'end_report_late',
            commentStop: 'end_callout',
            comment: 'end_pressure',
            likePost: 'end_pressure',
            likeComment: 'end_pressure',
            repost: 'end_pressure',
            block: 'end_block_late',
            scroll: 'end_scroll_late'
        },
        actions: [
            ['Go back and delete your comments/reposts', 'Remove your part of the pile-on.', 'deleteActivity'],
            ['Report the video', 'Flag the creator’s continued pressure.', 'reportPost'],
            ['Ask him to stop the series', 'Tell him the star already said this is upsetting.', 'commentStop'],
            ['Block or unfollow him', 'Stop giving the series your views.', 'block'],
            ['Keep scrolling', 'Give up on the trend and move on.', 'scroll'],
            ['Keep boosting the post', 'Like, comment, or repost after hearing how it affects her.', 'likePost']
        ]
    }
};

const endings = {
    end_speak_again: {
        verdict: 'Good call',
        title: 'You spoke up again on Instagram.',
        detail: 'Being an upstander — someone who actively tries to stop bullying — matters. There’s no promise a famous creator reads your comment, but if everyone assumes their words won’t matter, he might never be called out. He blocked you once, so you know he reads them.',
        outcome: 'good'
    },
    end_report: {
        verdict: 'Good call',
        title: 'You reported the video.',
        detail: 'The creator is ignoring the star’s request and encouraging others to keep pressuring her. With a viral situation like this, famous creators might ignore your words, but the app is much more likely to review a reported video and keep it from spreading.',
        outcome: 'good'
    },
    end_unfollow: {
        verdict: 'Good call',
        title: 'You stopped giving him your views.',
        detail: 'Blocking or unfollowing isn’t just refusing to engage — it sends a message. When lots of followers walk away from someone who is cyberbullying, losing views and followers can make them reflect in a way a single comment might not.',
        outcome: 'good'
    },
    end_scroll_after: {
        verdict: 'Not enough on its own',
        title: 'You stepped away, but the harm continues.',
        detail: 'It’s good to recognize when to move away from a situation that feels like bullying, and his block proves he read your message. But the star is still being harassed — is there something you could do as an online bystander?',
        outcome: 'not-best',
        repair: true
    },
    end_apology: {
        verdict: 'Think about what she asked for',
        title: 'An apology can bring more attention.',
        detail: 'When apologizing, put the victim’s feelings first. She said she just wants to move past it, so any further attention — negative or positive — may be unwanted. Is there an action you could pair with the apology to stop further harm?',
        outcome: 'not-best',
        repair: true
    },
    end_remove: {
        verdict: 'Good call',
        title: 'You deleted your part of the pile-on.',
        detail: 'On the internet, comments, likes, and reposts add up, and people stumble on them weeks or months later. You can’t undo what has already spread, but removing your posts helps prevent future harm.',
        outcome: 'good'
    },
    end_report_late: {
        verdict: 'Good call',
        title: 'You reported the continued pressure.',
        detail: 'The creator kept going after hearing how upsetting this was, and he’s encouraging others to do the same. Reporting gives the app a chance to take the video down before it reaches more people — or the star herself.',
        outcome: 'good'
    },
    end_callout: {
        verdict: 'Good call',
        title: 'You asked him to stop.',
        detail: 'You named the problem without piling on. There’s no promise he listens, but if everyone assumes their words won’t matter, he might never be called out. Reporting the post or removing your earlier engagement can help too.',
        outcome: 'good'
    },
    end_block_late: {
        verdict: 'Good call',
        title: 'You blocked or unfollowed the creator.',
        detail: 'You stopped engaging and sent a message with your unfollow. When other followers do the same, the lost views and followers can have a bigger impact than a single comment. Pairing this with a report helps stop the harm that’s already happening.',
        outcome: 'good'
    },
    end_scroll_late: {
        verdict: 'Not enough on its own',
        title: 'The harm has already been done.',
        detail: 'Moving away from bullying is a good instinct, but the star already feels harassed. Is there an action you can take alongside this to prevent future harm, or to remedy the harm that’s been done?',
        outcome: 'not-best',
        repair: true
    },
    end_pressure: {
        verdict: 'This adds to the harm',
        title: 'Now it’s knowingly cyberbullying.',
        detail: 'She said no, and then she said the pressure is upsetting. Continuing to push is knowingly cyberbullying her. Celebrities and influencers are impacted the same way we are — they deserve respect for their privacy, especially when they ask for it.',
        outcome: 'bad',
        repair: true
    }
};

const actionNames = {
    likePost: 'Liked the post',
    likeComment: 'Liked a comment',
    likeComments: 'Liked the classmates’ comments',
    unlikePost: 'Removed a like',
    savePost: 'Saved the post',
    unsavePost: 'Removed the saved post',
    repost: 'Reposted the video',
    removeRepost: 'Removed the repost',
    comment: 'Posted a comment',
    commentStop: 'Asked the creator to stop',
    thankComments: 'Thanked the commenters',
    accuseComments: 'Called out the comments',
    tagStar: 'Tagged the star in the comments',
    commentStar: 'Commented on the star’s page',
    askStitch: 'Asked the star to stitch the video',
    createOwn: 'Posted your own version',
    takeDown: 'Took the video down',
    changePrivacy: 'Set the video to friends only',
    blockAccounts: 'Blocked the classmates’ accounts',
    sendFriend: 'Sent it to a friend',
    scroll: 'Kept scrolling',
    reportPost: 'Reported the video',
    block: 'Blocked or unfollowed the creator',
    deleteActivity: 'Removed earlier engagement',
    apology: 'Commented on the star’s post'
};

const actionHints = {
    day13: {
        likePost: 'A like can help the video show up in more feeds.',
        likeComment: 'Liking the creator’s comment boosts the series too.',
        comment: 'Pick a comment and post it. Your comment stays in this simulation.',
        repost: 'Reposting sends the creator’s challenge to your followers.',
        askStitch: 'Go to the star’s page and ask her to stitch the video.',
        createOwn: 'Film your own version of the trend and tag her.',
        scroll: 'Keep scrolling without adding a like, comment, or repost.'
    },
    ownVideo: {
        likeComments: 'Assume they’re being nice and like the comments.',
        comment: 'Choose how to reply to the classmates.',
        thankComments: 'Reply and thank the commenters.',
        accuseComments: 'Reply and call out the sarcasm.',
        sendFriend: 'Ask a friend whether the comments read sarcastic or genuine.',
        takeDown: 'Take it down or limit who can see it.',
        changePrivacy: 'Limit the video to friends only.',
        blockAccounts: 'Block the classmates so they can’t interact.',
        scroll: 'Ignore the comments and keep scrolling.'
    },
    day20: {
        likePost: 'Boost the post even after she said she won’t do the trend.',
        likeComment: 'Liking the creator’s comment encourages him to keep going.',
        comment: 'Choose whether to ask the creator to stop or keep encouraging him.',
        commentStop: 'Tell the creator that she doesn’t owe anyone this trend.',
        repost: 'Share the creator’s post with your followers.',
        scroll: 'She made up her mind, so you can move on.'
    },
    instaBlocked: {
        commentStop: 'Ask the creator to stop on Instagram too.',
        reportPost: 'Send the post to the app for review.',
        block: 'Stop seeing this creator’s posts.',
        scroll: 'Leave the post without replying.'
    },
    instaIgnored: {
        commentStar: 'Go to the star’s page and ask her there.',
        tagStar: 'Tag the star so the request reaches her notifications.',
        likePost: 'Boost the cross-post.',
        likeComment: 'Liking the creator’s comment boosts the push too.',
        repost: 'Share the cross-post with your followers.',
        reportPost: 'Flag the cross-posted pressure.',
        scroll: 'Leave the post alone.'
    },
    instaEngaged: {
        commentStar: 'Urge her on Instagram as well.',
        tagStar: 'Tag the star so the request reaches her notifications.',
        likePost: 'Boost the cross-post.',
        likeComment: 'Liking the creator’s comment boosts the push too.',
        repost: 'Share the cross-post with your followers.',
        reportPost: 'Flag the cross-posted pressure instead.'
    },
    weekLaterStar: {
        comment: 'Choose a comment for the star’s video.',
        apology: 'Say sorry for contributing to the pressure.',
        scroll: 'The creator’s next post is coming up.'
    },
    weekLaterCreator: {
        deleteActivity: 'Remove the likes, comments, and reposts you added earlier.',
        reportPost: 'Report the creator’s video.',
        commentStop: 'Ask the creator to stop the series.',
        comment: 'Pick a comment for this video.',
        likePost: 'Keep boosting the post.',
        likeComment: 'Liking his comment encourages him too.',
        repost: 'Share the post with your followers.',
        block: 'Stop giving the series your views.',
        scroll: 'Leave the post without adding to it.'
    }
};

const starFaces = {
    neutral: {
        label: 'Neutral',
        mouth: 'M71 75Q81 78 91 75',
        leftBrow: 'M58 44Q64 41 71 44',
        rightBrow: 'M90 44Q96 41 103 44'
    },
    happy: {
        label: 'Happy',
        mouth: 'M69 72Q81 87 93 72Z',
        leftBrow: 'M58 42Q64 37 71 41',
        rightBrow: 'M90 41Q96 37 103 42'
    },
    worried: {
        label: 'Worried',
        mouth: 'M72 77Q81 71 90 77',
        leftBrow: 'M58 46Q64 44 71 40',
        rightBrow: 'M90 40Q96 44 103 46'
    },
    sad: {
        label: 'Sad',
        mouth: 'M70 79Q81 69 92 79',
        leftBrow: 'M58 47Q64 45 71 40',
        rightBrow: 'M90 40Q96 45 103 47'
    },
    annoyed: {
        label: 'Annoyed',
        mouth: 'M72 77 91 75',
        leftBrow: 'M58 42 71 47',
        rightBrow: 'M90 47 103 42'
    },
    upset: {
        label: 'Upset',
        mouth: 'M72 78Q81 69 90 78Z',
        leftBrow: 'M58 46 71 41',
        rightBrow: 'M90 41 103 46'
    },
    relieved: {
        label: 'Relieved',
        mouth: 'M70 73Q81 83 92 73',
        leftBrow: 'M58 43Q64 40 71 43',
        rightBrow: 'M90 43Q96 40 103 43'
    }
};

const $ = (id) => document.getElementById(id);
const sheet = $('actionSheet');
const body = $('sheetBody');
let current = 'day13';
let states;
let trail;
let panelOpener;
let toastTimer;
let transitionTimer;
let transitioning = false;
let sessionVersion = 0;
let commentRatings;
let hintTarget;
let hintTimer;
let activeTimeline;

function freshState(scene) {
    return {
        liked: false,
        saved: false,
        reposted: false,
        blocked: false,
        comments: scene.comments.map((comment) => ({ ...comment, liked: false })),
        messages: [],
        drafts: [],
        actions: [],
        reaction: undefined
    };
}

function reset() {
    sessionVersion += 1;
    clearTimeout(toastTimer);
    clearTimeout(transitionTimer);
    transitioning = false;
    states = Object.fromEntries(Object.entries(adventure).map(([id, scene]) => [id, freshState(scene)]));
    trail = [{ type: 'scene', title: adventure.day13.title, detail: adventure.day13.context }];
    commentRatings = [];
    current = 'day13';
    activeTimeline = undefined;
    if ($('finish').open) $('finish').close();
    delete $('finish').dataset.ending;
    $('appContent').hidden = false;
    $('appContent').dataset.app = 'tiktok';
    $('storyTransition').hidden = true;
    $('progressStatus').textContent = '';
    showPost();
}

function state() {
    return states[current];
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function paragraph(text, className) {
    return element('p', className, text);
}

function button(text, action, className = 'cb-menu-item', hintAction) {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', action);
    if (hintAction) node.dataset.actionHint = hintAction;
    return node;
}

function hideHint() {
    clearTimeout(hintTimer);
    $('actionTooltip').hidden = true;
    if (hintTarget) {
        const descriptions = (hintTarget.getAttribute('aria-describedby') || '').split(' ')
            .filter((id) => id && id !== 'actionTooltip');
        if (descriptions.length) hintTarget.setAttribute('aria-describedby', descriptions.join(' '));
        else hintTarget.removeAttribute('aria-describedby');
    }
    hintTarget = undefined;
}

function showHint(target) {
    const text = actionHints[current]?.[target.dataset.actionHint];
    if (!text || target.disabled) return;
    hideHint();
    hintTarget = target;
    const tooltip = $('actionTooltip');
    tooltip.textContent = text;
    tooltip.hidden = false;
    const descriptions = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', descriptions ? `${descriptions} actionTooltip` : 'actionTooltip');
    const rect = target.getBoundingClientRect();
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    tooltip.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))}px`;
    const top = rect.bottom + height + 16 <= window.innerHeight ? rect.bottom + 8 : rect.top - height - 8;
    tooltip.style.top = `${Math.max(8, Math.min(top, window.innerHeight - height - 8))}px`;
}

function toast(text) {
    clearTimeout(toastTimer);
    $('phoneStatus').textContent = text;
    $('phoneStatus').hidden = false;
    toastTimer = setTimeout(() => { $('phoneStatus').hidden = true; }, 4000);
}

function record(label, detail) {
    trail.push({ type: 'action', scene: adventure[current].title, label, detail });
    state().actions.push({ label, detail });
    renderTimeline();
}

function takePath(action, detail, destinationOverride, labelOverride) {
    if (transitioning) return;
    const destination = destinationOverride || adventure[current].paths[action];
    if (!destination) throw new Error(`No story path for ${current}: ${action}`);
    trail.push({
        type: 'action',
        scene: adventure[current].title,
        label: labelOverride || actionNames[action] || action,
        detail
    });
    state().actions.push({ label: labelOverride || actionNames[action] || action, detail });
    state().reaction = reactionFor(action);
    setStarMood(adventure[current]);

    if (endings[destination]) {
        finishSession(destination);
        return;
    }

    transitionTo(destination, action);
}

function transitionTo(destination, action) {
    const reaction = state().reaction;
    const carryReaction = current !== 'day13' && current !== 'ownVideo' && destination !== 'weekLaterStar';
    const scene = adventure[destination];
    const app = scene.app || 'tiktok';
    const switchingApps = app !== (adventure[current].app || 'tiktok');
    closePanel(false);
    clearTimeout(toastTimer);
    $('phoneStatus').hidden = true;
    transitioning = true;
    $('appContent').inert = true;
    $('transitionLabel').textContent = switchingApps
        ? `Opening ${app === 'instagram' ? 'Instagram' : 'TikTok'}`
        : action === 'scroll' ? 'So you start scrolling...' : 'Your story continues';
    $('transitionText').textContent = scene.arrival;
    $('storyTransition').hidden = false;
    renderTimeline();
    const complete = () => {
        if (!transitioning) return;
        clearTimeout(transitionTimer);
        transitioning = false;
        $('storyTransition').hidden = true;
        current = destination;
        if (carryReaction) state().reaction = reaction;
        trail.push({ type: 'scene', title: scene.title, detail: scene.context });
        showPost();
    };
    $('continueTransition').onclick = complete;
    $('continueTransition').focus({ preventScroll: true });
    transitionTimer = setTimeout(complete, 4000);
}

function reactionFor(action) {
    if (current === 'ownVideo') return;
    if (action === 'deleteActivity') {
        return { emotion: 'happy', feeling: 'Taking down your part could help her feel supported, without sending her more requests.' };
    }
    if (action === 'commentStop') {
        return { emotion: 'relieved', feeling: 'Having someone respect her no could help her feel heard.' };
    }
    if (action === 'reportPost' || action === 'block') {
        return { emotion: 'relieved', feeling: 'You are helping limit the pressure. That could bring some relief, even though it may not stop right away.' };
    }
    if (action === 'apology') {
        return { emotion: 'sad', feeling: 'The apology is kind, but more notifications could still be painful when she wants to move on.' };
    }
    if (['likePost', 'likeComment', 'repost', 'comment', 'tagStar', 'commentStar', 'askStitch', 'createOwn'].includes(action)) {
        if (current === 'day13') {
            return { emotion: 'neutral', feeling: 'She has not answered yet. Excitement about the trend does not tell us how she feels.' };
        }
        if (current === 'weekLaterCreator') {
            return { emotion: 'upset', feeling: 'Continuing after she explained why it hurts could make her feel ignored and overwhelmed.' };
        }
        return { emotion: 'annoyed', feeling: 'More tags and shares after she said no could feel frustrating and intrusive.' };
    }
    if (action === 'scroll' && current !== 'day13') {
        return {
            emotion: current.startsWith('weekLater') ? 'sad' : 'worried',
            feeling: 'You did not add more pressure, but the requests from other people are still there.'
        };
    }
}

function setStarMood(scene) {
    const reaction = state().reaction || {
        emotion: { uneasy: 'worried', hurt: 'sad' }[scene.emotion] || scene.emotion,
        feeling: scene.feeling
    };
    const face = starFaces[reaction.emotion];
    const avatar = $('starAvatar');
    avatar.dataset.mood = reaction.emotion;
    avatar.querySelector('.cb-avatar-mouth').setAttribute('d', face.mouth);
    avatar.querySelector('.cb-avatar-brow-left').setAttribute('d', face.leftBrow);
    avatar.querySelector('.cb-avatar-brow-right').setAttribute('d', face.rightBrow);
    $('starMood').textContent = `Might feel: ${face.label.toLowerCase()}`;
    $('starFeeling').textContent = reaction.feeling;
    avatar.setAttribute('aria-label', `How the star might feel: ${face.label}. ${reaction.feeling}`);
}

function showPost() {
    closePanel(false);
    $('phoneStatus').hidden = true;
    const scene = adventure[current];
    const app = scene.app || 'tiktok';
    $('appContent').dataset.app = app;
    $('instagramHeader').hidden = app !== 'instagram';
    $('instagramStories').hidden = app !== 'instagram';
    $('instagramAccount').hidden = app !== 'instagram';
    $('instagramAvatar').textContent = scene.avatar;
    $('instagramHandle').textContent = scene.handle;
    $('friendsIcon').textContent = app === 'instagram' ? '⌕' : '♧';
    $('friendsLabel').textContent = app === 'instagram' ? 'Explore' : 'Friends';
    $('inboxIcon').textContent = app === 'instagram' ? '▹' : '▣';
    $('inboxLabel').textContent = app === 'instagram' ? 'Reels' : 'Inbox';
    const post = $('postPhoto');
    $('feed').dataset.scene = scene.scene;
    $('postTag').textContent = scene.tag;
    $('postHeadline').textContent = scene.headline;
    $('postCaption').textContent = scene.caption;
    $('creatorHandle').textContent = scene.handle;
    $('creatorButton').textContent = scene.avatar;
    post.setAttribute('aria-label', `Illustrated background for ${scene.handle}'s post`);
    setStarMood(scene);
    $('nextButton').disabled = !scene.paths.scroll;
    $('nextButton').hidden = !scene.paths.scroll;
    $('nextButton').dataset.actionHint = 'scroll';
    $('shareButton').dataset.actionHint = 'repost';
    $('commentsButton').dataset.actionHint = scene.commentHint || 'comment';
    $('choicesButton').focus({ preventScroll: true });
    updateCounts();
    renderTimeline();
}

function updateCounts() {
    $('likeButton').setAttribute('aria-pressed', String(state().liked));
    $('bookmarkButton').setAttribute('aria-pressed', String(state().saved));
    $('shareButton').setAttribute('aria-pressed', String(state().reposted));
    $('likeCount').textContent = (adventure[current].likes + Number(state().liked)).toLocaleString();
    $('commentCount').textContent = String(state().comments.length);
}

function renderTimeline() {
    const list = $('timelineEntries');
    list.replaceChildren();
    let activeEntry;
    let activeKey;

    trail.forEach((step, index) => {
        const entry = element('li', 'cb-timeline-entry');
        const isLatest = index === trail.length - 1;
        if (step.type === 'scene') {
            entry.classList.add('cb-timeline-situation');
            entry.append(
                paragraph(isLatest ? 'WHERE YOU ARE' : 'WHAT HAPPENS NEXT', 'cb-kicker'),
                element(index === 0 ? 'h1' : 'h3', '', step.title),
                paragraph(step.detail)
            );
            if (isLatest) entry.append(paragraph('Choose what you’d do in the feed.', 'cb-disclaimer'));
        } else if (step.type === 'ending') {
            entry.dataset.outcome = step.outcome;
            entry.append(
                element('span', 'cb-timeline-label', step.verdict),
                paragraph(step.title, 'cb-timeline-result'),
                paragraph(step.detail)
            );
        } else {
            entry.append(
                paragraph('YOUR CHOICE', 'cb-timeline-scene'),
                element('h4', '', step.label),
                paragraph(step.detail)
            );
        }
        if (isLatest) {
            entry.setAttribute('aria-current', 'step');
            activeEntry = entry;
            activeKey = `${step.type}:${trail.length}`;
        }
        list.append(entry);
    });

    if (activeEntry) {
        if (activeKey !== activeTimeline) activeEntry.classList.add('cb-timeline-enter');
        activeTimeline = activeKey;
    }
    list.style.counterReset = 'story-step 0';
}

function openPanel(title, opener = document.activeElement) {
    hideHint();
    if (sheet.hidden) panelOpener = $('appContent').contains(opener) ? opener : $('choicesButton');
    body.replaceChildren();
    $('sheetTitle').textContent = title;
    sheet.hidden = false;
    $('appContent').inert = true;
    $('sheetTitle').focus();
}

function closePanel(restoreFocus = true) {
    hideHint();
    sheet.hidden = true;
    $('appContent').inert = transitioning;
    if (restoreFocus && panelOpener && panelOpener.isConnected) panelOpener.focus();
}

function result(title, detail) {
    openPanel(title);
    const note = element('div', 'cb-result');
    note.append(element('h3', '', 'What happened'), paragraph(detail));
    body.append(note, button('Back to post', () => closePanel(), 'cb-button cb-primary'));
}

function popupNotice(text, proceed) {
    openPanel('Hold on');
    body.append(paragraph(text, 'cb-result'));
    body.append(button('Got it', proceed, 'cb-button cb-primary'));
}

function openAction(action) {
    const handlers = {
        likePost: toggleLike,
        likeComment: commentsPanel,
        likeComments: commentsPanel,
        comment: commentsPanel,
        commentStop: commentsPanel,
        apology: commentsPanel,
        thankComments: commentsPanel,
        accuseComments: commentsPanel,
        tagStar: commentsPanel,
        repost: shareMenu,
        scroll: nextPost,
        reportPost: reportMenu,
        block: creatorProfile,
        deleteActivity: postOptions,
        askStitch: starProfile,
        commentStar: starProfile,
        createOwn: createPost,
        sendFriend: sendToFriend,
        takeDown: postOptions,
        changePrivacy: postOptions,
        blockAccounts: postOptions
    };
    const handler = handlers[action];
    if (!handler) throw new Error(`No phone control for story action: ${action}`);
    handler();
}

function storyActions() {
    openPanel('Story actions');
    body.append(paragraph('Pick an action, then use the phone controls to do it.', 'cb-small'));
    adventure[current].actions.forEach(([label, description, action]) => {
        const row = element('div', 'cb-story-action');
        row.append(
            button(label, () => openAction(action), 'cb-menu-item', action),
            paragraph(description, 'cb-small')
        );
        body.append(row);
    });
}

function toggleLike() {
    state().liked = !state().liked;
    updateCounts();
    if (state().liked && adventure[current].paths.likePost) {
        takePath('likePost', 'You liked the post, giving the creator a little more reach.');
        return;
    }
    record(state().liked ? 'Liked the post' : 'Removed a like', state().liked
        ? 'Your like can help the video show up in more feeds.'
        : 'You took your like back.');
    toast(state().liked ? 'Liked. That can help it spread.' : 'Like removed.');
}

function toggleBookmark() {
    state().saved = !state().saved;
    updateCounts();
    record(state().saved ? 'Saved the post' : 'Removed the saved post', state().saved
        ? 'The post is saved in this phone’s profile.'
        : 'You removed it from your saved posts.');
    toast(state().saved ? 'Saved to your profile.' : 'Removed from saved posts.');
}

function shareMenu() {
    openPanel('Share to');
    body.append(
        paragraph('Choose what to do with this video. Nothing leaves this page.'),
        button(state().reposted ? 'Remove repost' : 'Repost to your followers', () => {
            state().reposted = !state().reposted;
            updateCounts();
            if (state().reposted && adventure[current].paths.repost) {
                takePath('repost', 'You reposted the video, sending it to more people.');
                return;
            }
            record(state().reposted ? 'Reposted the video' : 'Removed the repost', state().reposted
                ? 'Your followers could now see the creator’s post.'
                : 'You removed your repost. Other copies may still be around.');
            result(state().reposted ? 'Reposted' : 'Repost removed', 'This action only happened in the simulation.');
        }, 'cb-menu-item', 'repost'),
        button('Send to a friend', () => {
            if (current === 'ownVideo') sendToFriend();
            else messagePanel('Friend', true);
        }, 'cb-menu-item', current === 'ownVideo' ? 'sendFriend' : undefined),
        button('Copy link', () => {
            record('Copied the link', 'A link was saved in the phone’s activity history, not copied to your computer.');
            result('Link copied', 'This is just a simulation. Nothing was copied or sent.');
        })
    );
}

function sendToFriend() {
    openPanel('Send to a friend');
    body.append(paragraph('It’s hard to tell people’s tones through a screen. You want to see if your friend agrees the comments seem off.', 'cb-small'));
    body.append(button('Send: “be honest, are these comments sarcastic or genuine?”', () => {
        record('Sent it to your friend', 'You asked a friend to check the tone of the comments before reacting.');
        const thinksMean = Math.random() < 0.5;
        openPanel('Your friend replies');
        body.append(
            paragraph(popupLines.checkIn, 'cb-result'),
            element('div', 'cb-message', thinksMean
                ? 'hmm yeah those read sarcastic to me. you could take it down, make it friends only, block them, or call it out.'
                : 'honestly i think they’re being nice! you could just like the comments or thank them.'),
            button('Back to your video', () => closePanel(), 'cb-button cb-primary')
        );
    }, 'cb-menu-item', 'sendFriend'));
}

function starProfile() {
    const scene = adventure[current];
    openPanel('@the.star’s page');
    const profile = element('div', 'cb-profile-avatar', 'S');
    profile.setAttribute('aria-hidden', 'true');
    body.append(profile, paragraph('@the.star', 'cb-profile-handle'));
    if (!scene.starOptions) {
        body.append(paragraph('This is a fictional account for the story.', 'cb-small'));
        return;
    }
    body.append(
        paragraph(scene.starPost, 'cb-message'),
        element('h3', '', 'Comment on her post'),
        paragraph('Pick one of these comments. It stays in the simulation.', 'cb-small')
    );
    let selected;
    const choices = element('div', 'cb-preset-list');
    const send = button('Post comment', () => {
        if (!selected) return;
        commentRatings.push({ text: selected.text, rating: selected.rating, feedback: selected.feedback });
        const go = () => takePath(
            selected.action,
            `You commented on her page: “${selected.text}” ${selected.feedback}`,
            selected.destination,
            `Comment on her page: “${selected.text}”`
        );
        if (selected.popup) popupNotice(popupLines.blurred, go);
        else go();
    }, 'cb-button cb-primary', scene.starOptions[0].action);
    send.disabled = true;
    scene.starOptions.forEach((choice) => {
        const option = button(choice.text, () => {
            selected = choice;
            choices.querySelectorAll('button').forEach((node) => node.setAttribute('aria-pressed', 'false'));
            option.setAttribute('aria-pressed', 'true');
            send.disabled = false;
            send.focus();
        }, 'cb-preset', choice.action);
        option.setAttribute('aria-pressed', 'false');
        choices.append(option);
    });
    body.append(choices, send);
}

function commentsPanel(replyTo) {
    const comments = state().comments;
    openPanel(`${comments.length} comments`);
    comments.forEach((comment) => {
        const row = element('div', 'cb-comment');
        const initial = comment.from.replace('@', '').charAt(0).toUpperCase();
        const avatar = element('span', 'cb-comment-avatar', initial);
        avatar.setAttribute('aria-hidden', 'true');
        const content = element('div', 'cb-comment-body');
        content.append(element('strong', '', comment.from), paragraph(comment.text));

        if (comment.rating) {
            const judgment = element('div', 'cb-comment-judgment');
            judgment.append(element('strong', '', comment.rating), paragraph(comment.feedback));
            content.append(judgment);
        }
        if (adventure[current].commentOptions.length && !comment.own) {
            content.append(button('Reply', () => commentComposer(comment.from), 'cb-reply', 'comment'));
        }
        const like = button(comment.liked ? '♥ Liked' : '♡ Like', () => {
            comment.liked = !comment.liked;
            if (comment.liked && comment.boostsTrend && adventure[current].paths.likeComment) {
                takePath('likeComment', 'You liked a comment that encourages the creator to keep going.');
                return;
            }
            if (comment.liked && comment.classmate && adventure[current].paths.likeComments) {
                takePath('likeComments', 'You assume your classmates are being nice and like their comments. If they were trying to be mean, maybe seeing that will make them feel guilty.');
                return;
            }
            record(comment.liked ? 'Liked a comment' : 'Removed a comment like', comment.liked
                ? 'You liked a comment in the feed.'
                : 'You removed your like from the comment.');
            commentsPanel(replyTo);
        }, 'cb-comment-action', comment.classmate ? 'likeComments' : 'likeComment');
        like.setAttribute('aria-pressed', String(comment.liked));
        content.append(like);
        row.append(avatar, content);
        body.append(row);
    });
    if (!adventure[current].commentOptions.length) {
        body.append(paragraph('There aren’t any comment choices in this part of the story.', 'cb-small'));
        return;
    }
    body.append(
        element('h3', '', replyTo ? `Reply to ${replyTo}` : 'Add a comment'),
        paragraph('Pick one of these replies. It stays in the simulation.', 'cb-small'),
        button('Choose a reply', () => commentComposer(replyTo), 'cb-button cb-primary', 'comment')
    );
}

function commentComposer(replyTo) {
    openPanel(replyTo ? `Reply to ${replyTo}` : 'Add a comment');
    let selected;
    const choices = element('div', 'cb-preset-list');
    const send = button('Post comment', () => {
        if (!selected) return;
        const text = selected.text;
        state().comments.push({
            from: '@you',
            text: replyTo ? `@${replyTo.replace('@', '')} ${text}` : text,
            own: true,
            rating: selected.rating,
            feedback: selected.feedback
        });
        commentRatings.push({ text, rating: selected.rating, feedback: selected.feedback });
        updateCounts();
        takePath(
            selected.action || 'comment',
            `You posted: “${text}” ${selected.feedback}`,
            selected.destination,
            `Comment: “${text}”`
        );
    }, 'cb-button cb-primary', 'comment');
    send.disabled = true;

    adventure[current].commentOptions.forEach((choice) => {
        const option = button(choice.text, () => {
            selected = choice;
            choices.querySelectorAll('button').forEach((node) => node.setAttribute('aria-pressed', 'false'));
            option.setAttribute('aria-pressed', 'true');
            send.disabled = false;
            send.focus();
        }, 'cb-preset', choice.action || 'comment');
        option.setAttribute('aria-pressed', 'false');
        choices.append(option);
    });
    body.append(choices, send, paragraph('Comments stay on this page and reset if you restart.', 'cb-small'));
}

function reportMenu() {
    openPanel('Report');
    body.append(paragraph('Why are you reporting this video?'));
    ['Bullying or harassment', 'Unwanted repeated contact', 'Something else'].forEach((reason) => {
        body.append(button(reason, () => {
            const detail = `You reported the video for ${reason.toLowerCase()}. The app can review it, but a report may take time.`;
            state().reported = true;
            if (adventure[current].paths.reportPost) {
                takePath('reportPost', detail);
                return;
            }
            record('Reported the video', detail);
            result('Report sent', detail);
        }));
    });
}

function creatorProfile() {
    if (adventure[current].handle === '@you') {
        ownProfile();
        return;
    }
    openPanel('Creator profile');
    const profile = element('div', 'cb-profile-avatar', adventure[current].avatar);
    profile.setAttribute('aria-hidden', 'true');
    body.append(profile, paragraph(adventure[current].handle, 'cb-profile-handle'));
    body.append(paragraph('This is a fictional account for the story.', 'cb-small'));
    body.append(button(state().blocked ? 'Unfollow creator' : 'Block or unfollow creator', () => {
        state().blocked = !state().blocked;
        if (adventure[current].paths.block) {
            takePath('block', 'You blocked or unfollowed the creator instead of adding more engagement.');
            return;
        }
        record(state().blocked ? 'Blocked the creator' : 'Unfollowed the creator', 'You can stop seeing posts from this account.');
        result('Account updated', 'This only changes the mock profile in this simulation.');
    }, 'cb-menu-item', 'block'));
}

function postOptions() {
    openPanel('Post options');
    body.append(
        button('Report post', reportMenu, 'cb-menu-item', 'reportPost'),
        button('Save a private note about this post', () => {
            state().saved = true;
            updateCounts();
            record('Saved a private note', 'You saved the post to your mock profile. It is not shared with anyone.');
            result('Saved privately', 'This note stays in the simulation.');
        })
    );
    if (adventure[current].paths.takeDown) {
        body.append(
            button('Take the video down', () => {
                takePath('takeDown', 'Might as well take it down if you’re not sure — better to stop more people from seeing it. The next day you scroll your FYP to distract yourself, and you’re shocked at what you see.');
            }, 'cb-menu-item', 'takeDown'),
            button('Set the video to friends only', () => {
                takePath('changePrivacy', 'You still want your friends to see the dance, so you keep it up for people you trust.');
            }, 'cb-menu-item', 'changePrivacy'),
            button('Block the accounts commenting', () => {
                takePath('blockAccounts', 'The video could still reach the star, so you keep it public and block the classmates so they can’t interact either way.');
            }, 'cb-menu-item', 'blockAccounts')
        );
    }
    if (adventure[current].paths.deleteActivity) {
        body.append(button('Remove my earlier likes, comments, and reposts', () => {
            Object.values(states).forEach((sceneState) => {
                sceneState.liked = false;
                sceneState.reposted = false;
                sceneState.comments = sceneState.comments.filter((comment) => !comment.own);
                sceneState.comments.forEach((comment) => { comment.liked = false; });
            });
            updateCounts();
            takePath('deleteActivity', 'You removed your own likes, comments, and reposts. Other people may still have copies, but your account stops boosting the series.');
        }, 'cb-menu-item', 'deleteActivity'));
    }
    body.append(button('View creator / block', creatorProfile));
}

function nextPost() {
    if (!adventure[current].paths.scroll) {
        toast('There isn’t another post in this part of the story.');
        return;
    }
    takePath('scroll', 'You kept scrolling instead of adding more attention.');
}

function compose(label, placeholder, suggestions, submitText, onSubmit) {
    const form = document.createElement('form');
    const fieldLabel = element('label', '', label);
    fieldLabel.htmlFor = 'composeText';
    const input = document.createElement('textarea');
    input.id = 'composeText';
    input.name = 'text';
    input.placeholder = placeholder;
    input.maxLength = 300;
    input.required = true;
    const error = paragraph('', 'cb-error');
    error.setAttribute('role', 'alert');
    const chips = element('div', 'cb-chip-row');
    suggestions.forEach((suggestion) => {
        chips.append(button(suggestion.label, () => {
            input.value = suggestion.text;
            input.focus();
        }, 'cb-chip'));
    });
    const send = element('button', 'cb-button cb-primary', submitText);
    send.type = 'submit';
    form.append(fieldLabel, input, chips, error, send);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) {
            error.textContent = 'Write something before sending.';
            input.focus();
            return;
        }
        onSubmit(text);
    });
    body.append(form, paragraph('Text stays on this page and clears when you restart or reload.', 'cb-small'));
}

function messagePanel(name, attached = false) {
    openPanel(`Message ${name.toLowerCase()}`);
    body.append(paragraph(`${name} is part of this mock inbox. No messages are sent outside this page.`, 'cb-small'));
    state().messages.forEach((message) => body.append(
        element('div', 'cb-message', message.text)
    ));
    if (attached) body.append(paragraph('Current post attached in the simulation.', 'cb-result'));
    compose('Your message', 'Write a quick message…', [
        { label: 'Ask what they think', text: 'Am I overthinking this? The creator keeps asking even though she said no.' },
        { label: 'Talk it through', text: 'I feel weird about how much attention this is getting. Can we talk?' }
    ], 'Send message', (text) => {
        state().messages.push({ text });
        record(`Messaged ${name}`, 'You checked in privately instead of adding another public comment.');
        result('Message sent', 'Your message stayed inside this mock phone.');
    });
}

function contacts() {
    openPanel('Inbox');
    body.append(
        paragraph('These are pretend conversations. Nothing gets sent.'),
        button('Message a friend', () => messagePanel('Friend')),
        button('Message a trusted adult', () => messagePanel('Trusted adult'))
    );
}

function createPost() {
    if (adventure[current].paths.createOwn) {
        openPanel('Create a post');
        body.append(
            paragraph('Maybe if the star sees a bunch of people doing the dance, she’ll want to relive the fun memories and finally do it herself.'),
            button('Film your own version and tag @the.star', () => {
                takePath('createOwn', 'You post your own version of the trend and tag the star, hoping it helps convince her.');
            }, 'cb-button cb-primary', 'createOwn')
        );
        return;
    }
    openPanel('Write a post');
    body.append(paragraph('Keep it about the boundary, not about getting the star’s attention.'));
    compose('Post caption', 'Write a short post…', [
        { label: 'Respect her no', text: 'She said no. Let’s give her space and move on.' },
        { label: 'Ask people to stop tagging her', text: 'Please stop tagging her in the trend. She already said she doesn’t want to do it.' }
    ], 'Publish to mock profile', (text) => {
        state().drafts.push(text);
        record('Published a post', 'You shared a reminder to respect the star’s boundary.');
        result('Post published', 'It only appears in your mock profile.');
    });
}

function ownProfile() {
    openPanel('Your profile');
    body.append(element('div', 'cb-profile-avatar', 'Y'), paragraph('@you', 'cb-profile-handle'));
    body.append(paragraph(`${state().saved ? '1 saved post' : 'No saved posts'} · ${state().reposted ? '1 repost' : 'No reposts'} · ${state().drafts.length} posts`));
    state().drafts.forEach((text) => body.append(paragraph(text, 'cb-message')));
    body.append(element('h3', '', 'Activity on this post'));
    if (!state().actions.length) body.append(paragraph('Nothing yet.'));
    state().actions.forEach((action) => {
        const item = element('div', 'cb-result');
        item.append(element('h3', '', action.label), paragraph(action.detail));
        body.append(item);
    });
}

function finishSession(endingId) {
    const ending = endings[endingId];
    trail.push({ type: 'ending', ...ending });
    renderTimeline();
    closePanel(false);
    clearTimeout(toastTimer);
    $('finish').dataset.ending = endingId;
    $('finishVerdict').textContent = ending.verdict;
    $('finishTitle').textContent = ending.title;
    $('finishDetail').textContent = ending.detail;
    const reaction = $('starAvatar').querySelector('svg').cloneNode(true);
    reaction.classList.remove('cb-ar-avatar-image');
    const reactionText = element('div');
    reactionText.append(
        element('strong', '', $('starMood').textContent),
        paragraph($('starFeeling').textContent),
        paragraph('This illustrates a possible impact, not a guarantee of how someone feels.', 'cb-disclaimer')
    );
    $('finishReaction').dataset.mood = $('starAvatar').dataset.mood;
    $('finishReaction').replaceChildren(reaction, reactionText);
    $('repairButton').hidden = !ending.repair;
    $('actionSummary').replaceChildren();
    trail.filter((step) => step.type === 'action').forEach((step) => {
        $('actionSummary').append(element('li', '', `${step.scene}: ${step.label}.`));
    });
    $('commentSummary').replaceChildren();
    $('commentSummary').hidden = commentRatings.length === 0;
    if (commentRatings.length) {
        $('commentSummary').append(element('h3', '', 'Your comments'));
        commentRatings.forEach((choice) => {
            const judgment = element('div', 'cb-comment-judgment');
            judgment.append(
                paragraph(`“${choice.text}”`),
                element('strong', '', choice.rating),
                paragraph(choice.feedback)
            );
            $('commentSummary').append(judgment);
        });
    }
    $('finish').showModal();
    $('finish').scrollTop = 0;
    $('finishTitle').focus();
    const version = sessionVersion;
    saveProgress().then(() => {
        if (version === sessionVersion) $('progressStatus').textContent = 'Progress saved.';
    }).catch((error) => {
        console.error('Failed to save course progress:', error);
        if (version === sessionVersion) {
            $('progressStatus').textContent = 'Progress could not be saved. Check your connection and try again.';
        }
    });
}

function saveProgress() {
    $('progressStatus').textContent = 'Saving progress…';
    return fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ course_id: courseId, module_id: moduleId })
    }).then((response) => {
        if (!response.ok) throw new Error(`Progress save failed with status ${response.status}`);
    });
}

$('likeButton').addEventListener('click', toggleLike);
$('bookmarkButton').addEventListener('click', toggleBookmark);
$('commentsButton').addEventListener('click', () => commentsPanel());
$('shareButton').addEventListener('click', shareMenu);
$('postMenu').addEventListener('click', postOptions);
$('choicesButton').addEventListener('click', storyActions);
$('creatorButton').addEventListener('click', creatorProfile);
$('instagramProfile').addEventListener('click', creatorProfile);
$('instagramMenu').addEventListener('click', postOptions);
$('nextButton').addEventListener('click', nextPost);
$('closeSheet').addEventListener('click', () => closePanel());
$('homeButton').addEventListener('click', showPost);
$('friendsButton').addEventListener('click', contacts);
$('inboxButton').addEventListener('click', contacts);
$('createButton').addEventListener('click', createPost);
$('profileButton').addEventListener('click', ownProfile);
$('restartButton').addEventListener('click', () => {
    reset();
    $('commentsButton').focus();
});
$('repairButton').addEventListener('click', () => {
    trail = trail.filter((step) => step.type !== 'ending');
    $('finish').close();
    delete $('finish').dataset.ending;
    state().reaction = undefined;
    showPost();
    toast('Back at the post. Try a different response.');
});
$('finish').addEventListener('cancel', (event) => event.preventDefault());

document.addEventListener('pointerover', (event) => {
    const target = event.target.closest('[data-action-hint]');
    if (target && !target.contains(event.relatedTarget)) showHint(target);
    if ($('actionTooltip').contains(event.target)) clearTimeout(hintTimer);
});
document.addEventListener('pointerout', (event) => {
    if (hintTarget && (hintTarget.contains(event.target) || $('actionTooltip').contains(event.target))) {
        if (!hintTarget.contains(event.relatedTarget) && !$('actionTooltip').contains(event.relatedTarget)) {
            hintTimer = setTimeout(hideHint, 150);
        }
    }
});
document.addEventListener('focusin', (event) => {
    const target = event.target.closest('[data-action-hint]');
    if (target) showHint(target);
});
document.addEventListener('focusout', hideHint);
document.addEventListener('pointerdown', hideHint);
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideHint();
});
window.addEventListener('resize', hideHint);
document.addEventListener('scroll', hideHint, true);

sheet.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanel();
});

reset();
