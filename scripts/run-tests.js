const { spawnSync } = require('node:child_process');
const path = require('node:path');

const args = process.argv.slice(2);
const browserArg = args.find((arg) => arg.startsWith('--browser='));
if (browserArg) {
  process.env.BROWSER = browserArg.split('=')[1].toLowerCase();
}
const mochaArgs = [
  '--timeout', '60000',
  '--reporter', 'spec',
  'tests/**/*.test.js'
];
const result = spawnSync(
  process.execPath,
  [require.resolve('mocha/bin/mocha.js'), ...mochaArgs],
  { stdio: 'inherit', env: process.env, cwd: path.resolve(__dirname, '..') }
);
process.exit(result.status === null ? 1 : result.status);
