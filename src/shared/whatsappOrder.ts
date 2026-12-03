export const COMPANY_WHATSAPP_NUMBER = (
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_WHATSAPP_NUMBER as string | undefined) || '212661855918'
).replace(/[^0-9]/g, '');

export interface WhatsAppOrderItem {
  sku: string;
  name: string;
  dimensions?: string;
  variant?: string;
  quantity: number;
  unitPrice?: number | null;
}

export interface WhatsAppOrder {
  customerName?: string;
  phone?: string;
  address?: string;
  items: WhatsAppOrderItem[];
}

const EMOJI = {
  wave: '\u{1F44B}',
  cart: '\u{1F6D2}',
  money: '\u{1F4B0}',
  user: '\u{1F464}',
  phone: '\u{1F4DE}',
  pin: '\u{1F4CD}',
} as const;

export function stripExempleLabel(value: string): string {
  return value
    .replace(/\(\s*exemple\s*\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function formatMadAmount(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return safe.toFixed(2).replace('.', ',');
}

export function buildWhatsAppMessage(order: WhatsAppOrder): string {
  const divider = '------------------';
  let totalMad = 0;
  let hasQuoteOnlyItems = false;

  const itemLines: string[] = [];

  order.items.forEach((item, idx) => {
    const cleanName = stripExempleLabel(item.name || '');
    const cleanSku = (item.sku || '').trim();
    const rawDim = item.dimensions ?? item.variant ?? '';
    const cleanDim = stripExempleLabel(rawDim);
    const qty = Math.max(1, Math.round(Number(item.quantity) || 1));
    const unitPrice = Number(item.unitPrice);
    const hasPrice = Number.isFinite(unitPrice) && unitPrice > 0;

    const refLine = cleanDim ? `   Réf : ${cleanSku} | ${cleanDim}` : `   Réf : ${cleanSku}`;

    itemLines.push(`${idx + 1}. ${cleanName}`);
    itemLines.push(refLine);

    if (!hasPrice) {
      hasQuoteOnlyItems = true;
      itemLines.push(`   Quantité : ${qty} | Prix : sur devis`);
    } else {
      const lineSubtotal = unitPrice * qty;
      totalMad += lineSubtotal;
      itemLines.push(`   Quantité : ${qty} | Prix unitaire : ${formatMadAmount(unitPrice)} MAD`);
      itemLines.push(`   Sous-total : ${formatMadAmount(lineSubtotal)} MAD`);
    }

    if (idx < order.items.length - 1) {
      itemLines.push('');
    }
  });

  const lines: string[] = [
    `Bonjour STE SAM GOLD ${EMOJI.wave}`,
    '',
    'Nouvelle commande depuis le site web.',
    '',
    divider,
    `${EMOJI.cart} DÉTAIL DE LA COMMANDE`,
    divider,
    '',
    ...itemLines,
    '',
    divider,
    `${EMOJI.money} Total estimé : ${formatMadAmount(totalMad)} MAD`,
  ];

  if (hasQuoteOnlyItems) {
    lines.push('(hors articles sur devis)');
  }

  lines.push(divider);

  const clientLines: string[] = [];
  if (order.customerName?.trim()) {
    clientLines.push(`${EMOJI.user} Client : ${order.customerName.trim()}`);
  }
  if (order.phone?.trim()) {
    clientLines.push(`${EMOJI.phone} Téléphone : ${order.phone.trim()}`);
  }
  if (order.address?.trim()) {
    clientLines.push(`${EMOJI.pin} Ville / Adresse : ${order.address.trim()}`);
  }

  if (clientLines.length > 0) {
    lines.push('', ...clientLines);
  }

  lines.push('', 'Merci de confirmer la disponibilité et le montant final de cette commande.');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(order: WhatsAppOrder, phoneNumber?: string): string {
  const sanitizedNumber =
    (phoneNumber || COMPANY_WHATSAPP_NUMBER).replace(/[^0-9]/g, '') || COMPANY_WHATSAPP_NUMBER;
  const message = buildWhatsAppMessage(order);
  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(order: WhatsAppOrder, phoneNumber?: string): string {
  const url = buildWhatsAppOrderUrl(order, phoneNumber);
  if (typeof document !== 'undefined') {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }
  return url;
}
