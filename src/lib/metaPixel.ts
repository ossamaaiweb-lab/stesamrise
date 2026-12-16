import { Product } from '../shared/catalogTypes';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackMetaViewContent(product: Product): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    window.fbq('track', 'ViewContent', {
      content_ids: [product.reference || product.id],
      content_name: product.name.fr,
      content_type: 'product',
      value: Number(product.priceMad) || 0,
      currency: 'MAD',
    });
  } catch {
    // Non-fatal analytics error
  }
}

export function trackMetaAddToCart(product: Product, quantity = 1): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    window.fbq('track', 'AddToCart', {
      content_ids: [product.reference || product.id],
      content_name: product.name.fr,
      content_type: 'product',
      value: Number(product.priceMad) * Math.max(1, quantity),
      currency: 'MAD',
    });
  } catch {
    // Non-fatal analytics error
  }
}

export function trackMetaInitiateCheckout(valueMad = 0, numItems = 1): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    window.fbq('track', 'InitiateCheckout', {
      value: Number(valueMad) || 0,
      num_items: Math.max(1, numItems),
      currency: 'MAD',
    });
  } catch {
    // Non-fatal analytics error
  }
}

export function trackMetaContact(source = 'whatsapp'): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    window.fbq('track', 'Contact', {
      content_name: source,
    });
  } catch {
    // Non-fatal analytics error
  }
}

export function trackMetaLead(valueMad = 0, contentIds?: string[]): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  try {
    window.fbq('track', 'Lead', {
      value: Number(valueMad) || 0,
      currency: 'MAD',
      ...(contentIds && contentIds.length > 0 ? { content_ids: contentIds, content_type: 'product' } : {}),
    });
    window.fbq('track', 'Purchase', {
      value: Number(valueMad) || 0,
      currency: 'MAD',
      ...(contentIds && contentIds.length > 0 ? { content_ids: contentIds, content_type: 'product' } : {}),
    });
  } catch {
    // Non-fatal analytics error
  }
}
