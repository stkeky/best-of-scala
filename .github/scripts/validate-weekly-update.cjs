const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');

// Older badges rounded to two significant digits. Count expanded and collapsed entries.
function projectCount(markdown) {
  return (markdown.match(/<b><a href="https?:\/\//g) || []).length;
}

function validate(previous, generated) {
  const before = projectCount(previous);
  const after = projectCount(generated);
  if (!before || !after || after * 10 < before * 9) {
    throw new Error(`Refusing weekly snapshot with ${after} projects (previously ${before}). Check metadata collection.`);
  }
  return {before, after};
}

if (require.main === module) {
  const previous = execFileSync('git', ['show', 'HEAD:README.md'], {encoding: 'utf8'});
  const {before, after} = validate(previous, readFileSync('README.md', 'utf8'));
  console.log(`Verified ${after} projects (previously ${before}).`);
}

module.exports = validate;
