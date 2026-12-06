import { Product } from '../shared/catalogTypes';

export interface ProductPriceDisplay {
  activePrice: number;
  crossedPrice: number | null;
}

/**
 * Resolves the active selling price and optional crossed-out (old/original) price.
 * - If `discountPriceMad > priceMad`, `discountPriceMad` is treated as the old price (crossed out)
 *   and `priceMad` is the active selling price.
 * - If `0 < discountPriceMad < priceMad`, `discountPriceMad` is the promo price
 *   and `priceMad` is crossed out.
 */
export function resolveProductPriceDisplay(
  product: Pick<Product, 'priceMad' | 'discountPriceMad'>
): ProductPriceDisplay {
  const base = Number.isFinite(product.priceMad) ? product.priceMad : 0;
  const secondary =
    typeof product.discountPriceMad === 'number' &&
    Number.isFinite(product.discountPriceMad) &&
    product.discountPriceMad > 0
      ? product.discountPriceMad
      : null;

  if (secondary !== null && secondary > base) {
    return { activePrice: base, crossedPrice: secondary };
  }
  if (secondary !== null && secondary < base) {
    return { activePrice: secondary, crossedPrice: base };
  }
  return { activePrice: base, crossedPrice: null };
}
