import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';

test('joins words with single hyphens', () => {
    assert.equal(slugify('Hello,  World!'), 'hello-world');
});

test('drops accents', () => {
    assert.equal(slugify('Crème brûlée'), 'creme-brulee');
});

test('empty input gives an empty slug', () => {
    assert.equal(slugify(''), '');
    assert.equal(slugify(null), '');
});
