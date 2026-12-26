'use strict';

const BlockAvatar = (() => {
    const outfits = {
        blue: { shirt: ['#69caff', '#258dd2', '#1768aa'], pants: ['#526580', '#35455f', '#26354c'] },
        red: { shirt: ['#ffad88', '#ee5b4c', '#ba382f'], pants: ['#526580', '#35455f', '#26354c'] },
        hoodie: { shirt: ['#fff0dc', '#dec9b3', '#bea78c'], pants: ['#ad4465', '#800020', '#580019'] },
        banana: { shirt: ['#ffe878', '#e6c349', '#bf962e'], pants: ['#ffe878', '#e6c349', '#bf962e'] },
        disco: { shirt: ['#cbacf6', '#9c6ed5', '#7045a6'], pants: ['#78ced5', '#489da8', '#307783'] },
        dino: { shirt: ['#9fd26e', '#79a84e', '#527d32'], pants: ['#9fd26e', '#79a84e', '#527d32'] },
        tan: { shirt: ['#b8a489', '#8f7e69', '#6f604f'], pants: ['#647286', '#394655', '#2c3744'] }
    };
    const skins = {
        light: ['#ffe2c9', '#e5bea0', '#cba084'],
        warm: ['#ffdaaa', '#e7ac78', '#c68558'],
        tan: ['#dca571', '#bb8253', '#996640'],
        brown: ['#a97450', '#855335', '#683e29'],
        deep: ['#79513b', '#5b3827', '#42271c'],
        zombie: ['#a2bf69', '#78964e', '#607c3e']
    };
    const hairColors = {
        brown: ['#79523c', '#513427', '#33221d'],
        black: ['#4c4654', '#302b38', '#1d1924'],
        blond: ['#ffe2a0', '#d2a351', '#a16e2d'],
        ginger: ['#e7a060', '#b86b36', '#874524'],
        purple: ['#d3a2eb', '#9d62b9', '#673c83']
    };
    const defaults = { outfit: 'blue', skin: 'warm', hair: 'short', hairColor: 'brown', hat: 'crown' };

    function draw(box, actor, look, stride = 0, bounce = 0, waving = false) {
        const { x, z } = actor;
        const skin = skins[look.skin];
        const { shirt, pants } = outfits[look.outfit];
        const dark = ['#252b35', '#252b35', '#252b35'];
        const mouth = ['#80533d', '#80533d', '#80533d'];
        const facing = actor.facing || 'z+';
        if (facing.startsWith('x')) {
            box(x - .12 + stride, z - .29, .42, .23, .65 + bounce, pants);
            box(x - .12 - stride, z + .06, .42, .23, .65 + bounce, pants);
            box(x - .19, z - .37, .48, .74, .8, shirt, .65 + bounce);
            box(x - .15 - stride, z - .59, .38, .2, .68, skin, .7 + bounce);
            box(x - .15 + stride, z + .39, .38, .2, .68, skin, (waving ? 1.65 : .7) + bounce);
            box(x - .22, z - .28, .5, .56, .56, skin, 1.47 + bounce);
            if (facing === 'x+') {
                box(x + .285, z - .15, .025, .07, .08, dark, 1.76 + bounce);
                box(x + .285, z + .09, .025, .07, .08, dark, 1.76 + bounce);
                box(x + .285, z - .08, .025, .18, .035, mouth, 1.63 + bounce);
            }
        } else {
            box(x - .29, z - .12 + stride, .23, .42, .65 + bounce, pants);
            box(x + .06, z - .12 - stride, .23, .42, .65 + bounce, pants);
            box(x - .37, z - .19, .74, .48, .8, shirt, .65 + bounce);
            box(x - .59, z - .15 - stride, .2, .38, .68, skin, .7 + bounce);
            box(x + .39, z - .15 + stride, .2, .38, .68, skin, (waving ? 1.65 : .7) + bounce);
            box(x - .28, z - .22, .56, .5, .56, skin, 1.47 + bounce);
            if (facing === 'z+') {
                box(x - .15, z + .285, .07, .025, .08, dark, 1.76 + bounce);
                box(x + .09, z + .285, .07, .025, .08, dark, 1.76 + bounce);
                box(x - .08, z + .285, .18, .025, .035, mouth, 1.63 + bounce);
            }
        }
        if (facing === 'z+' && ['hoodie', 'banana', 'disco', 'dino'].includes(look.outfit)) {
            const detail = look.outfit === 'hoodie' ? pants :
                look.outfit === 'banana' ? ['#8c6040', '#634129', '#462e20'] :
                    look.outfit === 'disco' ? ['#f3f5ff', '#bdc6e0', '#8e9ab8'] :
                        ['#ffe091', '#d2a22f', '#a97a15'];
            box(x - .22, z + .24, .44, .04, .2, detail, .95 + bounce);
        }
        if (look.hair !== 'bald') {
            const hair = hairColors[look.hairColor];
            box(x - .3, z - .24, .6, .54, .12, hair, 1.99 + bounce);
            if (look.hair === 'bob' || look.hair === 'pigtails') {
                const length = look.hair === 'pigtails' ? .65 : .4;
                box(x - .37, z - .2, .15, .45, length, hair, 1.6 + bounce);
                box(x + .22, z - .2, .15, .45, length, hair, 1.6 + bounce);
            } else if (look.hair === 'curls') {
                box(x - .32, z - .26, .64, .58, .2, hair, 2.08 + bounce);
            }
        }
        const gold = ['#ffe397', '#e7b93c', '#af7d25'];
        if (look.hat === 'crown') {
            box(x - .32, z - .25, .64, .56, .15, gold, 2.03 + bounce);
            [-.24, 0, .24].forEach((offset) => box(x + offset - .05, z + .18, .1, .1, .2, gold, 2.18 + bounce));
        } else if (look.hat === 'propeller') {
            box(x - .32, z - .25, .64, .56, .2, ['#c76585', '#800020', '#580019'], 2.03 + bounce);
            box(x - .5, z - .05, 1, .1, .06, gold, 2.3 + bounce);
        } else if (look.hat === 'cone') {
            const orange = ['#ffb35a', '#f08232', '#c75b20'];
            box(x - .32, z - .25, .64, .56, .12, orange, 2.03 + bounce);
            box(x - .18, z - .15, .36, .3, .4, orange, 2.15 + bounce);
        } else if (look.hat === 'egg') {
            box(x - .35, z - .27, .7, .6, .1, ['#fff9e7', '#ded6c4', '#bfb6a3'], 2.03 + bounce);
            box(x - .14, z - .12, .28, .24, .12, gold, 2.13 + bounce);
        } else if (look.hat === 'cap') {
            const cap = ['#b69c7b', '#8e775c', '#6a5844'];
            box(x - .35, z - .27, .7, .6, .1, cap, 2.03 + bounce);
            box(x - .22, z - .18, .44, .36, .2, cap, 2.13 + bounce);
        }
    }

    function wardrobe(button, dialog, look, onChange, onOpen, onClose) {
        dialog.innerHTML = `
            <h2 id="wardrobeTitle">Make it your own</h2>
            <p>Mix any outfit, hair, and headwear. The game pauses while you're here.</p>
            <div class="block-wardrobe-body">
                <figure><canvas id="avatarPreview" width="300" height="300" role="img" aria-label="Your customized block avatar"></canvas><figcaption>Your avatar</figcaption></figure>
                <div class="block-wardrobe-options">
                    <label>Outfit<select data-look="outfit">
                        <option value="blue">Blue team</option><option value="red">Red team</option>
                        <option value="hoodie">Library hoodie</option><option value="banana">Banana pajamas</option>
                        <option value="disco">Disco robot</option><option value="dino">Dinosaur onesie</option>
                    </select></label>
                    <label>Hairstyle<select data-look="hair">
                        <option value="short">Short</option><option value="pigtails">Pigtails</option>
                        <option value="bob">Bob</option><option value="curls">Curls</option><option value="bald">Bald</option>
                    </select></label>
                    <label>Hair color<select data-look="hairColor">
                        <option value="brown">Brown</option><option value="black">Black</option><option value="blond">Blond</option>
                        <option value="ginger">Ginger</option><option value="purple">Purple</option>
                    </select></label>
                    <label>Headwear<select data-look="hat">
                        <option value="crown">Crown</option><option value="propeller">Propeller cap</option>
                        <option value="cone">Traffic cone</option><option value="egg">Fried egg</option><option value="none">No hat</option>
                    </select></label>
                    <label>Skin tone<select data-look="skin">
                        <option value="light">Light</option><option value="warm">Warm</option><option value="tan">Tan</option>
                        <option value="brown">Brown</option><option value="deep">Deep</option>
                    </select></label>
                    <button type="button" data-random-look>Surprise me</button>
                </div>
            </div>
            <form method="dialog" class="block-wardrobe-actions"><button type="submit">Back to game</button></form>`;
        const preview = dialog.querySelector('canvas');
        const ctx = preview.getContext('2d');
        if (!ctx) {
            button.disabled = true;
            console.error('Avatar preview is unavailable.');
            return;
        }
        const project = (x, z, y) => ({ x: 150 + (x - z) * 70, y: 240 + (x + z) * 35 - y * 70 });
        const polygon = (points, color) => {
            ctx.beginPath();
            points.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
        };
        const box = (x, z, w, d, h, colors, base = 0) => {
            const p = project;
            polygon([p(x, z + d, base), p(x + w, z + d, base), p(x + w, z + d, base + h), p(x, z + d, base + h)], colors[1]);
            polygon([p(x + w, z, base), p(x + w, z + d, base), p(x + w, z + d, base + h), p(x + w, z, base + h)], colors[2]);
            polygon([p(x, z, base + h), p(x + w, z, base + h), p(x + w, z + d, base + h), p(x, z + d, base + h)], colors[0]);
        };
        function previewLook() {
            ctx.clearRect(0, 0, preview.width, preview.height);
            draw(box, { x: 0, z: 0 }, look);
            const labels = Array.from(dialog.querySelectorAll('select')).map((select) => select.selectedOptions[0].textContent);
            preview.setAttribute('aria-label', `Your avatar: ${labels.join(', ')}.`);
        }
        dialog.querySelectorAll('select').forEach((select) => {
            select.value = look[select.dataset.look];
            select.addEventListener('change', () => {
                look[select.dataset.look] = select.value;
                previewLook();
                onChange();
            });
            dialog.querySelector('[data-random-look]').addEventListener('click', () => {
                dialog.querySelectorAll('select').forEach((select) => {
                    select.selectedIndex = Math.floor(Math.random() * select.options.length);
                    look[select.dataset.look] = select.value;
                });
                previewLook();
                onChange();
            });
        });
        button.addEventListener('click', () => {
            onOpen();
            dialog.showModal();
            previewLook();
        });
        dialog.addEventListener('close', () => {
            onClose();
            button.focus({ preventScroll: true });
        });
    }

    return { defaults, draw, wardrobe };
})();
