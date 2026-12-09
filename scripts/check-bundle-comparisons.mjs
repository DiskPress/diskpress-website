import assert from 'node:assert/strict';
import { parseHtml } from '../src/i18n/html.mjs';
import { localeCodes, localePath } from '../src/i18n/routes.mjs';

function* findComparisons(node) {
  if (node.attrs?.class?.split(/\s+/).includes('bundle-options')) yield node;
  else for (const child of node.children ?? []) yield* findComparisons(child);
}

export function verifyBundleComparisons(pages, { duo, trio }) {
  const macApps = ['DiskPress', 'App Archiver'];
  const bundles = [
    { name: 'Storage Saver Duo', apps: macApps, url: duo },
    { name: 'Storage Saver Trio', apps: [...macApps, 'DiskPress for Files'], url: trio },
  ].filter(bundle => bundle.url);

  for (const locale of localeCodes) for (const [route, placements] of [['/', 2], ['/ios/', 1]]) {
    const page = localePath(locale, route);
    const pairs = [...findComparisons(parseHtml(pages.get(page)))];
    assert.equal(pairs.length, duo ? placements : 0, page + ' bundle comparison placements');
    for (const pair of pairs) {
      const cards = pair.children.filter(child => child.tag === 'article');
      assert.equal(cards.length, bundles.length, page + ' sibling bundle cards');
      for (const [index, { name, apps, url }] of bundles.entries()) {
        const children = cards[index].children;
        assert.equal(children.find(child => child.tag === 'h3')?.children[0]?.raw, name, page + ' bundle name');
        const list = children.find(child => child.tag === 'ul');
        assert.deepEqual(list?.children.filter(child => child.tag === 'li').map(item => item.children[0].raw), apps, page + ' apps included in ' + name);
        assert.equal(children.find(child => child.tag === 'a')?.attrs.href, url, page + ' App Store listing for ' + name);
      }
    }
  }
}
