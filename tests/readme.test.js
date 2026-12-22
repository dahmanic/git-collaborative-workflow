const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('README file exists', () => {
  assert.ok(fs.existsSync('README.md'));
});

test('README contains the project title', () => {
  const content = fs.readFileSync('README.md', 'utf8');
  assert.ok(content.includes('# Git Collaborative Workflow'));
});

test('README confirms both features are completed', () => {
  const content = fs.readFileSync('README.md', 'utf8');
  assert.ok(content.includes('header and footer completed'));
});