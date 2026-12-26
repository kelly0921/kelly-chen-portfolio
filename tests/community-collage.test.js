import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { communityStories } from '../src/portfolioData.js';
import { albumProgress } from '../src/useDrawingProgress.js';

test('the NYC route draws after the prints start opening and finishes by the caption', () => {
  // Viewport height, collage height and distance from the prints to the text.
  for (const [viewport, height, caption] of [[900, 517, 600], [844, 340, 413], [1024, 318, 391], [390, 278, 351]]) {
    const at = visible => {
      const top = viewport - visible;
      return albumProgress({ top, height }, top + caption, viewport, 'second');
    };
    assert.equal(at(0).fan, 0);
    const opening = at(height * .65);
    assert.ok(opening.fan > 0 && opening.fan < 1);
    assert.equal(opening.ink, 0);
    assert.ok(at(height).ink > 0 && at(height).ink < 1);
    assert.equal(at(caption).ink, 1);
    assert.equal(at(caption).fan, 1);
  }
});

test('the Summer Hub dates follow the five hand-drawn stops in order', () => {
  const { meetups } = communityStories.find(story => story.id === 'nyc-tech-hub');
  assert.deepEqual(meetups.map(event => event.icon), ['boba', 'games', 'cat', 'picnic', 'movies']);
  for (const [index, event] of meetups.entries()) {
    assert.ok(event.area && event.name);
    assert.ok(Number.isFinite(Date.parse(event.date)));
    if (index) assert.ok(Date.parse(meetups[index - 1].date) < Date.parse(event.date));
  }
});

test('both Community collages retain four distinct photos with captions and originals', () => {
  assert.deepEqual(communityStories.map((story) => story.id), ['lehigh-loop', 'nyc-tech-hub']);
  const seen = new Set();
  for (const story of communityStories) {
    assert.equal(story.photos.length, 4);
    for (const photo of story.photos) {
      assert.ok(photo.alt && photo.caption);
      assert.ok(!seen.has(photo.file));
      seen.add(photo.file);
      assert.ok(existsSync(new URL('../public/assets/community/' + photo.file + '.webp', import.meta.url)));
      assert.ok(existsSync(new URL('../public/assets/community-' + photo.file + '.jpg', import.meta.url)));
    }
  }
});
