// Retakes the README screenshots from made-up data. Overwrites assets/screen-*.png.
const assert = require('assert'),
    fs = require('fs');
(async () => {
    const { br, open, ready, nav, shot, val, sees, noSide, sample, mk, ago, ist, src, out, photo } = await require('./harness.cjs')();
    const A = require('path').join(__dirname, '..', 'assets') + '/';
    const rows = [
        ...[
            [205, 21050, 34.2, 16.1],
            [178, 21600, 33.9, 16.3],
            [150, 22140, 33.4, 16],
            [121, 22690, 34.4, 16.2],
            [93, 23180, 33.8, 14.6],
            [64, 23660, 33.5, 14.4],
            [35, 24130, 33.1, 14.3],
            [6, 24590, 32.6, 14.1]
        ].map(([d, km, q], i) => mk('Swift', i % 3 === 1 ? 'City Pump' : 'Highway Fuels')([d, km, q, true, i % 3 === 1 ? 112.9 : 104.5])),
        ...[
            [190, 8100, 31],
            [150, 8640, 30.2],
            [112, 9190, 30.4],
            [71, 9760, 30.9],
            [29, 10330, 30.1]
        ].map(([d, km, q], i) => mk('Verna', i % 2 ? 'Green Valley Petrol' : 'Highway Fuels')([d, km, q, true, i % 2 ? 106.2 : 104.5]))
    ];
    const snap = (p, n) => p.screenshot({ path: A + 'screen-' + n + '.png' });
    await Promise.all([
        (async () => {
            const { p } = await open(rows, 411, 820, true);
            await p.waitForTimeout(1700);
            console.log(await p.innerText('.insight'), await p.locator('#issues').count(), (await p.innerText('#pumps')).replace(/\n+/g, ' / '));
            await snap(p, 'stats');
        })(),
        (async () => {
            const { p } = await open(rows, 411, 820);
            await p.click('#carPick button:has-text("Swift")');
            await p.fill('#km-reading', '24715');
            await p.fill('#fuel-qty', '31.5');
            await p.fill('#pump-location', 'Highway Fuels');
            await p.locator('#pump-location').blur();
            await p.waitForTimeout(3500);
            await snap(p, 'add');
        })(),
        (async () => {
            const { p } = await open(rows, 411, 820);
            await nav(p, 'Logs');
            await p.waitForTimeout(1700);
            await snap(p, 'logs');
        })(),
        (async () => {
            const { p, b } = await open(rows, 411, 820);
            b.receipt = {
                vendor: 'Highway Fuels',
                fuel_qty: 31.5,
                fuel_price: 104.5,
                refill_amount: 3291.75,
                refill_date: ago(0),
                notes: 'Highway Fuels - Ring Road, New Delhi',
                fuel_type: 'petrol'
            };
            await p.click('#scanBtn');
            await p.click('#useGallery');
            await p.setInputFiles('#cam', photo);
            await sees(p, 'Check your receipt');
            await p.waitForFunction(() => document.getElementById('rNotes').value.includes('GPS'));
            await p.waitForTimeout(900);
            await snap(p, 'receipt');
        })()
    ]);
    await br.close();
})().catch((e) => {
    console.log('FAIL', e.message);
    process.exit(1);
});
