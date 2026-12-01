const adventure = {
    day13: {
        title: 'Day 13: the series starts to take off',
        context: 'You love this old movie and hope its star will recreate a favorite moment. A creator you follow is posting the same challenge every day, and the views are picking up.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'day13',
        tag: 'DAY 13',
        headline: '“Doing the trend every day until she joins”',
        caption: 'The creator’s series is getting more views. You hope the star will see it.',
        likes: 1840,
        emotion: 'neutral',
        mood: 'Not sure yet',
        feeling: 'We haven’t heard from her, so we can’t know.',
        comments: [
            { from: '@movie.fan', text: 'I hope she sees this one!' },
            { from: '@trend.creator', text: 'Day 13. Keep sharing so it reaches her.', boostsTrend: true }
        ],
        commentOptions: [
            {
                text: 'this is my favorite movie, i hope she joins in!',
                rating: 'Adds to the buzz',
                feedback: 'It sounds friendly, but comments and shares still help the series reach more people.',
                action: 'comment',
                destination: 'day20'
            }
        ],
        paths: { likePost: 'day20', likeComment: 'day20', repost: 'day20', comment: 'day20', scroll: 'day20' },
        actions: [
            ['Like the creator’s video', 'Give the series a boost.', 'likePost'],
            ['Open the comments', 'Read what other fans are saying.', 'comment'],
            ['Repost the video', 'Share the series with your followers.', 'repost'],
            ['Keep scrolling', 'Move on without adding more attention.', 'scroll']
        ]
    },
    day20: {
        title: 'A few days later: she says no',
        context: 'The star says she is glad people still enjoy her work, but she is not going to recreate the moment. The creator doubles down and says she owes it to her fans.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'day20',
        tag: 'DAY 20',
        headline: 'She said she’s not doing the trend.',
        caption: 'The creator keeps asking anyway, saying the star owes it to her fans.',
        likes: 24600,
        emotion: 'uneasy',
        mood: 'She said no',
        feeling: 'The repeated requests may feel like pressure.',
        comments: [
            { from: '@trend.creator', text: 'She owes it to the fans who made her famous.', boostsTrend: true },
            { from: '@movie.fan', text: 'She said she doesn’t want to. Maybe leave it there?' },
            { from: '@you', text: 'I hope she sees how many people want this.', own: true }
        ],
        commentOptions: [
            {
                text: 'she said no. she doesn’t owe us a video.',
                rating: 'Good call',
                feedback: 'You’re backing up the star’s boundary instead of asking her again.',
                action: 'commentStop',
                destination: 'blocked'
            },
            {
                text: 'can’t wait til she changes her mind!',
                rating: 'Keeps the pressure going',
                feedback: 'More public requests can make it harder for her to move on.',
                action: 'comment',
                destination: 'weekLaterStar'
            }
        ],
        paths: {
            likePost: 'weekLaterStar',
            likeComment: 'weekLaterStar',
            repost: 'weekLaterStar',
            comment: 'weekLaterStar',
            commentStop: 'blocked',
            scroll: 'end_respect'
        },
        actions: [
            ['Keep scrolling', 'She has made up her mind, so you move on.', 'scroll'],
            ['Ask the creator to stop', 'Tell him she doesn’t owe anyone the trend.', 'commentStop'],
            ['Keep boosting the series', 'Like, comment, or repost to try to change her mind.', 'likePost']
        ]
    },
    blocked: {
        title: 'You switch to Instagram',
        context: 'After the creator blocks you on TikTok, you open Instagram. The same creator is still asking followers to tag the star there.',
        app: 'instagram',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'blocked',
        tag: 'CROSS-POSTED',
        headline: 'The same push is showing up on Instagram.',
        caption: 'The creator is asking followers to tag the star across both apps.',
        likes: 31700,
        emotion: 'uneasy',
        mood: 'She has set a boundary',
        feeling: 'The creator is still asking people to tag her.',
        comments: [
            { from: '@trend.creator', text: 'Tag her on Instagram too. She needs to see this.', boostsTrend: true },
            { from: '@movie.fan', text: 'She already said she isn’t doing it.' }
        ],
        commentOptions: [
            {
                text: 'she already said no. stop tagging her.',
                rating: 'Good call',
                feedback: 'You repeat the boundary without insulting the creator or turning it into a pile-on.',
                action: 'commentStop',
                destination: 'end_speak_again'
            }
        ],
        paths: {
            commentStop: 'end_speak_again',
            reportPost: 'end_report',
            block: 'end_unfollow',
            scroll: 'end_scroll_after'
        },
        actions: [
            ['Comment asking him to stop again', 'Try once more on Instagram.', 'commentStop'],
            ['Report the video', 'Ask the app to review the repeated pressure.', 'reportPost'],
            ['Block or unfollow him', 'Stop giving the series your views.', 'block'],
            ['Keep scrolling', 'Step away from the post.', 'scroll']
        ]
    },
    weekLaterStar: {
        title: 'A week later: the star explains why it hurts',
        context: 'The star says the moment brings back bad memories from filming. She says the continued pressure is upsetting and that she wants to move on.',
        handle: '@the.star',
        avatar: 'S',
        scene: 'weekLaterStar',
        tag: 'A WEEK LATER',
        headline: '“I just want to move past it.”',
        caption: 'She says the scene brings back bad memories, and the pressure to recreate it is upsetting.',
        likes: 98200,
        emotion: 'hurt',
        mood: 'She says it hurts',
        feeling: 'She said the attention is upsetting.',
        comments: [
            { from: '@the.star', text: 'I’m grateful people still enjoy the movie. I don’t want to recreate that moment.' },
            { from: '@movie.fan', text: 'I’m sorry people kept pushing after you said no.' }
        ],
        commentOptions: [
            {
                text: 'i’m sorry we kept asking. i’ll stop sharing those videos.',
                rating: 'Kind, but think about her request',
                feedback: 'The apology is sincere. She also said she wants to move on, so avoid drawing more attention to the post.',
                action: 'apology',
                destination: 'end_apology'
            }
        ],
        paths: { comment: 'end_apology', scroll: 'weekLaterCreator' },
        actions: [
            ['Keep scrolling', 'The next video in your feed is from the creator.', 'scroll'],
            ['Comment on the star’s post', 'You want to apologize for adding to the pressure.', 'comment']
        ]
    },
    weekLaterCreator: {
        title: 'The creator doubles down again',
        context: 'The next video is from the creator. He says the star still owes fans the trend, even after she explained why she wants to move on.',
        handle: '@trend.creator',
        avatar: 'T',
        scene: 'weekLaterCreator',
        tag: 'NEXT IN YOUR FEED',
        headline: 'He says she still owes fans.',
        caption: 'The star just explained that the pressure is upsetting. The creator keeps going.',
        likes: 54700,
        emotion: 'hurt',
        mood: 'She asked to move on',
        feeling: 'She said this attention is upsetting.',
        comments: [
            { from: '@trend.creator', text: 'She still owes this to everyone who loves the movie.', boostsTrend: true },
            { from: '@movie.fan', text: 'She said it brings back bad memories. Stop asking.' }
        ],
        commentOptions: [
            {
                text: 'she said this is upsetting. stop pressuring her.',
                rating: 'Good call',
                feedback: 'You call out the repeated pressure and keep the focus on what the creator is doing.',
                action: 'commentStop',
                destination: 'end_callout'
            },
            {
                text: 'she’s being dramatic. keep the trend going!',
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
            repost: 'end_pressure',
            scroll: 'end_scroll_late'
        },
        actions: [
            ['Remove your likes, comments, or reposts', 'Take down your part of the boost.', 'deleteActivity'],
            ['Report the video', 'Flag the creator’s repeated pressure.', 'reportPost'],
            ['Ask him to stop the series', 'Tell him the star has already said this is upsetting.', 'commentStop'],
            ['Keep scrolling', 'Leave the post without adding more attention.', 'scroll'],
            ['Keep boosting the post', 'Like, comment, or repost after hearing how it affects her.', 'likePost']
        ]
    }
};

const endings = {
    end_respect: {
        verdict: 'Good call',
        title: 'You respected her no.',
        detail: 'It’s okay to feel disappointed. The star gets to decide what she wants to share, and you chose not to add more pressure.',
        outcome: 'good'
    },
    end_speak_again: {
        verdict: 'Good call',
        title: 'You spoke up for her boundary.',
        detail: 'The creator might not listen, but it can help when people make it clear that she doesn’t owe anyone this trend.',
        outcome: 'good'
    },
    end_report: {
        verdict: 'Good call',
        title: 'You reported the video.',
        detail: 'You flagged the repeated pressure for the app to review. A report can help stop the post from reaching more people.',
        outcome: 'good'
    },
    end_unfollow: {
        verdict: 'Good call',
        title: 'You stopped giving the series your views.',
        detail: 'Blocking or unfollowing gives you space and stops your own engagement from boosting the creator’s posts.',
        outcome: 'good'
    },
    end_scroll_after: {
        verdict: 'Not enough on its own',
        title: 'You stepped away, but the pressure is still there.',
        detail: 'Taking a break can help. You could also report the video, block the account, or speak up for the star’s boundary.',
        outcome: 'not-best'
    },
    end_apology: {
        verdict: 'Think about what she asked for',
        title: 'An apology can bring more attention.',
        detail: 'You mean well, but she said she wants to move on. Removing your earlier engagement and stopping the pressure may be a better way to repair things.',
        outcome: 'not-best',
        repair: true
    },
    end_remove: {
        verdict: 'Good call',
        title: 'You took down your part.',
        detail: 'Removing your likes, comments, and reposts won’t erase copies, but it can stop your account from boosting the series.',
        outcome: 'good'
    },
    end_report_late: {
        verdict: 'Good call',
        title: 'You reported the continued pressure.',
        detail: 'The creator kept going after hearing how upsetting this was. You gave the platform a chance to review the video.',
        outcome: 'good'
    },
    end_callout: {
        verdict: 'Good call',
        title: 'You asked him to stop.',
        detail: 'You named the problem without piling on. Reporting the post or removing your earlier engagement can help limit more harm too.',
        outcome: 'good'
    },
    end_scroll_late: {
        verdict: 'Not enough on its own',
        title: 'The pressure keeps spreading.',
        detail: 'Moving on is better than boosting the video, but the star has already said this is upsetting. You can still remove your earlier engagement or report the post.',
        outcome: 'not-best'
    },
    end_pressure: {
        verdict: 'This adds to the harm',
        title: 'More engagement keeps the pressure going.',
        detail: 'The star said the moment brings back bad memories and that the attention is upsetting. You can still go back and make a better choice.',
        outcome: 'bad',
        repair: true
    }
};

const actionNames = {
    likePost: 'Liked the post',
    likeComment: 'Liked a comment',
    unlikePost: 'Removed a like',
    savePost: 'Saved the post',
    unsavePost: 'Removed the saved post',
    repost: 'Reposted the video',
    removeRepost: 'Removed the repost',
    comment: 'Posted a comment',
    commentStop: 'Asked the creator to stop',
    scroll: 'Kept scrolling',
    reportPost: 'Reported the video',
    block: 'Blocked or unfollowed the creator',
    deleteActivity: 'Removed earlier engagement',
    apology: 'Commented on the star’s post'
};

const actionHints = {
    day13: {
        likePost: 'A like can help the video show up in more feeds.',
        comment: 'Pick a comment and post it. Your comment stays in this simulation.',
        repost: 'Reposting sends the creator’s challenge to your followers.',
        scroll: 'Keep scrolling without adding a like, comment, or repost.'
    },
    day20: {
        likePost: 'Boost the post even after she said she will not do the trend.',
        comment: 'Choose whether you want to ask the creator to stop or keep encouraging him.',
        commentStop: 'Tell the creator that she does not owe anyone this trend.',
        repost: 'Share the creator’s post with your followers.',
        scroll: 'She made up her mind, so you can move on.'
    },
    blocked: {
        commentStop: 'Ask the creator to stop on Instagram too.',
        reportPost: 'Send the post to the app for review.',
        block: 'Stop seeing this creator’s posts.',
        scroll: 'Leave the post without replying.'
    },
    weekLaterStar: {
        comment: 'Choose a comment for the star’s video.',
        scroll: 'The creator’s next post is coming up.'
    },
    weekLaterCreator: {
        deleteActivity: 'Remove the likes, comments, and reposts you added earlier.',
        reportPost: 'Report the creator’s video.',
        commentStop: 'Ask the creator to stop the series.',
        comment: 'Pick a comment for this video.',
        likePost: 'Keep boosting the post.',
        repost: 'Share the post with your followers.',
        scroll: 'Leave the post without adding to it.'
    }
};

const $ = (id) => document.getElementById(id);
const sheet = $('actionSheet');
const body = $('sheetBody');
let current = 'day13';
let activeApp = 'tiktok';
let states;
let trail;
let panelOpener;
let toastTimer;
let appSwitchTimer;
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
        actions: []
    };
}

function reset() {
    sessionVersion += 1;
    clearTimeout(toastTimer);
    clearTimeout(appSwitchTimer);
    states = Object.fromEntries(Object.entries(adventure).map(([id, scene]) => [id, freshState(scene)]));
    trail = [{ type: 'scene', title: adventure.day13.title, detail: adventure.day13.context }];
    commentRatings = [];
    current = 'day13';
    activeApp = 'tiktok';
    activeTimeline = undefined;
    if ($('finish').open) $('finish').close();
    delete $('finish').dataset.ending;
    $('appContent').hidden = false;
    $('appContent').dataset.app = 'tiktok';
    $('appSwitch').hidden = true;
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
    const destination = destinationOverride || adventure[current].paths[action];
    if (!destination) throw new Error(`No story path for ${current}: ${action}`);
    trail.push({
        type: 'action',
        scene: adventure[current].title,
        label: labelOverride || actionNames[action] || action,
        detail
    });
    state().actions.push({ label: labelOverride || actionNames[action] || action, detail });

    if (endings[destination]) {
        finishSession(destination);
        return;
    }

    current = destination;
    trail.push({ type: 'scene', title: adventure[current].title, detail: adventure[current].context });
    showPost();
    toast(current === 'day20'
        ? 'A few days later, the series is everywhere.'
        : current === 'blocked'
            ? 'You switch to Instagram. The posts are still up.'
            : current === 'weekLaterStar'
                ? 'A week later, the star explains what this has been like.'
                : 'The creator’s next video shows up in your feed.');
}

function setStarMood(scene) {
    const avatar = $('starAvatar');
    avatar.dataset.mood = scene.emotion;
    avatar.setAttribute('aria-label', `Avatar showing how the star may feel: ${scene.mood}. ${scene.feeling}`);
}

function showPost() {
    closePanel(false);
    $('phoneStatus').hidden = true;
    const scene = adventure[current];
    const app = scene.app || 'tiktok';
    clearTimeout(appSwitchTimer);
    $('appSwitch').hidden = true;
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
    if (app !== activeApp) {
        $('appSwitch').hidden = false;
        appSwitchTimer = setTimeout(() => { $('appSwitch').hidden = true; }, 1100);
    }
    activeApp = app;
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
    $('commentsButton').dataset.actionHint = scene.paths.commentStop ? 'commentStop' : 'comment';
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
    $('appContent').inert = false;
    if (restoreFocus && panelOpener && panelOpener.isConnected) panelOpener.focus();
}

function result(title, detail) {
    openPanel(title);
    const note = element('div', 'cb-result');
    note.append(element('h3', '', 'What happened'), paragraph(detail));
    body.append(note, button('Back to post', () => closePanel(), 'cb-button cb-primary'));
}

function openAction(action) {
    const handlers = {
        likePost: toggleLike,
        likeComment: commentsPanel,
        comment: commentsPanel,
        commentStop: commentsPanel,
        apology: commentsPanel,
        repost: shareMenu,
        scroll: nextPost,
        reportPost: reportMenu,
        block: creatorProfile,
        deleteActivity: postOptions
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
        button('Send to a friend', () => messagePanel('Friend', true)),
        button('Copy link', () => {
            record('Copied the link', 'A link was saved in the phone’s activity history, not copied to your computer.');
            result('Link copied', 'This is just a simulation. Nothing was copied or sent.');
        })
    );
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
        if (adventure[current].commentOptions.length) {
            content.append(button('Reply', () => commentComposer(comment.from), 'cb-reply', 'comment'));
        }
        const like = button(comment.liked ? '♥ Liked' : '♡ Like', () => {
            comment.liked = !comment.liked;
            if (comment.liked && comment.boostsTrend && adventure[current].paths.likeComment) {
                takePath('likeComment', 'You liked a comment that encourages the creator to keep going.');
                return;
            }
            record(comment.liked ? 'Liked a comment' : 'Removed a comment like', comment.liked
                ? 'You liked a comment in the feed.'
                : 'You removed your like from the comment.');
            commentsPanel(replyTo);
        }, 'cb-comment-action', 'likeComment');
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
    if (adventure[current].paths.deleteActivity) {
        body.append(button('Remove my earlier likes, comments, and reposts', () => {
            ['day13', 'day20'].forEach((scene) => {
                states[scene].liked = false;
                states[scene].reposted = false;
                states[scene].comments = states[scene].comments.filter((comment) => !comment.own);
            });
            updateCounts();
            takePath('deleteActivity', 'You removed your own likes, comments, and reposts. Other people may still have copies.');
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
