// Lints the script inside Scripts.html, which "npm run lint" does not cover.
const fs = require('fs'),
    path = require('path');
const { Linter } = require('eslint'),
    js = require('@eslint/js'),
    globals = require('globals');
const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'Scripts.html'), 'utf8').replace(/<\/?script>/g, '');
const problems = new Linter().verify(code, [
    js.configs.recommended,
    { languageOptions: { ecmaVersion: 'latest', sourceType: 'script', globals: { ...globals.browser, google: 'readonly' } } }
]);
problems.forEach((p) => console.log(`Scripts.html:${p.line}: ${p.message}`));
if (problems.length) process.exitCode = 1;
else console.log('PAGE LINT PASS');
