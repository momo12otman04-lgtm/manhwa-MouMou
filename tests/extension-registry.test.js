import assert from 'node:assert/strict';
import { getChapters, getPopularFromAllExtensions, listExtensions, searchInExtension } from '../src/extensions/registry.js';

const extensions = listExtensions();
assert.equal(extensions.length, 2, 'two demo extensions should be installed');
assert.deepEqual(extensions.map((extension) => extension.id), ['arabic-manhwa', 'world-manga']);

const popular = await getPopularFromAllExtensions();
assert.equal(popular.length, 5, 'popular feed should merge all extension catalogs');
assert.ok(popular.every((entry) => entry.sourceId && entry.sourceName), 'merged entries include source metadata');

const arabicResults = await searchInExtension('arabic-manhwa', 'نصل');
assert.equal(arabicResults.length, 1, 'Arabic extension search should filter by title');
assert.equal(arabicResults[0].id, 'desert-blade');

const chapters = await getChapters('world-manga', 'neon-shogun');
assert.equal(chapters.length, 6, 'chapter provider should return readable chapters');
assert.ok(chapters[0].pages.length > 0, 'chapters include page placeholders');

console.log('extension registry tests passed');
