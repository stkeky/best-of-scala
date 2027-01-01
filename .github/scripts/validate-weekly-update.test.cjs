const assert = require('node:assert/strict');
const test = require('node:test');
const validate = require('./validate-weekly-update.cjs');

function snapshot(count) {
  return '<img src="https://img.shields.io/badge/projects-390-blue.svg">' +
    '<details><summary><b><a href="https://github.com/zio/zio">zio</a></b></summary></details>\n'.repeat(count);
}

test('counts both regular and collapsed projects regardless of the rounded badge', () => {
  const generated = snapshot(8) + '- <b><a href="https://github.com/scala/scala">scala</a></b>';
  assert.deepEqual(validate(snapshot(10), generated), {before: 10, after: 9});
  assert.throws(() => validate(snapshot(10), snapshot(8)), /8 projects/);
});

test('stops publication on missing, empty or severely depleted snapshots', () => {
  assert.throws(() => validate('', snapshot(10)), /previously 0/);
  assert.throws(() => validate(snapshot(386), snapshot(8)), /8 projects/);
  assert.throws(() => validate(snapshot(8), snapshot(0)), /0 projects/);
  assert.throws(() => validate(snapshot(10), '<b><a href="{}">spark</a></b>'.repeat(10)), /0 projects/);
});
