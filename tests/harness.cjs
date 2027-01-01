// Test harness: runs the real Code.gs against a fake sheet, and the real page in Chrome at the owner's phone size.
// Gemini, the market lookup and Google's servers are replaced with stand-ins.
process.env.TZ = 'UTC';
const { chromium } = require('playwright-core'),
    fs = require('fs'),
    vm = require('vm'),
    assert = require('assert');
const path = require('path');
const src = path.join(__dirname, '..', 'src') + path.sep,
    out = path.join(__dirname, 'output') + path.sep,
    photo = path.join(__dirname, '..', 'assets', 'screen-add.png');
fs.mkdirSync(out, { recursive: true });
const get = (f) => fs.readFileSync(src + f, 'utf8');
const H = [
    'vehicle_name',
    'km_reading',
    'fuel_qty',
    'refill_amount',
    'fuel_price',
    'refill_date',
    'pump_location',
    'full_tank',
    'notes',
    'fuel_type'
];
const ist = (s) => new Date(s + 'T00:00:00+05:30'),
    ago = (n) => new Date(Date.now() + 19800000 - n * 864e5).toISOString().slice(0, 10);
const store = (v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? ist(v) : v);
function backend(rows) {
    const b = { G: [H, ...rows], fail: false, receipt: {} };
    const props = {};
    const sheet = {
        getLastRow: () => b.G.length,
        getLastColumn: () => H.length,
        getDataRange: () => ({ getValues: () => b.G.map((r) => [...r]) }),
        getRange: (r, c, n = 1, m = 1) => ({
            getValues: () => b.G.slice(r - 1, r - 1 + n).map((x) => x.slice(c - 1, c - 1 + m)),
            setValue: (v) => {
                b.G[r - 1][c - 1] = store(v);
            }
        }),
        appendRow: (a) => {
            if (b.fail) throw Error('Sheet locked');
            b.G.push(a.map(store));
        },
        deleteRow: (r) => b.G.splice(r - 1, 1)
    };
    const ctx = {
        console,
        Date,
        SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, getSpreadsheetTimeZone: () => 'Asia/Kolkata' }) },
        PropertiesService: {
            getScriptProperties: () => ({
                getProperty: (k) => props[k] || null,
                setProperty: (k, v) => {
                    props[k] = v;
                }
            })
        },
        LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
        Utilities: {
            formatDate: (d, z, f) => {
                const s = new Date(+d + 19800000).toISOString();
                return f === 'yyyy-MM-dd' ? s.slice(0, 10) : s.slice(0, 19);
            }
        }
    };
    vm.createContext(ctx);
    vm.runInContext(get('Code.gs'), ctx);
    ctx.processReceiptWithAI = () => ({ success: true, data: b.receipt });
    ctx.getMarketData = () => ({
        success: true,
        market: {
            city: 'Bengaluru',
            petrol: 111.2,
            diesel: 98.9,
            insight: 'Prices are steady this week.',
            sources: [
                { title: 'Example', url: 'https://example.com' },
                { title: 'Bad', url: 'javascript:1' }
            ]
        }
    });
    b.call = (n, a) => JSON.parse(JSON.stringify(ctx[n](...a)));
    return b;
}
const mk =
    (c, st, f = 'petrol') =>
    ([d, km, q, full = true, p = 110.4]) => [c, km, q, +(q * p).toFixed(2), p, ist(ago(d)), st, full, '', f];
const sample = () => [
    ...[
        [109, 63950, 34.1, true, 109.9],
        [95, 64440, 33, true, 109.9],
        [81, 64925, 32.4],
        [66, 65410, 31.9],
        [52, 65900, 31.6],
        [38, 66090, 9.06, false],
        [31, 66385, 22.5],
        [17, 66860, 30.2]
    ].map(mk('Octavia', 'Highway Fuels')),
    ...[
        [90, 7200, 36, true, 109.9],
        [72, 7790, 34.5],
        [52, 8350, 33.8],
        [33, 8900, 34],
        [12, 9440, 34.6]
    ].map(mk('Kylaq', 'City Pump'))
];
const html = get('Index.html')
    .replace("<?!= include('Styles'); ?>", () => get('Styles.html'))
    .replace(
        "<?!= include('Scripts'); ?>",
        () =>
            `<script>{const mk=(ok,no)=>new Proxy({},{get:(_,k)=>k==='withSuccessHandler'?f=>mk(f,no):k==='withFailureHandler'?f=>mk(ok,f):(...a)=>{backend(k,a).then(r=>setTimeout(()=>ok&&ok(r),60),e=>no&&no(e))}});window.google={script:{run:mk()}}}</script>` +
            get('Scripts.html')
    );
module.exports = async () => {
    const br = await chromium.launch({ channel: 'chrome' });
    const open = async (rows, w = 411, h = 759, keep) => {
        const b = backend(rows);
        const c = await br.newContext({
            viewport: { width: w, height: h },
            deviceScaleFactor: 2,
            isMobile: true,
            hasTouch: true,
            timezoneId: 'Asia/Kolkata',
            geolocation: { latitude: 28.6129, longitude: 77.2295 },
            permissions: ['geolocation']
        });
        const p = await c.newPage();
        p.setDefaultTimeout(5000);
        p.on('pageerror', (e) => {
            console.log('PAGEERR', e.message);
            process.exitCode = 1;
        });
        await p.exposeFunction('backend', async (n, a) => {
            if (n === 'processReceiptWithAI' && b.slow) await new Promise((r) => setTimeout(r, b.slow));
            return b.call(n, a);
        });
        await p.route('https://app.test/', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
        await p.goto('https://app.test/');
        await ready(p);
        if (!keep) await nav(p, 'Add');
        await p.waitForTimeout(300);
        return { p, b };
    };
    const ready = (p) => p.waitForFunction(() => !document.getElementById('busy').open);
    const nav = (p, t) => p.click(`#nav button:has-text("${t}")`),
        shot = (p, n) => p.screenshot({ path: out + 'v3_' + n + '.png' }),
        val = (p, s) => p.inputValue(s),
        sees = async (p, t) => {
            await p.waitForSelector(`text=${t}`, { state: 'visible' });
        };
    const noSide = (p) =>
        p.evaluate(() => {
            const m = document.querySelector('main');
            return m.scrollWidth <= m.clientWidth && document.documentElement.scrollWidth <= innerWidth;
        });

    return { br, open, ready, nav, shot, val, sees, noSide, sample, mk, ago, ist, src, out, photo };
};
