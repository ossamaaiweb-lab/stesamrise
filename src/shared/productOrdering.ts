import { Product } from './catalogTypes';

/**
 * Curated high-impact "hook" products shown first to immediately capture
 * visitor attention on both the homepage and the products catalog.
 * Matched by product ID or reference (case-insensitive) so ordering works
 * consistently across local JSON and Neon production databases.
 */
export const HOOK_PRODUCT_PRIORITY: ReadonlyArray<{ id: string; reference: string }> = [
  // 1. Luxury gold & crystal chandelier — instant wow factor
  { id: 'prod-222-12', reference: '222/12' },
  // 2. Viral smart G-Shape RGB wireless charger & Bluetooth lamp (220 MAD)
  { id: 'prod-bt-3401', reference: 'BT-3401' },
  // 3. Sleek gold & crystal crescent ring pendant (280 MAD)
  { id: 'prod-cg80022-3-fgd', reference: 'CG80022/3-FGD' },
  // 4. Modern LED wall lamp with wireless charger & USB (380 MAD)
  { id: 'prod-bm-app-chg-g', reference: 'BM-APP-CHG-G' },
  // 5. Sputnik 12-lamp gold & crystal chandelier (850 MAD)
  { id: 'prod-218-12', reference: '218/12' },
  // 6. Linear gold 3-globe glass pendant (600 MAD)
  { id: 'prod-x3771-3', reference: 'X3771/3' },
  // 7. Triple laser-cut black & gold star pendant (450 MAD)
  { id: 'prod-835-3', reference: '835/3' },
  // 8. Crystal & gold 3-color LED wall sconce — accessible luxury hook (150 MAD)
  { id: 'prod-a511-3color', reference: 'A511-3COLOR' },
  // 9. Sculptural white plaster table lamp (235 MAD)
  { id: 'prod-b1-wh', reference: 'B1-WH' },
  // 10. Curved-arm gold 3-globe glass pendant (450 MAD)
  { id: 'prod-8106-3', reference: '8106/3' },
  // 11. Sputnik 12-head textured glass gold chandelier (850 MAD)
  { id: 'prod-219-12', reference: '219/12' },
  // 12. Antique gold Moroccan lantern wall sconce (250 MAD)
  { id: 'prod-6915w-bg', reference: '6915W/BG' },
];

const HOOK_INDEX_BY_ID = new Map(HOOK_PRODUCT_PRIORITY.map((item, idx) => [item.id.toLowerCase(), idx]));
const HOOK_INDEX_BY_REF = new Map(
  HOOK_PRODUCT_PRIORITY.map((item, idx) => [item.reference.toLowerCase(), idx])
);

export function getHookPriorityIndex(product: Product): number {
  const byId = HOOK_INDEX_BY_ID.get(product.id.toLowerCase());
  if (byId !== undefined) return byId;
  const ref = (product.reference || '').trim().toLowerCase();
  const byRef = HOOK_INDEX_BY_REF.get(ref);
  return byRef !== undefined ? byRef : -1;
}

function getEffectiveRank(product: Product, originalIndex: number): [number, number, number] {
  // Tier 0: Explicit manual displayOrder set from Admin panel
  if (typeof product.displayOrder === 'number' && Number.isFinite(product.displayOrder)) {
    return [0, product.displayOrder, originalIndex];
  }

  // Tier 1: Curated eye-catching hook products (in-stock first)
  const hookIdx = getHookPriorityIndex(product);
  if (hookIdx !== -1) {
    const outOfStockPenalty = product.availabilityStatus === 'out_of_stock' ? 100 : 0;
    return [1, hookIdx + outOfStockPenalty, originalIndex];
  }

  // Tier 2: Real non-demo products with valid pricing (> 1 MAD), featured first
  if (!product.isDemo && product.priceMad > 1) {
    return [2, product.featured ? 0 : 1, originalIndex];
  }

  // Tier 3: Real non-demo products with placeholder pricing
  if (!product.isDemo) {
    return [3, product.featured ? 0 : 1, originalIndex];
  }

  // Tier 4: Demo / example products at the end
  return [4, 0, originalIndex];
}

export function sortProductsForCatalog(products: Product[]): Product[] {
  return products
    .map((product, index) => ({ product, rank: getEffectiveRank(product, index) }))
    .sort((a, b) => {
      if (a.rank[0] !== b.rank[0]) return a.rank[0] - b.rank[0];
      if (a.rank[1] !== b.rank[1]) return a.rank[1] - b.rank[1];
      return a.rank[2] - b.rank[2];
    })
    .map((entry) => entry.product);
}

export function selectHomepageFeaturedProducts(
  publishedProducts: Product[],
  configuredIds: string[] = [],
  limit = 6
): Product[] {
  if (configuredIds.length > 0) {
    const byId = new Map(publishedProducts.map((p) => [p.id, p]));
    const selected = configuredIds
      .map((id) => byId.get(id))
      .filter((p): p is Product => Boolean(p));
    if (selected.length > 0) return selected;
  }

  const ordered = sortProductsForCatalog(publishedProducts);
  const nonDemo = ordered.filter((p) => !p.isDemo);
  if (nonDemo.length > 0) {
    return nonDemo.slice(0, limit);
  }
  return ordered.slice(0, limit);
}
