'use strict';

class CtfWorld {
    constructor(canvas, status) {
        this.canvas = canvas;
        this.status = status;
        this.message = document.getElementById('chatMessage');
        this.chatterBubbles = new Map();
        this.ctx = canvas.getContext('2d');
        this.keys = new Set();
        this.held = new Map();
        this.paused = false;
        this.replyPaused = false;
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.walls = [
            { x: 7, z: 5, w: 1.5, d: 3, h: 1.5 },
            { x: 15.5, z: 10, w: 1.5, d: 3, h: 1.5 },
            { x: 11, z: 3, w: 2, d: 1.3, h: 1 },
            { x: 11, z: 14, w: 2, d: 1.3, h: 1 }
        ];
        this.navigation = this.buildNavigation();
        this.reset();
        if (!this.ctx) {
            this.status.textContent = 'The visual arena is unavailable in this browser. You can still play every story choice below.';
            return;
        }
        this.bindControls();
        new ResizeObserver(() => this.resize()).observe(canvas);
        document.addEventListener('visibilitychange', () => {
            this.stop();
            this.lastFrame = 0;
        });
        window.addEventListener('blur', () => this.stop());
        this.resize();
        this.lastFrame = 0;
        requestAnimationFrame((time) => this.frame(time));
    }

    reset() {
        this.clearChatter();
        this.player = { x: 3, z: 9, name: 'YOU', team: 'blue', jail: 0, storyJail: false, vx: 0, vz: 0, protectedUntil: 1.5 };
        this.bots = [
            { x: 18, z: 7, name: 'Bluemymind', team: 'red', jail: 0 },
            { x: 18, z: 12, name: 'SammyP', team: 'red', jail: 0 },
            { x: 5, z: 7, name: 'frizzB67', team: 'blue', jail: 0 },
            { x: 20, z: 6, name: 'Redline', team: 'red', jail: 0 },
            { x: 17, z: 12, name: 'PixelRush', team: 'red', jail: 0 }
        ];
        this.scores = { blue: 0, red: 0 };
        this.carrying = false;
        this.teamCarrier = null;
        this.ignoredJail = null;
        this.blueStolen = false;
        this.blockedNames = new Set();
        this.teamMode = false;
        this.paused = false;
        this.replyPaused = false;
        this.guided = false;
        this.storyStage = 'firstRound';
        this.transition = null;
        this.jailRemaining = 0;
        this.noticeUntil = 0;
        this.clock = 0;
        this.speaker = null;
        this.stop();
        document.getElementById('blueScore').textContent = '0';
        document.getElementById('redScore').textContent = '0';
    }

    stop() {
        this.keys.clear();
        this.held.clear();
    }

    setReplyPaused(value) {
        if (value || this.replyPaused) this.stop();
        this.replyPaused = value;
        this.canvas.parentElement.dataset.replyPaused = String(value);
        document.querySelectorAll('[data-move]').forEach((button) => {
            button.disabled = this.paused || value || Boolean(this.transition?.locked) || this.player.jail > 0;
        });
    }

    setSpeaker(who) {
        this.speaker = null;
        if (who && who !== 'Server') {
            this.speaker = who === 'You' ? this.player : this.bots.find((bot) => bot.name === who);
            if (!this.speaker) throw new Error(`Unknown arena speaker: ${who}`);
        }
        this.message.dataset.team = this.speaker ? this.speaker.team : '';
        this.positionMessage();
    }

    positionMessage() {
        for (const [actor, bubble] of this.chatterBubbles) {
            if (this.clock >= bubble.until || this.blockedNames.has(actor.name)) {
                bubble.element.remove();
                this.chatterBubbles.delete(actor);
                continue;
            }
            this.positionBubble(bubble.element, actor);
        }
        this.message.style.visibility = this.chatterBubbles.has(this.speaker) ? 'hidden' : '';
        if (!this.message.hidden) this.positionBubble(this.message, this.speaker);
    }

    clearChatter() {
        this.chatterBubbles.forEach((bubble) => bubble.element.remove());
        this.chatterBubbles.clear();
        this.message.style.visibility = '';
    }

    showChatter(who, text) {
        const actor = this.activeBots().find((bot) => bot.name === who);
        if (!actor) throw new Error(`Unknown active chat sender: ${who}`);
        if (this.blockedNames.has(who)) return;
        this.chatterBubbles.get(actor)?.element.remove();
        const element = document.createElement('div');
        element.className = 'ctf-message ctf-chatter-message';
        element.dataset.who = who;
        element.dataset.team = actor.team;
        element.setAttribute('role', 'status');
        const label = document.createElement('strong');
        label.textContent = `@${who}`;
        const body = document.createElement('span');
        body.textContent = text;
        body.tabIndex = 0;
        element.append(label, body);
        this.canvas.parentElement.append(element);
        this.chatterBubbles.set(actor, { element, until: this.clock + 3 });
        this.positionMessage();
    }

    positionBubble(message, speaker) {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;
        const reserved = 16;
        const bottom = height - reserved;
        message.style.setProperty('--message-room', `${Math.max(24, Math.min(110, height - 70))}px`);
        const point = this.ctx && speaker ? this.project(speaker.x, speaker.z, 3.1) :
            { x: width / 2, y: message.offsetHeight + 48 };
        const half = message.offsetWidth / 2;
        const center = Math.max(half + 10, Math.min(width - half - 10, point.x));
        const top = Math.min(bottom, Math.max(message.offsetHeight + 8, point.y));
        message.style.left = `${center}px`;
        message.style.top = `${top}px`;
        const tail = Math.max(16, Math.min(message.offsetWidth - 16, point.x - center + half));
        message.style.setProperty('--tail-x', `${tail}px`);
    }

    bindControls() {
        const mapping = { w: 'up', arrowup: 'up', a: 'left', arrowleft: 'left', s: 'down', arrowdown: 'down', d: 'right', arrowright: 'right' };
        document.addEventListener('keydown', (event) => {
            const target = event.target;
            if (event.ctrlKey || event.altKey || event.metaKey || target.closest('input, textarea, select, dialog, details, #context, .ctf-message, #chatHistory, [contenteditable="true"]')) return;
            if (this.paused || this.replyPaused || this.transition?.locked || document.querySelector('dialog[open]')) return;
            const direction = mapping[event.key.toLowerCase()];
            if (direction) {
                event.preventDefault();
                this.keys.add(direction);
            }
            if (event.code === 'Space' && target === this.canvas) {
                event.preventDefault();
                const friend = this.activeBots().find((bot) =>
                    bot.team === 'blue' && bot.jail > 0 && Math.hypot(bot.x - this.player.x, bot.z - this.player.z) < 2);
                if (friend && this.player.jail <= 0) {
                    this.respawn(friend);
                    this.notice('Teammate rescued. Nice teamwork!');
                }
            }
        });
        document.addEventListener('keyup', (event) => {
            const direction = mapping[event.key.toLowerCase()];
            if (direction) this.keys.delete(direction);
        });
        document.querySelectorAll('[data-move]').forEach((button) => {
            button.addEventListener('pointerdown', (event) => {
                if (this.paused || this.replyPaused || this.transition?.locked || document.querySelector('dialog[open]')) return;
                event.preventDefault();
                button.setPointerCapture(event.pointerId);
                this.held.set(event.pointerId, button.dataset.move);
            });
            const release = (event) => this.held.delete(event.pointerId);
            button.addEventListener('pointerup', release);
            button.addEventListener('pointercancel', release);
            button.addEventListener('lostpointercapture', release);
        });
    }

    setMode(mode) {
        this.clearChatter();
        this.teamMode = mode === 'team';
        const opponent = this.bots[0];
        opponent.team = this.teamMode ? 'blue' : 'red';
        this.carrying = false;
        this.blueStolen = false;
        this.jailRemaining = 0;
        [this.player, ...this.bots].forEach((actor) => this.respawn(actor));
        this.scores = { blue: 0, red: 0 };
        this.updateScoreboard();
        document.getElementById('mode').textContent = this.teamMode ? '3 v 3' : '1 v 1';
    }

    updateScoreboard() {
        document.getElementById('blueScore').textContent = String(this.scores.blue);
        document.getElementById('redScore').textContent = String(this.scores.red);
    }

    openStory(scene) {
        this.guided = true;
        this.storyStage = scene.stage;
        this.setMode(scene.mode);
        this.scores.red = 1;
        this.updateScoreboard();
        this.notice(this.ctx ? 'Red won the first round.' : 'The visual arena is unavailable. You can still follow the story and choose every response.');
    }

    blockPlayers(single) {
        const names = single ? ['SammyP'] : this.teamMode
            ? ['Bluemymind', 'frizzB67', 'SammyP']
            : ['Bluemymind', 'SammyP'];
        names.forEach((name) => this.blockedNames.add(name));
    }

    playScene(scene, ready, progress) {
        if (this.transition) throw new Error('A Capture the Flag event is already in progress.');
        if (scene.mode) this.setMode(scene.mode);
        if (scene.stage === 'newDay') this.blockedNames.clear();
        const phases = this.scenePhases(scene.stage);
        if (!this.ctx) {
            phases.forEach((phase) => phase.finish?.());
            ready();
            return;
        }
        this.transition = { phases, index: 0, elapsed: 0, ready, progress, locked: phases.some((phase) => phase.targets?.You) };
        this.setReplyPaused(false);
    }

    scenePhases(stage) {
        if (stage === 'chat') {
            return [{ duration: 10, notice: 'Keep playing while you read the chat.' }];
        }
        if (stage === 'release' || (stage === 'humor' && this.player.jail > 0)) {
            return this.releasePhases(stage);
        }
        if (stage === 'ambush' || stage === 'firstAmbush') return this.ambushPhases(stage === 'firstAmbush');
        if (stage === 'otherWay') return this.otherWayPhases();
        if (stage === 'jail') return this.jailPhases();
        if (stage === 'duel') return this.duelPhases();
        if (stage === 'newDay') return this.newDayPhases();
        return [{ duration: 12, finish: () => {
            if (stage) this.storyStage = stage;
        } }];
    }

    releasePhases(stage) {
        let duration = 0;
        if (this.player.jail > 0) {
            duration = this.player.shortJail ? this.jailRemaining : Math.max(12, this.jailRemaining);
        }
        return [
            {
                duration,
                notice: 'Waiting for the jail timer. Your teammates are not coming to rescue you.',
                finish: () => {
                    if (this.player.jail > 0) this.respawn(this.player);
                    this.jailRemaining = 0;
                    this.storyStage = stage;
                }
            },
            {
                duration: 3,
                notice: 'You are back in blue territory.',
                targets: { Bluemymind: { x: 5, z: 7 }, frizzB67: { x: 5, z: 11 } }
            }
        ];
    }

    jailPhases() {
        return [{
            duration: 0,
            capture: 'You',
            jailSeconds: 15,
            notice: 'Red is closing in. Your blue teammates keep playing.',
            targets: {
                You: { x: 16, z: 8 },
                Bluemymind: { x: 7, z: 4 }, frizzB67: { x: 7, z: 12 },
                SammyP: { x: 16.7, z: 8 }, Redline: { x: 17, z: 7 }, PixelRush: { x: 17, z: 9 }
            },
            finish: () => {
                this.storyStage = 'jail';
                this.sendToJail(this.player);
            }
        }];
    }

    duelPhases() {
        return [
            {
                duration: 0, notice: '@Bluemymind takes your flag.',
                targets: { Bluemymind: { x: 3, z: 9, radius: 1 } },
                finish: () => { this.blueStolen = true; }
            },
            {
                duration: 0, notice: '@Bluemymind returns to red base.',
                targets: { Bluemymind: { x: 21, z: 9, radius: 1 } },
                finish: () => {
                    this.scores.red++;
                    this.blueStolen = false;
                    this.storyStage = 'duel';
                    this.updateScoreboard();
                }
            }
        ];
    }

    newDayPhases() {
        return [
            {
                duration: 6, notice: 'A new day. Your blue team reaches the red flag.',
                targets: {
                    You: { x: 21, z: 9 },
                    Bluemymind: { x: 21, z: 6 }, frizzB67: { x: 21, z: 12 },
                    SammyP: { x: 15, z: 2 }, Redline: { x: 17, z: 3 }, PixelRush: { x: 19, z: 4 }
                },
                finish: () => { this.carrying = true; }
            },
            {
                duration: 6, notice: 'Bring the flag back to blue base.',
                targets: {
                    You: { x: 3, z: 9 },
                    Bluemymind: { x: 4, z: 6 }, frizzB67: { x: 4, z: 12 },
                    SammyP: { x: 21, z: 6 }, Redline: { x: 21, z: 9 }, PixelRush: { x: 21, z: 12 }
                },
                finish: () => {
                    this.carrying = false;
                    this.scores.blue = 1;
                    this.storyStage = 'team';
                    this.updateScoreboard();
                }
            }
        ];
    }

    ambushPhases(single) {
        return [
            {
                duration: 7, notice: 'Follow your blue teammate through the woods.',
                targets: {
                    You: { x: 14.5, z: 4 },
                    Bluemymind: { x: 15, z: 3 }, frizzB67: single ? { x: 8, z: 12 } : { x: 15, z: 5 },
                    SammyP: { x: 20, z: 3 }, Redline: { x: 21, z: 5 }, PixelRush: { x: 22, z: 7 }
                }
            },
            {
                duration: 6, notice: 'Red players surround you. Your teammates move away.',
                capture: 'You',
                targets: {
                    You: { x: 14.5, z: 4 },
                    Bluemymind: { x: 6, z: 3 }, frizzB67: { x: 6, z: 5 },
                    SammyP: { x: 15.2, z: 4 }, Redline: { x: 14.5, z: 5 }, PixelRush: { x: 15.5, z: 3 }
                },
                finish: () => {
                    this.storyStage = 'jail';
                    this.sendToJail(this.player);
                }
            }
        ];
    }

    otherWayPhases() {
        return [
            {
                duration: 6, notice: 'You go the other way instead of following your teammates.',
                targets: {
                    You: { x: 6, z: 11 },
                    Bluemymind: { x: 14.5, z: 4 }, frizzB67: { x: 14, z: 6 },
                    SammyP: { x: 17, z: 4 }, Redline: { x: 18, z: 5 }, PixelRush: { x: 19, z: 6 }
                }
            },
            {
                duration: 6, notice: 'Red comes from the woods while your blue teammates watch.',
                targets: {
                    You: { x: 6, z: 11 },
                    Bluemymind: { x: 9, z: 9 }, frizzB67: { x: 10, z: 12 },
                    SammyP: { x: 7, z: 11 }, Redline: { x: 7, z: 12.5 }, PixelRush: { x: 8.5, z: 10 }
                },
                finish: () => { this.storyStage = 'surrounded'; }
            }
        ];
    }

    moveGuidedActor(actor, target, dt) {
        if (actor.jail > 0) return;
        if (!this.canMove(target.x, target.z)) target = this.nearestNode(target);
        const remaining = Math.hypot(target.x - actor.x, target.z - actor.z) - (target.radius || 0);
        if (remaining <= 0) {
            actor.vx = 0;
            actor.vz = 0;
            return;
        }
        const threats = !this.teamMode && actor !== this.player
            ? this.taggingThreats(actor, this.activeBots())
            : [];
        if (!actor.route || this.clock >= actor.nextPlan) {
            actor.route = this.findRoute(actor, target, threats);
            const delay = this.isStoryRival(actor) ? .06 : .15;
            actor.nextPlan = this.clock + (actor === this.player ? .4 : delay);
        }
        while (actor.route.length > 1 && this.clearPath(actor, actor.route[1]) &&
            this.routeDanger(actor, actor.route[1], threats) < .5) actor.route.shift();
        while (actor.route.length && Math.hypot(actor.route[0].x - actor.x, actor.route[0].z - actor.z) < .1) actor.route.shift();
        const next = actor.route[0];
        if (!next) {
            actor.vx = 0;
            actor.vz = 0;
            return;
        }
        const distance = Math.hypot(next.x - actor.x, next.z - actor.z);
        const runner = this.activeBots().find((bot) => bot.team === 'red');
        const speed = actor === this.player ? 3 : this.botSpeed(actor, runner);
        const step = Math.min(distance, remaining, speed * dt);
        const x = actor.x;
        const z = actor.z;
        const evade = this.isStoryRival(actor) && this.player.jail <= 0 && remaining > 2 &&
            Math.hypot(actor.x - this.player.x, actor.z - this.player.z) < 3;
        const direction = evade
            ? this.steerBot(actor, next, speed, threats, this.activeBots())
            : { x: (next.x - x) / distance, z: (next.z - z) / distance };
        this.move(actor, direction.x * step, direction.z * step);
        actor.vx = dt > 0 ? (actor.x - x) / dt : 0;
        actor.vz = dt > 0 ? (actor.z - z) / dt : 0;
    }

    patrolTarget(bot) {
        if (this.storyStage === 'surrounded') return { x: bot.x, z: bot.z };
        if (bot.team === 'blue') {
            const waving = this.storyStage === 'release';
            return { x: waving ? 5 : 8, z: bot.name === 'Bluemymind' ? 5 : 12 };
        }
        let lane = 18;
        if (bot.name === 'Redline') lane = 19;
        if (bot.name === 'PixelRush') lane = 15;
        const points = this.teamMode
            ? [{ x: lane, z: 4.5 }, { x: lane, z: 13.5 }]
            : [{ x: 20, z: 5 }, { x: 20, z: 13 }, { x: 14, z: 13 }, { x: 14, z: 5 }];
        bot.patrolIndex = bot.patrolIndex || 0;
        const target = points[bot.patrolIndex];
        if (Math.hypot(target.x - bot.x, target.z - bot.z) < .5) {
            bot.patrolIndex = (bot.patrolIndex + 1) % points.length;
        }
        return points[bot.patrolIndex];
    }

    updateStory(dt) {
        this.clock += dt;
        if (this.player.jail > 0) this.jailRemaining = Math.max(0, this.jailRemaining - dt);
        if (this.player.shortJail && this.jailRemaining <= 0) this.respawn(this.player);
        const transition = this.transition;
        const phase = transition?.phases[transition.index];
        const bots = this.activeBots();
        const runner = bots.find((bot) => bot.team === 'red');
        const actors = [this.player, ...bots];
        for (const actor of actors) {
            if (actor.jail <= 0 || actor.storyJail) continue;
            actor.jail -= dt;
            if (actor.jail <= 0) this.respawn(actor);
        }
        for (const actor of actors) {
            const name = actor === this.player ? 'You' : actor.name;
            const target = phase?.targets?.[name];
            if (this.ignoredJail && actor !== this.player && !phase?.capture) {
                this.moveGuidedActor(actor, this.ignoredJailTarget(actor), dt);
            } else if (target) this.moveGuidedActor(actor, target, dt);
            else if (actor === this.player) this.updatePlayer(dt);
            else if (this.storyStage === 'surrounded' || this.storyStage === 'release') {
                this.moveGuidedActor(actor, this.patrolTarget(actor), dt);
            } else this.moveBot(actor, bots, runner, dt);
        }
        this.resolveTags(bots);
        this.updateIgnoredJail();
        if (!transition) return;
        transition.elapsed += dt;
        transition.progress?.(transition.elapsed);
        const captured = phase.jailSeconds === 15 && this.player.storyJail;
        const arrived = captured || actors.every((actor) => {
            if (actor.storyJail && phase.capture === 'You') return true;
            const target = phase.targets?.[actor === this.player ? 'You' : actor.name];
            return !target || Math.hypot(actor.x - target.x, actor.z - target.z) < (target.radius || .2) + .001;
        });
        const remaining = this.player.storyJail ? this.jailRemaining : this.player.jail;
        const jail = this.player.jail > 0 ? ` Jail: ${Math.ceil(remaining)} seconds remaining.` : '';
        this.status.textContent = `${phase.notice || 'Keep playing. Continue when the next part is ready.'}${jail}`;
        if (transition.elapsed < phase.duration || !arrived) return;
        phase.finish?.();
        transition.index++;
        transition.elapsed = 0;
        actors.forEach((actor) => { actor.route = null; });
        if (transition.index < transition.phases.length) return;
        this.transition = null;
        transition.ready();
    }

    ignoredJailTarget(actor) {
        const run = this.ignoredJail;
        if (actor === run.carrier) {
            const route = [
                { x: 10, z: 4 }, { x: 21, z: 4 }, { x: 21, z: 9 },
                { x: 10, z: 9 }, { x: 3, z: 9 }
            ];
            return route[run.step];
        }
        if (actor.team === 'blue') {
            const points = [
                { x: 14, z: 12 }, { x: 22, z: 12 },
                { x: 22, z: 13 }, { x: 14, z: 13 }
            ];
            actor.patrolIndex %= points.length;
            const target = points[actor.patrolIndex];
            if (Math.hypot(actor.x - target.x, actor.z - target.z) < .5) {
                actor.patrolIndex = (actor.patrolIndex + 1) % points.length;
            }
            return points[actor.patrolIndex];
        }
        const lane = this.bots.indexOf(actor) * .8;
        return {
            x: Math.max(17, Math.min(22, run.carrier.x + 4 + lane)),
            z: Math.max(2, Math.min(6, run.carrier.z - 3 - lane))
        };
    }

    updateIgnoredJail() {
        const run = this.ignoredJail;
        if (!run || run.carrier.jail > 0) return;
        const target = this.ignoredJailTarget(run.carrier);
        if (Math.hypot(run.carrier.x - target.x, run.carrier.z - target.z) >= .6) return;
        run.step++;
        if (run.step === 3) this.teamCarrier = run.carrier;
        if (run.step < 5) return;
        this.scores.blue++;
        this.teamCarrier = null;
        run.step = 0;
        this.updateScoreboard();
    }

    notice(text) {
        this.status.textContent = text;
        this.noticeUntil = this.clock + 5;
    }

    resize() {
        const bounds = this.canvas.getBoundingClientRect();
        this.width = bounds.width;
        this.height = bounds.height;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.round(this.width * ratio);
        this.canvas.height = Math.round(this.height * ratio);
        this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        this.tile = Math.max(0, Math.min(this.width / 45, (this.height - 65) / 25)) * 1.8;
        this.followPlayer();
        this.positionMessage();
    }

    followPlayer() {
        this.originX = this.width / 2 - (this.player.x - this.player.z) * this.tile;
        this.originY = this.height * .6 - (this.player.x + this.player.z) * this.tile * .5;
    }

    project(x, z, y = 0) {
        return { x: this.originX + (x - z) * this.tile, y: this.originY + (x + z) * this.tile * .5 - y * this.tile };
    }

    polygon(points, color, stroke = '') {
        const ctx = this.ctx;
        ctx.beginPath();
        points.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
        });
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    }

    box(x, z, w, d, h, colors, bottom = 0) {
        const p = (a, b, y) => this.project(a, b, y);
        this.polygon([p(x, z + d, bottom), p(x + w, z + d, bottom), p(x + w, z + d, bottom + h), p(x, z + d, bottom + h)], colors[1]);
        this.polygon([p(x + w, z, bottom), p(x + w, z + d, bottom), p(x + w, z + d, bottom + h), p(x + w, z, bottom + h)], colors[2]);
        this.polygon([p(x, z, bottom + h), p(x + w, z, bottom + h), p(x + w, z + d, bottom + h), p(x, z + d, bottom + h)], colors[0]);
    }

    label(text, x, z, y, color = '#173145') {
        const ctx = this.ctx;
        const point = this.project(x, z, y);
        ctx.font = 'bold 11px system-ui';
        const width = ctx.measureText(text).width + 12;
        ctx.fillStyle = color;
        ctx.fillRect(point.x - width / 2, point.y - 13, width, 18);
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.fillText(text, point.x, point.y);
    }

    avatar(actor) {
        const { x, z } = actor;
        const moving = !this.reducedMotion.matches && !this.paused && !this.replyPaused && actor.jail <= 0 && Math.hypot(actor.vx || 0, actor.vz || 0) > .1;
        const stride = moving ? Math.sin(this.clock * 10 + x) * .16 : 0;
        const bounce = moving ? Math.abs(Math.sin(this.clock * 10 + x)) * .07 : 0;
        const waving = this.guided && this.storyStage === 'release' && actor !== this.player && actor.team === 'blue';
        const skin = ['#ffdaaa', '#e7ac78', '#c68558'];
        const shirt = actor.team === 'blue'
            ? ['#69caff', '#258dd2', '#1768aa']
            : ['#ffad88', '#ee5b4c', '#ba382f'];
        const shadow = this.project(x, z);
        const ctx = this.ctx;
        ctx.beginPath();
        const shadowSize = Math.max(0, this.tile);
        ctx.ellipse(shadow.x, shadow.y, shadowSize * .55, shadowSize * .23, 0, 0, Math.PI * 2);
        ctx.fillStyle = actor === this.player ? '#f5d65a99' : '#17322555';
        ctx.fill();
        const facing = actor.facing || 'z+';
        const side = facing.startsWith('x');
        const pants = ['#526580', '#35455f', '#26354c'];
        const dark = ['#252b35', '#252b35', '#252b35'];
        const mouth = ['#80533d', '#80533d', '#80533d'];
        if (side) {
            this.box(x - .12 + stride, z - .29, .42, .23, .65 + bounce, pants);
            this.box(x - .12 - stride, z + .06, .42, .23, .65 + bounce, pants);
            this.box(x - .19, z - .37, .48, .74, .8, shirt, .65 + bounce);
            this.box(x - .15 - stride, z - .59, .38, .2, .68, skin, .7 + bounce);
            this.box(x - .15 + stride, z + .39, .38, .2, .68, skin, (waving ? 1.65 : .7) + bounce);
            this.box(x - .22, z - .28, .5, .56, .56, skin, 1.47 + bounce);
            if (facing === 'x+') {
                this.box(x + .285, z - .15, .025, .07, .08, dark, 1.76 + bounce);
                this.box(x + .285, z + .09, .025, .07, .08, dark, 1.76 + bounce);
                this.box(x + .285, z - .08, .025, .18, .035, mouth, 1.63 + bounce);
            }
        } else {
            this.box(x - .29, z - .12 + stride, .23, .42, .65 + bounce, pants);
            this.box(x + .06, z - .12 - stride, .23, .42, .65 + bounce, pants);
            this.box(x - .37, z - .19, .74, .48, .8, shirt, .65 + bounce);
            this.box(x - .59, z - .15 - stride, .2, .38, .68, skin, .7 + bounce);
            this.box(x + .39, z - .15 + stride, .2, .38, .68, skin, (waving ? 1.65 : .7) + bounce);
            this.box(x - .28, z - .22, .56, .5, .56, skin, 1.47 + bounce);
            if (facing === 'z+') {
                this.box(x - .15, z + .285, .07, .025, .08, dark, 1.76 + bounce);
                this.box(x + .09, z + .285, .07, .025, .08, dark, 1.76 + bounce);
                this.box(x - .08, z + .285, .18, .025, .035, mouth, 1.63 + bounce);
            }
        }
        if (actor === this.player) {
            this.box(x - .32, z - .25, .64, .56, .15, ['#ffe397', '#e7b93c', '#af7d25'], 2.03 + bounce);
            [-.24, 0, .24].forEach((offset) => this.box(x + offset - .05, z + .18, .1, .1, .2, ['#fff0ad', '#e7b93c', '#af7d25'], 2.18 + bounce));
        } else {
            this.box(x - .3, z - .24, .6, .54, .12, ['#354455', '#293646', '#1d2834'], 1.99 + bounce);
        }
        const protectedSpawn = actor.protectedUntil > this.clock && actor.jail <= 0;
        const tag = actor.jail > 0 ? ' / JAILED' : protectedSpawn ? ' / SAFE' : '';
        this.label(`${actor.name}${tag}`, x, z, 2.65, actor.team === 'blue' ? '#255d87' : '#8a302b');
        if ((actor === this.player && this.carrying) || actor === this.teamCarrier) {
            this.flag(x + .7, z, '#d45244');
        }
        if (this.blueStolen && actor === this.activeBots().find((bot) => bot.team === 'red')) {
            this.flag(x + .7, z, '#367aaf');
        }
    }

    flag(x, z, color) {
        this.box(x, z, .1, .1, 2.4, ['#fff', '#dfebee', '#9aafb9']);
        this.box(x + .1, z, .85, .08, .55, [color, color, '#6d3034'], 1.8);
    }

    canMove(x, z) {
        return x > .6 && z > .6 && x < 23.4 && z < 17.4 && !this.walls.some((wall) =>
            x > wall.x - .45 && x < wall.x + wall.w + .45 && z > wall.z - .45 && z < wall.z + wall.d + .45);
    }

    move(actor, dx, dz) {
        const startX = actor.x;
        const startZ = actor.z;
        const opponents = [this.player, ...this.activeBots()].filter((other) =>
            other !== actor && other.team !== actor.team && other.jail <= 0);
        const canStand = (x, z) => this.canMove(x, z) && opponents.every((other) =>
            Math.hypot(x - other.x, z - other.z) >= .75);
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / .1));
        for (let i = 0; i < steps; i++) {
            if (canStand(actor.x + dx / steps, actor.z)) actor.x += dx / steps;
            if (canStand(actor.x, actor.z + dz / steps)) actor.z += dz / steps;
        }
        const movedX = actor.x - startX;
        const movedZ = actor.z - startZ;
        if (Math.hypot(movedX, movedZ) > .00001) {
            const difference = Math.abs(movedX) - Math.abs(movedZ);
            const faceX = difference > .00001 || (Math.abs(difference) <= .00001 && movedX > movedZ);
            actor.facing = faceX
                ? (movedX > 0 ? 'x+' : 'x-')
                : (movedZ > 0 ? 'z+' : 'z-');
        }
    }

    clearPath(from, to) {
        const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.z - from.z) * 4));
        for (let i = 0; i <= steps; i++) {
            const progress = i / steps;
            if (!this.canMove(from.x + (to.x - from.x) * progress, from.z + (to.z - from.z) * progress)) return false;
        }
        return true;
    }

    buildNavigation() {
        const nodes = [];
        for (let x = 1; x <= 23; x++) {
            for (let z = 1; z <= 17; z++) {
                if (this.canMove(x, z)) nodes.push({ x, z, neighbors: [] });
            }
        }
        const grid = new Map(nodes.map((node) => [`${node.x},${node.z}`, node]));
        nodes.forEach((node) => {
            for (let dx = -1; dx <= 1; dx++) {
                for (let dz = -1; dz <= 1; dz++) {
                    if (dx === 0 && dz === 0) continue;
                    const neighbor = grid.get(`${node.x + dx},${node.z + dz}`);
                    if (neighbor && this.clearPath(node, neighbor)) node.neighbors.push(neighbor);
                }
            }
        });
        return nodes;
    }

    nearestNode(point) {
        let nearest;
        let distance = Infinity;
        const onGround = this.canMove(point.x, point.z);
        this.navigation.forEach((node) => {
            const next = Math.hypot(node.x - point.x, node.z - point.z);
            if (next < distance && (!onGround || this.clearPath(point, node))) {
                nearest = node;
                distance = next;
            }
        });
        if (!nearest) throw new Error('No navigable ground near an arena actor.');
        return nearest;
    }

    dangerAt(point, threats) {
        if (point.x >= 12) return 0;
        return threats.reduce((risk, threat) => {
            if (threat.actor.x >= 12 && threat.future.x >= 12) return risk;
            const distance = Math.min(
                Math.hypot(point.x - threat.actor.x, point.z - threat.actor.z),
                Math.hypot(point.x - threat.future.x, point.z - threat.future.z)
            );
            return risk + Math.max(0, 3.8 - distance) ** 2;
        }, 0);
    }

    routeDanger(from, to, threats) {
        if (!threats.length) return 0;
        const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.z - from.z) * 2));
        let risk = 0;
        for (let i = 0; i <= steps; i++) {
            const point = { x: from.x + (to.x - from.x) * i / steps, z: from.z + (to.z - from.z) * i / steps };
            risk = Math.max(risk, this.dangerAt(point, threats));
        }
        return risk;
    }

    findRoute(from, to, threats = []) {
        if (this.clearPath(from, to) && this.routeDanger(from, to, threats) < .5) return [to];
        const start = this.nearestNode(from);
        const goal = this.nearestNode(to);
        const open = [start];
        const parents = new Map([[start, null]]);
        const costs = new Map([[start, 0]]);
        const estimates = new Map([[start, Math.hypot(start.x - goal.x, start.z - goal.z)]]);
        const closed = new Set();
        while (open.length) {
            open.sort((a, b) => estimates.get(b) - estimates.get(a));
            const node = open.pop();
            if (node === goal) break;
            closed.add(node);
            node.neighbors.forEach((neighbor) => {
                if (closed.has(neighbor)) return;
                const distance = Math.hypot(neighbor.x - node.x, neighbor.z - node.z);
                const cost = costs.get(node) + distance * (1 + this.dangerAt(neighbor, threats));
                if (costs.has(neighbor) && cost >= costs.get(neighbor)) return;
                if (!costs.has(neighbor)) open.push(neighbor);
                parents.set(neighbor, node);
                costs.set(neighbor, cost);
                estimates.set(neighbor, cost + Math.hypot(neighbor.x - goal.x, neighbor.z - goal.z));
            });
        }
        if (!parents.has(goal)) throw new Error('The arena navigation graph is disconnected.');
        const route = [to];
        for (let node = goal; node; node = parents.get(node)) route.push(node);
        route.reverse();
        // Replanning must not send an actor back to its starting grid node.
        if (route.length > 1 && this.clearPath(from, route[1])) route.shift();
        return route;
    }

    prediction(actor, seconds = .4) {
        let point = { x: actor.x, z: actor.z };
        const steps = Math.max(1, Math.ceil(seconds * 10));
        for (let i = 1; i <= steps; i++) {
            const next = {
                x: Math.max(1, Math.min(23, actor.x + (actor.vx || 0) * seconds * i / steps)),
                z: Math.max(1, Math.min(17, actor.z + (actor.vz || 0) * seconds * i / steps))
            };
            if (!this.clearPath(point, next)) break;
            point = next;
        }
        return point;
    }

    isStoryRival(actor) {
        return this.guided && !this.teamMode && actor === this.bots[0];
    }

    botSpeed(bot, runner) {
        if (this.isStoryRival(bot)) return this.blueStolen ? 8.5 : 9.5;
        if (bot === runner && this.blueStolen) return 5.4;
        if (bot.team === 'blue') return 6;
        return this.teamMode ? 6.2 : 6.4;
    }

    interceptTarget(bot, actor, runner) {
        const speed = this.botSpeed(bot, runner);
        const dx = actor.x - bot.x;
        const dz = actor.z - bot.z;
        const vx = actor.vx || 0;
        const vz = actor.vz || 0;
        const a = vx * vx + vz * vz - speed * speed;
        const b = 2 * (dx * vx + dz * vz);
        const c = dx * dx + dz * dz;
        let seconds = Math.sqrt(c) / speed;
        if (Math.abs(a) < .001) {
            if (b < -.001) seconds = -c / b;
        } else {
            const discriminant = b * b - 4 * a * c;
            if (discriminant >= 0) {
                const roots = [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
                const future = roots.filter((time) => time >= 0);
                if (future.length) seconds = Math.min(...future);
            }
        }
        const target = this.prediction(actor, Math.max(.12, Math.min(2, seconds)));
        target.x = Math.max(12.2, target.x);
        return target;
    }

    botTarget(bot, bots, runner) {
        const blue = [this.player, ...bots.filter((actor) => actor.team === 'blue')];
        const red = bots.filter((actor) => actor.team === 'red');
        const intruders = (bot.team === 'red' ? blue : red).filter((actor) =>
            actor.jail <= 0 && (bot.team === 'red' ? actor.x > 12 : actor.x < 12));
        intruders.sort((a, b) => {
            if (bot.team === 'red') {
                if (this.carrying && a === this.player) return -1;
                if (this.carrying && b === this.player) return 1;
                return Math.hypot(a.x - 21, a.z - 9) - Math.hypot(b.x - 21, b.z - 9);
            }
            return Math.hypot(a.x - bot.x, a.z - bot.z) - Math.hypot(b.x - bot.x, b.z - bot.z);
        });
        if (bot === runner) {
            if (this.blueStolen) return { x: 21, z: 9 };
            const threat = intruders[0];
            if (threat && (!this.teamMode || (this.carrying && bot.x > 12))) {
                return this.interceptTarget(bot, threat, runner);
            }
            if (!this.teamMode && this.player.jail <= 0 && this.player.x > 10.5) {
                return this.interceptTarget(bot, this.player, runner);
            }
            if (this.guided) return this.patrolTarget(bot);
            return { x: 3, z: 9 };
        }
        if (bot.team === 'red') {
            if (intruders.length) {
                const threat = intruders[0];
                const defenders = red.filter((actor) => actor !== runner && actor.jail <= 0);
                defenders.sort((a, b) => Math.hypot(a.x - threat.x, a.z - threat.z) - Math.hypot(b.x - threat.x, b.z - threat.z));
                let chaser = defenders.find((actor) => actor.mark === threat && actor.markUntil > this.clock);
                if (!chaser) {
                    chaser = defenders[0];
                    chaser.mark = threat;
                    chaser.markUntil = this.clock + .8;
                }
                if (bot === chaser) return this.interceptTarget(bot, threat, runner);
                const other = intruders[1];
                if (other && !this.carrying) return this.interceptTarget(bot, other, runner);
                const target = this.prediction(threat, .75);
                return {
                    x: Math.max(12.4, Math.min(18, target.x - 2.5)),
                    z: target.z + (9 - target.z) * .3
                };
            }
            return this.patrolTarget(bot);
        }
        if (intruders.length) return this.prediction(intruders[0], .25);
        if (this.player.jail > 0) {
            if (this.guided) return this.patrolTarget(bot);
            return { x: this.player.x, z: this.player.z };
        }
        if (bot.name === 'Bluemymind') return { x: this.player.x, z: Math.max(1, this.player.z - 2) };
        return { x: 7, z: 9 + Math.sin(this.clock * .4) * 4 };
    }

    taggingThreats(bot, bots) {
        if (bot.team !== 'red') return [];
        return [this.player, ...bots.filter((actor) => actor.team === 'blue')]
            .filter((actor) => actor.jail <= 0)
            .map((actor) => ({ actor, future: this.prediction(actor, .6) }));
    }

    steerBot(bot, target, speed, threats, bots) {
        const distance = Math.hypot(target.x - bot.x, target.z - bot.z);
        const heading = Math.atan2(target.z - bot.z, target.x - bot.x);
        const allies = bots.filter((actor) => actor !== bot && actor.team === bot.team && actor.jail <= 0);
        let direction = { x: 0, z: 0 };
        let best = -Infinity;
        for (const turn of [0, .35, -.35, .7, -.7, 1.15, -1.15, 1.8, -1.8, Math.PI]) {
            const dx = Math.cos(heading + turn);
            const dz = Math.sin(heading + turn);
            const travel = Math.min(distance, speed * .3);
            const end = { x: bot.x + dx * travel, z: bot.z + dz * travel };
            if (!this.clearPath(bot, end)) continue;
            let score = (distance - Math.hypot(target.x - end.x, target.z - end.z)) * 3;
            score += (dx * (bot.vx || 0) + dz * (bot.vz || 0)) * .08;
            for (const seconds of [.15, .35, .6]) {
                const step = Math.min(distance, speed * seconds);
                const point = { x: bot.x + dx * step, z: bot.z + dz * step };
                if (point.x >= 12) continue;
                threats.forEach((threat) => {
                    const enemy = {
                        x: threat.actor.x + (threat.future.x - threat.actor.x) * seconds / .6,
                        z: threat.actor.z + (threat.future.z - threat.actor.z) * seconds / .6
                    };
                    if (enemy.x >= 12) return;
                    const gap = Math.hypot(point.x - enemy.x, point.z - enemy.z);
                    score -= Math.max(0, 2.2 - gap) ** 2 * 8;
                    if (gap < 1.05) score -= 80;
                });
            }
            if (bot.x >= 12 && target.x >= 12 && end.x < 12.1) score -= 20;
            allies.forEach((ally) => {
                score -= Math.max(0, 1.4 - Math.hypot(end.x - ally.x, end.z - ally.z)) * 2;
            });
            if (score <= best) continue;
            best = score;
            direction = { x: dx, z: dz };
        }
        return direction;
    }

    moveBot(bot, bots, runner, dt) {
        if (bot.jail > 0) return;
        const threats = this.taggingThreats(bot, bots);
        const destination = bot.route?.[bot.route.length - 1];
        if (!destination || this.clock >= bot.nextPlan ||
            Math.hypot(destination.x - bot.x, destination.z - bot.z) < .5) {
            let target = this.botTarget(bot, bots, runner);
            if (!this.canMove(target.x, target.z)) target = this.nearestNode(target);
            bot.route = this.findRoute(bot, { x: target.x, z: target.z }, threats);
            const nearby = [this.player, ...bots].some((actor) => actor.team !== bot.team &&
                actor.jail <= 0 && Math.hypot(actor.x - bot.x, actor.z - bot.z) < 4);
            bot.nextPlan = this.clock + (nearby ? .1 : .25 + this.bots.indexOf(bot) * .02);
        }
        while (bot.route.length > 1 && this.clearPath(bot, bot.route[1]) &&
            this.routeDanger(bot, bot.route[1], threats) < .5) bot.route.shift();
        while (bot.route.length && Math.hypot(bot.route[0].x - bot.x, bot.route[0].z - bot.z) < .12) bot.route.shift();
        const target = bot.route[0];
        if (!target) {
            bot.vx = 0;
            bot.vz = 0;
            return;
        }
        const distance = Math.hypot(target.x - bot.x, target.z - bot.z);
        const speed = this.botSpeed(bot, runner);
        const step = Math.min(distance, speed * dt);
        const x = bot.x;
        const z = bot.z;
        const direction = bot.team === 'red' ? this.steerBot(bot, target, speed, threats, bots) :
            { x: (target.x - x) / distance, z: (target.z - z) / distance };
        this.move(bot, direction.x * step, direction.z * step);
        bot.vx = dt > 0 ? (bot.x - x) / dt : 0;
        bot.vz = dt > 0 ? (bot.z - z) / dt : 0;
    }

    sendToJail(actor) {
        if (actor.jail > 0) return;
        const phase = this.transition?.phases[this.transition.index];
        actor.storyJail = this.guided && actor === this.player && phase?.capture === 'You';
        actor.shortJail = actor.storyJail && phase.jailSeconds === 15;
        actor.jail = actor.storyJail ? (phase.jailSeconds || 120) : 4;
        if (actor === this.player) this.jailRemaining = actor.storyJail ? actor.jail : 0;
        if (actor.shortJail) {
            this.ignoredJail = { carrier: this.bots[0], step: 0 };
            this.bots.forEach((bot) => { bot.patrolIndex = 0; bot.route = null; });
        }
        if (this.ignoredJail?.carrier === actor) {
            this.teamCarrier = null;
            this.ignoredJail.step = 0;
        }
        actor.x = actor === this.player || actor.team === 'blue' ? 19 : 5;
        actor.z = 15.8;
        if (actor === this.player) this.carrying = false;
        if (actor === this.activeBots().find((bot) => bot.team === 'red')) this.blueStolen = false;
        actor.vx = 0;
        actor.vz = 0;
        actor.route = null;
        actor.mark = null;
        actor.markUntil = 0;
        if (actor === this.player) {
            this.stop();
            this.setReplyPaused(this.replyPaused);
        }
    }

    respawn(actor) {
        const teammates = this.bots.filter((bot) => bot.team === actor.team);
        const lanes = [6, 12, 9];
        actor.x = actor.team === 'blue' ? 3 : 21;
        actor.z = actor === this.player ? 9 : lanes[teammates.indexOf(actor) % lanes.length];
        actor.jail = 0;
        actor.storyJail = false;
        actor.shortJail = false;
        actor.vx = 0;
        actor.vz = 0;
        actor.route = null;
        actor.patrolIndex = 0;
        actor.mark = null;
        actor.markUntil = 0;
        actor.protectedUntil = this.clock + 1.5;
        if (actor === this.player) {
            this.jailRemaining = 0;
            this.ignoredJail = null;
            this.teamCarrier = null;
            this.stop();
            this.setReplyPaused(this.replyPaused);
        }
    }

    activeBots() {
        return this.teamMode ? this.bots : this.bots.slice(0, 1);
    }

    updatePlayer(dt) {
        const player = this.player;
        if (player.jail > 0) return;
        const held = new Set([...this.keys, ...this.held.values()]);
        const horizontal = Number(held.has('right')) - Number(held.has('left'));
        const vertical = Number(held.has('down')) - Number(held.has('up'));
        const dx = horizontal + vertical;
        const dz = vertical - horizontal;
        const length = Math.hypot(dx, dz) || 1;
        const speed = this.carrying ? 4.1 : 5;
        const x = player.x;
        const z = player.z;
        this.move(player, dx / length * dt * speed, dz / length * dt * speed);
        player.vx = dt > 0 ? (player.x - x) / dt : 0;
        player.vz = dt > 0 ? (player.z - z) / dt : 0;
    }

    resolveTags(bots) {
        const blue = [this.player, ...bots.filter((bot) => bot.team === 'blue')];
        const red = bots.filter((bot) => bot.team === 'red');
        blue.forEach((friend) => {
            red.forEach((opponent) => {
                if (friend.jail > 0 || opponent.jail > 0) return;
                if (friend.protectedUntil > this.clock || opponent.protectedUntil > this.clock) return;
                if (Math.hypot(friend.x - opponent.x, friend.z - opponent.z) >= .9) return;
                if (friend.x > 12 && opponent.x > 12) {
                    this.sendToJail(friend);
                    if (friend === this.player) {
                        this.notice(friend.storyJail
                            ? `Tagged! The ${Math.ceil(this.jailRemaining)}-second jail window has started.`
                            : 'Tagged! Auto-respawn in 4 seconds. No story progress lost.');
                    }
                } else if (friend.x < 12 && opponent.x < 12) {
                    // The opening opponent cannot be caught in the source story.
                    if (this.isStoryRival(opponent)) return;
                    this.sendToJail(opponent);
                    if (friend === this.player) this.notice('You tagged a red player in blue territory.');
                }
            });
        });
    }

    updateFlags(runner) {
        const player = this.player;
        if (player.jail <= 0) {
            if (!this.carrying && Math.hypot(player.x - 21, player.z - 9) < 1.1) {
                this.carrying = true;
                this.notice('Red flag collected! You move slower while carrying. Find a way home.');
            }
            if (this.carrying && Math.hypot(player.x - 3, player.z - 9) < 1.2) {
                this.score('blue');
                return;
            }
        }
        if (!runner || runner.jail > 0) return;
        if (!this.blueStolen && Math.hypot(runner.x - 3, runner.z - 9) < 1.1) {
            this.blueStolen = true;
            this.notice('Red stole your flag! Tag the carrier in blue territory to return it.');
        }
        if (this.blueStolen && Math.hypot(runner.x - 21, runner.z - 9) < 1.2) this.score('red');
    }

    score(team) {
        this.scores[team]++;
        document.getElementById(team === 'blue' ? 'blueScore' : 'redScore').textContent = String(this.scores[team]);
        this.carrying = false;
        this.blueStolen = false;
        [this.player, ...this.bots].forEach((actor) => this.respawn(actor));
        this.notice(`${team === 'blue' ? 'BLUE' : 'RED'} WINS THE ROUND! Flag captured. Score updated.`);
        this.canvas.dispatchEvent(new CustomEvent('ctf:round-end', { detail: { winner: team } }));
    }

    update(dt) {
        if (this.guided) {
            this.updateStory(dt);
            return;
        }
        this.clock += dt;
        const player = this.player;
        const bots = this.activeBots();
        const runner = bots.find((bot) => bot.team === 'red');
        for (const actor of [player, ...bots]) {
            if (actor.jail <= 0) continue;
            actor.jail -= dt;
            if (actor.jail <= 0) this.respawn(actor);
        }
        this.updatePlayer(dt);
        bots.forEach((bot) => this.moveBot(bot, bots, runner, dt));
        this.resolveTags(bots);
        bots.forEach((bot) => {
            if (bot.team === 'blue' && player.jail > 0 && Math.hypot(bot.x - player.x, bot.z - player.z) < 1.2) {
                if (bot.jail > 0) return;
                this.respawn(player);
                this.notice('A teammate rescued you. Back to blue base!');
            }
        });
        this.updateFlags(runner);
        if (this.clock > this.noticeUntil) {
            let text = this.carrying ? 'You have the flag! Return to the blue base on the left.' : 'Take the red flag on the right back to the blue base.';
            if (this.blueStolen && !this.carrying) text = 'Red has your flag! Tag the carrier on your side before they get home.';
            if (player.jail > 0) text = `Tagged / respawning in ${Math.ceil(player.jail)} seconds.`;
            if (this.status.textContent !== text) this.status.textContent = text;
        }
    }

    draw() {
        const ctx = this.ctx;
        this.followPlayer();
        ctx.clearRect(0, 0, this.width, this.height);
        const sky = ctx.createLinearGradient(0, 0, 0, this.height);
        sky.addColorStop(0, '#78c9f3');
        sky.addColorStop(1, '#d7f3ff');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.fillStyle = '#ffffff88';
        [[.13, .16], [.73, .12], [.89, .32]].forEach(([x, y]) => {
            const left = this.width * x;
            const top = this.height * y;
            ctx.fillRect(left, top, 54, 12);
            ctx.fillRect(left + 12, top - 8, 29, 8);
        });
        this.box(0, 0, 24, 18, .5, ['#89c968', '#5b9049', '#47753c'], -.5);
        for (let x = 0; x < 24; x++) {
            for (let z = 0; z < 18; z++) {
                const color = x === 11 || x === 12 ? '#d9c89f' : (x + z) % 2 ? '#84c962' : '#8ed36b';
                this.polygon([this.project(x, z), this.project(x + 1, z), this.project(x + 1, z + 1), this.project(x, z + 1)], color);
            }
        }
        this.box(1.7, 7.7, 2.6, 2.6, .12, ['#53bdff', '#258dd2', '#1768aa']);
        this.box(19.7, 7.7, 2.6, 2.6, .12, ['#ff9b7c', '#ee5b4c', '#ba382f']);
        this.box(2, 8, 2, 2, .08, ['#a4e5ff', '#4ab3ee', '#258dd2'], .12);
        this.box(20, 8, 2, 2, .08, ['#ffd0a6', '#ff8871', '#ee5b4c'], .12);
        this.box(3.5, 14.8, 3, 2, .08, ['#a1a7aa', '#6b7278', '#555e67']);
        this.box(17.5, 14.8, 3, 2, .08, ['#a1a7aa', '#6b7278', '#555e67']);
        this.label('BLUE BASE', 3, 6.8, .2, '#255d87');
        this.label('RED BASE', 21, 6.8, .2, '#8a302b');
        const objects = this.walls.map((wall) => ({
            depth: wall.x + wall.z + (wall.w + wall.d) / 2,
            draw: () => {
                this.box(wall.x, wall.z, wall.w, wall.d, wall.h, ['#e5c998', '#bd9668', '#98734f']);
                this.box(wall.x, wall.z, wall.w, wall.d, .12, ['#ffe0a6', '#dbb581', '#b89065'], wall.h);
            }
        }));
        [[2, 2], [4, 3], [20, 2], [22, 4], [9, 16], [14, 16]].forEach(([x, z]) => {
            objects.push({ depth: x + z, draw: () => {
                this.box(x, z, .4, .4, 1.1, ['#ba8b5a', '#8c603c', '#70482e']);
                this.box(x - .5, z - .5, 1.4, 1.4, 1.2, ['#70bb58', '#4d9b4c', '#378041'], 1);
                this.box(x - .32, z - .32, 1.04, 1.04, .55, ['#8bd572', '#61b457', '#48964a'], 2.2);
            } });
        });
        if (!this.carrying && !this.teamCarrier) objects.push({ depth: 30, draw: () => this.flag(21, 9, '#d45244') });
        if (!this.blueStolen) objects.push({ depth: 12, draw: () => this.flag(3, 9, '#367aaf') });
        const actors = new Set([this.player, ...this.activeBots()]);
        if (this.speaker) actors.add(this.speaker);
        actors.forEach((actor) => objects.push({ depth: actor.x + actor.z, draw: () => this.avatar(actor) }));
        objects.sort((a, b) => a.depth - b.depth).forEach((object) => object.draw());
        this.positionMessage();
    }

    frame(time) {
        const elapsed = this.lastFrame ? Math.min((time - this.lastFrame) / 1000, 1) : 0;
        this.lastFrame = time;
        const active = !this.paused && !this.replyPaused && !document.hidden && !document.querySelector('dialog[open]');
        if (active) {
            let remaining = elapsed;
            // Slow frames still need small movement steps for collision checks.
            while (remaining > 0 && !this.paused && !this.replyPaused) {
                const dt = Math.min(remaining, .04);
                this.update(dt);
                remaining -= dt;
            }
        }
        if (!document.hidden) this.draw();
        requestAnimationFrame((next) => this.frame(next));
    }
}
