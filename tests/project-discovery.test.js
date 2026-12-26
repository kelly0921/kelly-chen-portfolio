import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { applyFirstSetup, cabinGroup, cabinQuote, curioClip, curioCover, projectProfiles, skanPayOrder, tandemArt } from '../src/ProjectProfiles.js';
import { beamCashDemo, projects, projectStudies } from '../src/portfolioData.js';
import { getSectionAnchor, getSiteRoute, isProjectRoute } from '../src/siteRouting.js';

test('each Quick look pairs a complete screenshot with a distinct title, example and explanation', () => {
  for (const { slug } of projects) {
    const { screens, scenario } = projectProfiles[slug];
    assert.ok(scenario);
    assert.ok(screens.length > 0, slug);
    assert.equal(new Set(screens.map(frame => frame.label)).size, screens.length);
    assert.equal(new Set(screens.map(frame => frame.title)).size, screens.length);
    for (const { src, label, alt, title, caption, detail, choice, facts, figures } of screens) {
      assert.ok(label && alt && title && caption && detail, src);
      assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
      if (choice) {
        assert.ok(choice.label && choice.explanation);
        assert.notDeepEqual(choice.on, choice.off);
      } else if (slug !== 'commit') {
        assert.ok((facts || figures).every(([term, value]) => term && value), src);
      }
    }
  }
});

test('example choices preserve the difference between a verified and an unverified result', () => {
  const retry = projectProfiles.writeguard.screens.find(frame => frame.label === 'Retry').choice;
  assert.equal(retry.on[1], '1 refund');
  assert.equal(retry.off[1], '2 refunds');
  const opening = projectProfiles.applyfirst.screens.find(frame => frame.label === 'Timing').choice;
  assert.equal(opening.on[1], 'Send the alert');
  assert.equal(opening.off[1], 'Hold the alert');
});

test('SkanPay applies the voucher before payment and keeps the matching original storyboard', () => {
  const { bill, voucher, balance } = skanPayOrder;
  assert.equal(bill - voucher, balance);
  assert.equal(balance, 8);
  const [storyboard] = projectProfiles.skanpay.screens;
  assert.equal(storyboard.src, '/assets/project-previews/large/skanpay.webp');
  assert.deepEqual(storyboard.figures, [['Bill', '$10'], ['Voucher', '−$2'], ['To pay', '$8']]);
});

test('BeamCash follows review with a buyer receipt and the seller’s confirmed payment', () => {
  const screens = projectProfiles.beamcash.screens;
  assert.deepEqual(screens.slice(-3).map(frame => frame.src), [
    beamCashDemo.review, beamCashDemo.receipt, beamCashDemo.activity,
  ]);
  for (const src of [beamCashDemo.received, beamCashDemo.dashboard]) {
    assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
  }
});

test('ApplyFirst includes its alert setup captures and a clearly labeled sample email', () => {
  for (const src of Object.values(applyFirstSetup)) {
    assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
  }
  const { screens } = projectProfiles.applyfirst;
  assert.deepEqual(screens.map(screen => screen.label), ['Directory', 'My Focus', 'Timing', 'Email']);
  assert.match(screens.at(-1).alt, /sample.*email/i);
});

test('Curio starts at capture and keeps every original mobile view and its research reference', () => {
  const { screens, reading } = projectProfiles.curio;
  assert.ok(existsSync(new URL('../public' + curioCover, import.meta.url)));
  assert.ok(existsSync(new URL('../public' + curioClip, import.meta.url)));
  assert.deepEqual(screens.map(screen => screen.label), ['Capture', 'Guide', 'Library', 'For You']);
  assert.deepEqual(new Set(screens.map(screen => screen.src)), new Set(projectStudies.curio.images.map(image => image.src)));
  assert.equal(new URL(reading.href).protocol, 'https:');
});

test('WebPilot pairs the sample proposal with its WordPress plan and retains both previous views', () => {
  const { screens, scenario } = projectProfiles.webpilot;
  assert.match(scenario, /Smith Accounting.*fictional/);
  assert.deepEqual(screens.map(frame => frame.src.split('/').at(-1)), [
    'webpilot-review.webp', 'webpilot-plan.webp', 'webpilot.webp', 'webpilot-delivery.webp',
  ]);
  assert.match(screens[0].alt, /approve/);
  assert.match(screens[1].alt, /WordPress/);
});

test('Tandem pairs the sample answers with their Builder result and the six archetypes', () => {
  const { screens, scenario } = projectProfiles.tandem;
  assert.match(scenario, /sample run/);
  assert.deepEqual(screens.map(frame => frame.label), ['Quiz', 'Result', 'Types', 'Home']);
  assert.match(screens[0].alt, /Building something.*High risk.*Startup chaos.*Emotionally grounded/);
  assert.match(screens[1].alt, /Builder/);
  for (const src of Object.values(tandemArt)) {
    assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
  }
});

test('Commit keeps the original cabin quote, individual shares and acceptance evidence', () => {
  const { screens } = projectProfiles.commit;
  assert.deepEqual(screens.map(frame => frame.src.split('/').at(-1)), [
    'commit.webp', 'commit-acceptance.webp', 'commit-accepted.webp',
  ]);
  assert.deepEqual(cabinGroup.map(({ name, share }) => [name, share]), [
    ['Quinn', 405], ['Mina', 405], ['Noah', 350], ['Tess', 295],
  ]);
  assert.equal(cabinGroup.reduce((sum, person) => sum + person.share, 0), 1455);
  assert.ok(screens.every(frame => frame.detail));
});

test('removing the rental changes the demo quote and does not carry over consent', () => {
  const original = cabinQuote(true);
  const revised = cabinQuote(false);
  assert.deepEqual(original, { rental: 55, total: 1455, version: 1, accepted: 2 });
  assert.deepEqual(revised, { rental: 55, total: 1400, version: 2, accepted: 0 });
  assert.equal(original.total - revised.total, original.rental);
  assert.deepEqual(cabinQuote(true), original);
});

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
