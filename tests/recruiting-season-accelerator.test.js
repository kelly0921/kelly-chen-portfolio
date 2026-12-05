import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { getSectionAnchor, getSiteRoute, isAcceleratorRoute } from '../src/siteRouting.js';

const portfolioDataSourceUrl = new URL('../src/portfolioData.js', import.meta.url);
const mainSourceUrl = new URL('../src/main.jsx', import.meta.url);
const stylesSourceUrl = new URL('../src/styles.css', import.meta.url);

test('portfolio navigation stays focused on the main portfolio categories', async () => {
  const source = await readFile(portfolioDataSourceUrl, 'utf8');

  assert.match(source, /label: 'Home', href: '#explore'/);
  assert.match(source, /label: 'Experience', href: '#experience'/);
  assert.match(source, /label: 'Projects', href: '#projects'/);
  assert.match(source, /label: 'Speaking', href: '#speaking'/);
  assert.match(source, /label: 'Community', href: '#community'/);
  assert.match(source, /label: 'Content', href: '#content'/);
  assert.doesNotMatch(source, /label: 'Mentorship'/);
  assert.equal(getSiteRoute('/', '#mentorship'), 'home');
});

test('homepage does not feature the recruiting accelerator program', async () => {
  const source = await readFile(mainSourceUrl, 'utf8');
  const data = await readFile(portfolioDataSourceUrl, 'utf8');

  assert.doesNotMatch(source, /hero-program-callout/);
  assert.doesNotMatch(source, /FeaturedMentorship/);
  assert.doesNotMatch(source, /featured-mentorship/);
  assert.doesNotMatch(source, /Now Building/);
  assert.doesNotMatch(source, /Explore the Program/);
  assert.doesNotMatch(source, /Apply for the Cohort/);
  assert.doesNotMatch(data, /type: 'Mentorship'/);
  assert.doesNotMatch(data, /title: 'Recruiting Season Accelerator'/);
  assert.doesNotMatch(source, /chatgpt\.site/);
  assert.doesNotMatch(source, /href="\/recruiting-season-accelerator"/);
  assert.doesNotMatch(source, /id="mentorship"/);
});

test('chapter and section links resolve to their portfolio pages', () => {
  for (const [anchor, route] of Object.entries({
    'community-stop': 'home', explore: 'home', 'current-focus': 'home', 'portfolio-guide': 'home',
    education: 'experience', career: 'experience',
    'lehigh-loop': 'community', 'nyc-tech-hub': 'community', 'available-resources': 'content',
    'community-mentoring': 'community', 'community-resources': 'community', 'community-2027': 'community', 'past-sessions': 'speaking',
    'selected-writing': 'content',
  })) {
    assert.equal(getSiteRoute('/', '#' + anchor), route);
    assert.equal(getSectionAnchor('#' + anchor), anchor);
  }
  assert.equal(getSectionAnchor('#community'), null);
  assert.equal(getSiteRoute('/', '#speaking-recording'), 'speaking');
  assert.equal(getSectionAnchor('#speaking-recording'), 'speaking-recording');
});

test('legacy portfolio program paths redirect away from the portfolio app', () => {
  assert.equal(getSiteRoute('/recruiting-season-accelerator', ''), 'accelerator-redirect');
  assert.equal(getSiteRoute('/recruiting-season-accelerator/terms/', ''), 'accelerator-redirect');
  assert.equal(getSiteRoute('/recruiting-season-accelerator/privacy', ''), 'accelerator-redirect');
  assert.equal(isAcceleratorRoute('accelerator-redirect'), true);
  assert.equal(isAcceleratorRoute('mentorship'), false);
});

test('homepage mentorship feature styles are not present', async () => {
  const source = await readFile(stylesSourceUrl, 'utf8');

  assert.doesNotMatch(source, /\.hero-program-callout/);
  assert.doesNotMatch(source, /\.featured-mentorship/);
  assert.doesNotMatch(source, /\.focus-visual-program/);
  assert.doesNotMatch(source, /\.focus-program-card/);
});
