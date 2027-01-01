// Runs the real Code.gs against a fake sheet: reading, saving, editing and deleting.
const fs = require('fs'),
    vm = require('vm'),
    assert = require('assert');
process.env.TZ = 'UTC';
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
    'fuel_type',
    'my_formula'
];
let G,
    locked = false,
    sets = 0;
const ist = (s) => new Date(s + 'T00:00:00+05:30');
const store = (v) => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? ist(v) : typeof v === 'string' && v[0] === "'" ? v.slice(1) : v);
const sheet = {
    getLastRow: () => G.length,
    getLastColumn: () => H.length,
    getDataRange: () => ({ getValues: () => G.map((r) => [...r]) }),
    getRange: (r, c, n = 1, m = 1) => ({
        getValues: () => G.slice(r - 1, r - 1 + n).map((x) => x.slice(c - 1, c - 1 + m)),
        setValue: (v) => {
            sets++;
            G[r - 1][c - 1] = store(v);
        }
    }),
    appendRow: (a) => G.push(a.map(store)),
    deleteRow: (r) => G.splice(r - 1, 1)
};
const ctx = {
    console,
    Date,
    SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, getSpreadsheetTimeZone: () => 'Asia/Kolkata' }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => null }) },
    LockService: { getScriptLock: () => ({ tryLock: () => !locked, releaseLock() {} }) },
    Utilities: {
        formatDate: (d, z, f) => {
            const s = new Date(+d + 19800000).toISOString();
            return f === 'yyyy-MM-dd' ? s.slice(0, 10) : s.slice(0, 19);
        }
    }
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', 'src', 'Code.gs'), 'utf8'), ctx);
const reset = () => {
    G = [
        H,
        ['Octavia', 66000, 30, 3312, 110.4, ist('2026-12-01'), 'A', true, 'n', 'petrol', 'F1'],
        ['', '', '', '', '', '', '', '', '', '', ''],
        ['Kylaq', 9000, 34, 3753.6, 110.4, ist('2026-12-20'), 'B', false, '', 'petrol', 'F2']
    ];
    sets = 0;
    locked = false;
};
reset();
let d = ctx.getFuelData();
assert(d.success);
assert.equal(d.data.length, 2);
const k = d.data[0];
assert.equal(k._row, 4);
assert.equal(k.refill_date.slice(0, 10), '2026-12-20');
assert(ctx.updateEntry(4, k, { ...k, km_reading: '9100', refill_date: '2026-12-21' }).success);
assert.equal(G[3][1], 9100);
assert.equal(+G[3][5], +ist('2026-12-21'));
assert.equal(G[3][10], 'F2');
assert.equal(sets, 2);
assert(ctx.updateEntry(4, k, { ...k, km_reading: 1 }).stale);
assert(ctx.deleteEntry(4, k).stale);
assert(ctx.deleteEntry(1, k).stale);
assert(ctx.deleteEntry(99, k).stale);
assert.equal(G.length, 4);
reset();
assert(ctx.deleteEntry(4, ctx.getFuelData().data[0]).success);
assert.equal(G.length, 3);
assert.equal(G[1][0], 'Octavia');
assert(
    ctx.saveEntryDirect({
        vehicle_name: 'Kylaq',
        km_reading: '9500',
        fuel_qty: '4.53',
        refill_amount: '500',
        fuel_price: '110.4',
        refill_date: '2027-01-01',
        full_tank: false,
        notes: '=1+1',
        evil: 'x'
    }).success
);
assert.equal(G[3][8], '=1+1');
assert.equal(G[3][7], false);
assert.equal(G[3][3], 500);
locked = true;
assert.match(ctx.saveEntryDirect({}).error, /busy/);
assert.equal(G.length, 4);
console.log('BACKEND PASS');
