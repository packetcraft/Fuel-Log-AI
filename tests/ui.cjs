// End-to-end checks of every screen. Screenshots go to tests/output.
const assert = require('assert'),
    fs = require('fs');
(async () => {
    const { br, open, ready, nav, shot, val, sees, noSide, sample, mk, ago, ist, src, out, photo } = await require('./harness.cjs')();
    const names = [];
    const t = async (n, f) => {
        try {
            await f();
            console.log('PASS', n);
        } catch (e) {
            console.log('FAIL', n, e.message.split('\n').slice(0, 6).join(' | '));
            process.exitCode = 1;
        }
    };
    const add = () =>
        t('add form', async () => {
            const { p, b } = await open(sample());
            await shot(p, 'add');
            const fit = await p.evaluate(() => {
                const m = document.querySelector('main');
                return [
                    m.scrollHeight,
                    m.clientHeight,
                    document.getElementById('pump-location').getBoundingClientRect().bottom,
                    document.getElementById('saveBar').getBoundingClientRect().top
                ];
            });
            console.log('fit', fit);
            assert(fit[2] < fit[3]);
            const k = await val(p, '#km-reading');
            await p.click('#carPick button:has-text("Kylaq")');
            assert.notEqual(await val(p, '#km-reading'), k);
            const done = () => p.getAttribute('#saveBtn', 'data-done');
            assert.equal(await done(), '1');
            await p.selectOption('#fuelPick', 'diesel');
            await p.fill('#refill-total', '500');
            assert.equal(await done(), '2');
            assert(!(await p.getAttribute('#saveBtn', 'class')).includes('ready'));
            await shot(p, 'filled');
            assert.equal(await val(p, '#fuel-qty'), '4.53');
            await p.fill('#fuel-price', '100');
            assert.equal(await val(p, '#fuel-qty'), '5.00');
            await p.fill('#fuel-qty', '30');
            assert.equal(await val(p, '#refill-total'), '3000.00');
            await p.click('#saveBtn');
            await sees(p, 'still an estimate.');
            assert.equal(b.G.length, 14);
            await p.fill('#km-reading', '67000');
            await p.click('#saveBtn');
            await sees(p, 'Right car');
            assert.equal(b.G.length, 14);
            await shot(p, 'warn');
            await p.fill('#km-reading', '9900');
            assert.equal(await done(), '3');
            assert((await p.getAttribute('#saveBtn', 'class')).includes('ready'));
            b.fail = true;
            await p.click('#saveBtn');
            await sees(p, 'Not saved');
            assert.equal(await val(p, '#fuel-qty'), '30');
            b.fail = false;
            await p.click('#noteBtn');
            await p.fill('#notes', 'test note');
            await p.click('#saveBtn');
            await sees(p, 'Refill saved');
            const r = b.G.at(-1);
            assert.deepEqual([r[0], r[1], r[2], r[3], r[7], r[8], r[9]], ['Kylaq', 9900, 30, 3000, true, 'test note', 'diesel']);
            assert.equal(+r[5], +ist(ago(0)));
            await shot(p, 'saved');
            await p.waitForTimeout(400);
            await p.click('#sheet [data-close]');
            assert.equal(await val(p, '#fuel-qty'), '');
            assert.equal(await done(), '1');
            await p.click('#carPick .add');
            await p.fill('#newCar', 'City');
            await p.click('#newCarSave');
            await p.waitForTimeout(400);
            assert(await p.isVisible('#carPick .on:has-text("City")'));
            assert(await noSide(p));
        });
    const scan = () =>
        t('scan', async () => {
            const { p, b } = await open(sample());
            b.receipt = {
                vendor: 'HIGHWAY FUELS',
                fuel_qty: 32.5,
                fuel_price: 110.4,
                refill_amount: 3588,
                refill_date: ago(1),
                notes: 'HIGHWAY FUELS - RING ROAD',
                fuel_type: 'petrol'
            };
            const go = async () => {
                await p.click('#scanBtn');
                await p.click('#useGallery');
                await p.setInputFiles('#cam', photo);
                await sees(p, 'Check your receipt');
            };
            await go();
            await sees(p, 'matches the printed total');
            assert.equal(await p.getAttribute('#rFull button:first-child', 'aria-pressed'), 'true');
            await p.waitForFunction(() => document.getElementById('rNotes').value.endsWith('| Scanned at GPS: 28.6129, 77.2295'));
            assert(
                await p.evaluate(() => {
                    const n = document.getElementById('rNotes');
                    return n.scrollHeight <= n.clientHeight + 1;
                })
            );
            await shot(p, 'receipt');
            await p.click('#rSave');
            await sees(p, 'Enter the odometer reading.');
            await p.fill('#rKm', '67366');
            await p.click('#rFull button:last-child');
            await p.click('#rFull button:first-child');
            await p.fill('#rKm', '9000');
            await p.click('#rSave');
            await sees(p, 'Right car');
            await shot(p, 'receipt2');
            await p.fill('#rKm', '67366');
            await p.click('#rSave');
            await sees(p, 'Refill saved');
            await p.waitForFunction(() => document.getElementById('kmpl')?.textContent === '15.6');
            assert.equal(b.G.at(-1)[6], 'HIGHWAY FUELS');
            assert.equal(b.G.at(-1)[3], 3588);
            await p.click('#sheet [data-close]');
            b.receipt = { ...b.receipt, refill_amount: 8588 };
            await go();
            await sees(p, 'looks already saved');
            await sees(p, "don't match");
            await shot(p, 'receipt3');
            await p.click('#sheet [data-close]');
            b.receipt = { ...b.receipt, refill_date: ago(0), fuel_qty: 0 };
            await go();
            await sees(p, 'could not be read');
            await p.waitForFunction(() => /\| GPS: 28/.test(document.getElementById('rNotes').value));
            await p.click('#sheet [data-close]');
            await p.click('#scanBtn');
            await p.click('#useGallery');
            await p.setInputFiles('#cam', src + 'Code.gs');
            await sees(p, 'Scan failed');
        });
    const logs = () =>
        t('logs', async () => {
            const { p, b } = await open(sample());
            await nav(p, 'Logs');
            await shot(p, 'logs');
            assert.equal(await p.locator('.log').count(), 13);
            assert(await noSide(p));
            await p.click('#logPick button:has-text("Kylaq")');
            assert.equal(await p.locator('.log').count(), 5);
            await p.click('.log >> nth=0');
            await shot(p, 'edit');
            await p.fill('#eKm', '9450');
            await p.fill('#eStation', 'New Pump');
            await p.click('#eSave');
            await sees(p, 'Changes saved');
            assert.equal(b.G[13][1], 9450);
            assert.equal(b.G[13][6], 'New Pump');
            assert.equal(b.G[13][4], 110.4);
            await p.click('#toast button');
            await sees(p, 'Change undone');
            assert.equal(b.G[13][1], 9440);
            assert.equal(b.G[13][6], 'City Pump');
            await p.click('.log >> nth=0');
            await p.click('#eDelete');
            await sees(p, 'Refill deleted');
            assert.equal(b.G.length, 13);
            await shot(p, 'deleted');
            await p.click('#toast button');
            await sees(p, 'Refill restored');
            assert.equal(b.G.length, 14);
            assert.equal(b.G.at(-1)[1], 9440);
            assert.equal(+b.G.at(-1)[5], +ist(ago(12)));
            await p.click('.log >> nth=0');
            b.G.splice(1, 1);
            await p.click('#eDelete');
            await sees(p, 'changed in the sheet');
            assert.equal(b.G.length, 13);
        });
    const fun = () =>
        t('playful', async () => {
            const { p, b } = await open(sample());
            await p.click('#carPick button:has-text("Kylaq")');
            await p.fill('#km-reading', '10010');
            await p.fill('#fuel-qty', '32');
            await p.click('#saveBtn');
            await sees(p, 'Refill saved');
            await p.waitForTimeout(450);
            await shot(p, 'drive');
            await sees(p, 'Best tank yet for Kylaq!');
            await sees(p, 'Kylaq just passed 10,000 km!');
            await p.waitForTimeout(900);
            await shot(p, 'party');
            await p.waitForTimeout(900);
            assert.equal(await p.innerText('#kmpl'), '17.8');
            await p.waitForFunction(() => !document.querySelector('.confetti'));
            await p.click('#sheet [data-close]');
            await p.click('#carPick button:has-text("Octavia")');
            await p.fill('#km-reading', '67250');
            await p.fill('#fuel-qty', '30');
            await p.click('#saveBtn');
            await sees(p, 'Refill saved');
            assert.equal(await p.locator('.cheer').count(), 0);
            await p.click('#sheet [data-close]');
            b.receipt = { vendor: 'X', fuel_qty: 30, fuel_price: 110.4, refill_amount: 3312, refill_date: ago(0), notes: '', fuel_type: 'petrol' };
            b.slow = 1500;
            await p.context().clearPermissions();
            await p.click('#scanBtn');
            await p.click('#useGallery');
            await p.setInputFiles('#cam', photo);
            await p.waitForSelector('.scanning');
            await p.waitForTimeout(900);
            await shot(p, 'beam');
            await sees(p, 'Check your receipt');
            await sees(p, 'Location not added');
            const q = (await open(sample())).p;
            await q.emulateMedia({ reducedMotion: 'reduce' });
            await q.click('#carPick button:has-text("Kylaq")');
            await q.fill('#km-reading', '10010');
            await q.fill('#fuel-qty', '32');
            await q.click('#saveBtn');
            await sees(q, 'Refill saved');
            assert.equal(await q.innerText('#kmpl'), '17.8');
            assert.equal(await q.locator('.confetti').count(), 0);
        });
    const v32 = () =>
        t('v3.2', async () => {
            const { p } = await open(sample());
            await p.waitForTimeout(900);
            const bar = (n) => p.locator('#saveBar').screenshot({ path: out + 'b' + n + '.png' });
            await bar(1);
            await p.click('#carPick button:has-text("Kylaq")');
            await p.waitForTimeout(110);
            assert(await p.locator('#carPick .arrive').count());
            await p.screenshot({ path: out + 'b0.png', clip: { x: 0, y: 140, width: 411, height: 170 } });
            await p.waitForTimeout(800);
            const wh = () =>
                p.evaluate(() =>
                    [...document.querySelectorAll('#tab0 .wheels span')]
                        .map((s) => {
                            const r = s.getBoundingClientRect();
                            return [...s.querySelectorAll('b')].find((b) => Math.abs(b.getBoundingClientRect().top - r.top) < 1)?.textContent;
                        })
                        .join('')
                );
            assert.equal(await wh(), await val(p, '#km-reading'));
            assert(await p.locator('#tab0 .odo.guess').count());
            await p.click('#km-reading');
            await p.keyboard.type('12,a45');
            await p.waitForTimeout(700);
            assert.equal(await val(p, '#km-reading'), '1245');
            assert.equal(await wh(), '1245');
            assert.equal(await p.locator('#tab0 .odo.guess').count(), 0);
            await p.evaluate(() => {
                const k = document.getElementById('km-reading');
                k.select();
            });
            await p.keyboard.type('1245');
            assert.equal(await val(p, '#km-reading'), '1245');
            await p.locator('#fuel-qty').focus();
            await p.click('#km-reading', { position: { x: 8, y: 20 } });
            await p.keyboard.press('Backspace');
            await p.keyboard.type('7.5');
            await p.waitForTimeout(700);
            assert.equal(await val(p, '#km-reading'), '1247.5');
            assert.equal(await wh(), '1247.5');
            await p.fill('#km-reading', '');
            await p.locator('#fuel-qty').focus();
            assert(await p.locator('#tab0 .odo.guess').count());
            await p.fill('#fuel-qty', '30');
            await p.waitForTimeout(150);
            assert(
                await p.evaluate(() => {
                    const r = parseFloat(document.getElementById('totalRun').textContent);
                    return r > 0 && r < 3312;
                })
            );
            assert.equal(await val(p, '#refill-total'), '3312.00');
            await p.waitForTimeout(900);
            assert.equal(await p.innerText('#totalRun'), '');
            await bar(2);
            await shot(p, 'addlight');
            await p.fill('#km-reading', '9900');
            await p.waitForTimeout(1200);
            await bar(3);
            await p.fill('#km-reading', '');
            assert.equal(await p.getAttribute('#saveBtn', 'data-done'), '2');
            await nav(p, 'Logs');
            await p.waitForTimeout(1600);
            assert.equal(await p.locator('.log .gauge').count(), 10);
            assert.equal(await p.evaluate(() => document.querySelector('#app').classList.contains('fresh')), false);
            await shot(p, 'gauges');
            await nav(p, 'Stats');
            await p.waitForTimeout(350);
            await p.locator('#race').scrollIntoViewIfNeeded();
            await p.waitForTimeout(1500);
            assert(await noSide(p));
            await shot(p, 'race');
            const km = await p.evaluate(() => state.vehicles.map((v) => kmDriven(v, 30)));
            console.log('km30', km);
            await p.evaluate(() => {
                document.documentElement.dataset.theme = 'dark';
            });
            await shot(p, 'racedark');
            await nav(p, 'Add');
            await p.waitForTimeout(900);
            await shot(p, 'adddark');
            const q = (await open(sample())).p;
            await q.emulateMedia({ reducedMotion: 'reduce' });
            await q.click('#carPick button:has-text("Kylaq")');
            assert.equal(await q.evaluate(() => document.getAnimations().length), 0);
            const h = (await open(sample(), 411, 759, true)).p;
            assert(await h.isVisible('#race'));
            assert(await h.isVisible('#scanBtn'));
            assert(!(await h.isVisible('#tab0')));
            assert.equal(await h.innerText('#nav .on'), 'Stats');
            assert.equal((await h.locator('#nav button').allInnerTexts()).join(), 'Stats,Add,Logs,Market');
            await h.waitForTimeout(1500);
            await shot(h, 'home');
            const o = (await open(sample().filter((x) => x[0] === 'Octavia'))).p;
            await nav(o, 'Stats');
            assert.equal(await o.locator('#race').count(), 0);
            const c = await br.newPage({ viewport: { width: 1650, height: 800 } });
            const im = (n, w) =>
                '<img style="width:' + w + 'px" src="data:image/png;base64,' + fs.readFileSync(out + '' + n + '.png').toString('base64') + '">';
            await c.setContent(
                '<body style="margin:4px;background:#888;display:flex;gap:8px"><div style="width:400px">' +
                    ['b0', 'b1', 'b3'].map((n) => im(n, 400)).join('') +
                    '</div>' +
                    ['home', 'addlight', 'adddark', 'receipt2'].map((n) => im('v3_' + n, 300)).join('')
            );
            await c.screenshot({ path: out + 'v32.png' });
        });
    const v33 = () =>
        t('v3.3', async () => {
            const evil = '<img src=x onerror=alert(1)>';
            const rows = sample();
            rows.push(mk('Octavia', evil)([30, 66500, 5, false, 125]), mk('Octavia', evil)([20, 66700, 5, false, 125]));
            const { p } = await open(rows, 360, 640, true);
            await p.waitForTimeout(1600);
            assert(await noSide(p));
            assert.equal(await p.locator('img').count(), 0);
            assert.equal(await p.locator('#tab2 .next').count(), 2);
            await sees(p, 'Best pump for your money');
            const f = await p.evaluate(() => state.vehicles.map(forecast));
            console.log('forecast', JSON.stringify(f));
            const k = f[await p.evaluate(() => state.vehicles.indexOf('Kylaq'))];
            assert.equal(k.usual, 20);
            assert.equal(k.gone, 12);
            assert.equal(k.due, ago(-8));
            assert(Math.abs(k.level - 0.4) < 0.001);
            await p.locator('#effChart').scrollIntoViewIfNeeded();
            const pt = await p.locator('#effChart circle').nth(1).boundingBox();
            await p.mouse.click(pt.x + pt.width / 2 + 4, pt.y + pt.height / 2);
            await p.waitForSelector('.picked');
            assert.equal(await p.getAttribute('#chosen', 'visibility'), 'visible');
            await p.click('.picked button');
            await sees(p, 'Edit refill');
            const q = (await open([], 360, 640, true)).p;
            assert.equal(await q.locator('.insight,.next,#pumps').count(), 0);
            const r = (await open(sample().slice(0, 2), 360, 640, true)).p;
            assert.equal(await r.locator('.insight,.next,#pumps').count(), 0);
        });
    const tank = () =>
        t('tanks', async () => {
            const { p } = await open(sample());
            const el = p.locator('#fillPick'),
                on = (i) => p.getAttribute('#fillPick button:nth-child(' + i + ')', 'aria-pressed');
            assert.equal(await on(1), 'true');
            const s = (n) => el.screenshot({ path: out + 'tk' + n + '.png' });
            await s(0);
            await p.click('#fillPick button:last-child');
            await p.waitForTimeout(150);
            await s(1);
            await p.waitForTimeout(300);
            await s(2);
            assert.equal(await on(2), 'true');
            assert.equal(await on(1), 'false');
            await p.waitForTimeout(3200);
            await s(3);
            await p.click('#carPick button:has-text("Kylaq")');
            assert.equal(await on(2), 'true');
            await p.click('#fillPick button:first-child');
            await p.waitForTimeout(180);
            await s(4);
            await p.waitForTimeout(3300);
            await s(5);
            assert.equal(await on(1), 'true');
            await p.emulateMedia({ colorScheme: 'dark' });
            await p.waitForTimeout(200);
            await s(6);
            await p.click('#fillPick button:last-child');
            await p.waitForTimeout(3300);
            await s(7);
            const c = await br.newPage({ viewport: { width: 860, height: 330 } });
            await c.setContent(
                '<body style="margin:8px;background:#999;display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
                    [0, 1, 2, 3, 4, 5, 6, 7]
                        .map(
                            (n) =>
                                '<img style="width:400px" src="data:image/png;base64,' +
                                fs.readFileSync(out + 'tk' + n + '.png').toString('base64') +
                                '">'
                        )
                        .join('')
            );
            await c.screenshot({ path: out + 'tanks.png', fullPage: true });
        });
    const stats = () =>
        t('stats+market+dark', async () => {
            const { p } = await open(sample());
            await nav(p, 'Stats');
            await shot(p, 'stats');
            await p.evaluate(() => {
                document.querySelector('main').scrollTop = 9999;
            });
            await shot(p, 'stats2');
            assert(await noSide(p));
            await p.click('#chartPick button:first-child');
            await p.emulateMedia({ colorScheme: 'dark' });
            await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
            await p.click('#themePick button:has-text("Light")');
            await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
            await shot(p, 'appearance');
            await p.click('#themePick button:has-text("Auto")');
            await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
            await p.evaluate(() => {
                document.querySelector('main').scrollTop = 0;
            });
            await p.click('#scanBtn');
            await sees(p, 'Take a photo');
            await p.click('#sheet [data-close]');
            await shot(p, 'darkstats');
            await nav(p, 'Add');
            await shot(p, 'dark');
            await nav(p, 'Market');
            await sees(p, 'Bengaluru today');
            await shot(p, 'market');
            assert.equal(await p.getAttribute('a.card >> nth=1', 'href'), '#');
        });
    const edge = () =>
        t('edge cases', async () => {
            let { p } = await open([], 360, 640);
            assert(await p.isVisible('text=My Car'));
            for (const n of ['Logs', 'Stats', 'Market', 'Add']) await nav(p, n).then(() => ready(p));
            assert(await noSide(p));
            const evil = '<img src=x onerror=alert(1)>';
            ({ p } = await open(
                [
                    ...sample(),
                    ...['Scorpio N', 'City', 'Verna'].map((c, i) => mk(c, evil)([5 + i, 1000, 10])),
                    ...Array.from({ length: 60 }, (_, i) => mk('City', evil, '')([20 + i, 500 - i, 10]))
                ],
                360,
                640
            ));
            await shot(p, 'five');
            for (const n of ['Logs', 'Stats']) {
                await nav(p, n);
                assert(await noSide(p), n);
            }
            assert.equal(await p.locator('img').count(), 0);
            await nav(p, 'Logs');
            assert.equal(await p.locator('.log').count(), 50);
            await p.click('#moreLogs');
            assert.equal(await p.locator('.log').count(), 76);
        });
    await Promise.all([add(), scan(), logs(), stats(), edge(), tank(), fun(), v32(), v33()]);
    const S = ['drive', 'party', 'beam', 'receipt', 'edit'].filter((n) => fs.existsSync(out + 'v3_' + n + '.png'));
    const c = await br.newPage({ viewport: { width: 1500, height: 560 } });
    await c.setContent(
        '<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:8px">' +
            S.map(
                (n) => `<img style="width:290px" src="data:image/png;base64,${fs.readFileSync(out + 'v3_' + n + '.png').toString('base64')}">`
            ).join('')
    );
    await c.screenshot({ path: out + 'v3sheet.png', fullPage: true });
    await br.close();
})().catch((e) => {
    console.error(e);
    process.exit(1);
});
