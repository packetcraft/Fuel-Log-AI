// Runs all checks at the same time. Fails if any of them fails.
const { spawn } = require('child_process'),
    path = require('path'),
    fs = require('fs');
const files = ['lint-page.cjs', 'backend.cjs', 'ui.cjs', '../private/real-data-test.cjs']
    .map((f) => path.join(__dirname, f))
    .filter((f) => fs.existsSync(f));
files.forEach((f) =>
    spawn(process.execPath, [f], { stdio: 'inherit', timeout: 90000 }).on('exit', (code) => {
        if (code !== 0) {
            console.log('FAILED', path.basename(f));
            process.exitCode = 1;
        }
    })
);
