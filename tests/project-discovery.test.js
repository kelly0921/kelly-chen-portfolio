import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, projectStudies } from '../src/portfolioData.js';
import { getSectionAnchor, getSiteRoute, isProjectRoute } from '../src/siteRouting.js';

test('every project has a shareable detail route and a distinct return position in the collection', () => {
  const slugs = projects.map(project => project.slug);
  assert.equal(new Set(slugs).size, projects.length);
  for (const slug of slugs) {
    assert.match(slug, /^[a-z]+(?:-[a-z]+)*$/);
    assert.equal(isProjectRoute(slug), true);
    assert.equal(getSiteRoute('/', `#${slug}`), slug);
    const collectionAnchor = `project-${slug}`;
    assert.equal(getSectionAnchor(`#${collectionAnchor}`), collectionAnchor);
    assert.equal(getSiteRoute('/', `#${collectionAnchor}`), 'projects');
  }
});

test('build and decision links resolve directly to the corresponding case study', () => {
  for (const slug of Object.keys(projectStudies)) {
    for (const section of ['build', 'decisions']) {
      const anchor = slug + '-' + section;
      assert.equal(getSiteRoute('/', '#' + anchor), slug);
      assert.equal(getSectionAnchor('#' + anchor), anchor);
    }
  }
});
