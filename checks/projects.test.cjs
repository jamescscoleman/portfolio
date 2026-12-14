const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const data = fs.readFileSync('src/data/projects.js', 'utf8');

test('project slugs are unique', () => {
  const slugs = [...data.matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  assert.ok(slugs.length);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('project images and videos exist', () => {
  const assets = [...data.matchAll(/['"](\/[^'"]+\.(?:png|jpg|jpeg|webp|mp4))['"]/gi)];
  assert.ok(assets.length);
  for (const [, asset] of assets) assert.ok(fs.existsSync('public' + asset), asset);
});

test('case studies exclude retired private repository links', () => {
  assert.doesNotMatch(data, /github\.com\/jamescscoleman\/(Car-Ching-App|DrinkyCAD|Old-Project-Archive|BestDayUSADesigns)\b/i);
});
