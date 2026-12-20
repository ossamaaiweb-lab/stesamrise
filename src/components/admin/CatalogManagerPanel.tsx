import { useMemo, useState } from 'react';
import { BookOpen, Download, Printer } from 'lucide-react';
import { Category, CompanySettingsRecord, Language, Product } from '../../shared/catalogTypes';
import { resolveProductPriceDisplay } from '../../lib/priceDisplay';
import { sortProductsForCatalog } from '../../shared/productOrdering';

interface Props {
  language: Language;
  products: Product[];
  categories: Category[];
  companySettings: CompanySettingsRecord | null;
}

const esc = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]!);
const asset = (value: string) => /^(https?:\/\/|\/|data:image\/)/i.test(value.trim()) ? value.trim() : '';
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function CatalogManagerPanel({ language, products, categories, companySettings }: Props) {
  const [date, setDate] = useState(today);
  const [error, setError] = useState('');
  const fr = language === 'fr';
  const published = useMemo(() => sortProductsForCatalog(products.filter((p) => p.published)), [products]);

  const generate = () => {
    setError('');
    if (!date || !published.length) {
      setError(fr ? 'Choisissez une date et vérifiez qu’il existe des produits publiés.' : 'اختار التاريخ وتأكد من وجود منتجات منشورة.');
      return;
    }
    const win = window.open('', '_blank');
    if (!win) {
      setError(fr ? 'Autorisez les fenêtres contextuelles pour générer le PDF.' : 'سمح بالنوافذ المنبثقة باش يتولد PDF.');
      return;
    }
    win.opener = null;
    const siteOrigin = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname) ? 'https://www.stesamrise.com' : window.location.origin;
    const dateText = new Intl.DateTimeFormat('fr-MA', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`));
    const company = companySettings?.companyNameFr || 'STE SAM RISE';
    const descriptor = companySettings?.shortDescriptorFr || 'SAM RISE SARL · MARRAKECH';
    const logo = asset(companySettings?.logoUrl || '');
    const currency = companySettings?.currency || 'MAD';
    const categoriesWithProducts = categories
      .filter((category) => published.some((p) => p.categoryId === category.id))
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((category) => ({ category, products: published.filter((p) => p.categoryId === category.id) }));
    const pages = categoriesWithProducts.flatMap(({ category, products: items }, categoryIndex) => {
      const chunks: Product[][] = [];
      for (let i = 0; i < items.length; i += 6) chunks.push(items.slice(i, i + 6));
      return chunks.map((itemsOnPage, i) => ({ category, items: itemsOnPage, categoryIndex, page: i + 1, pageCount: chunks.length, count: items.length }));
    });
    const getPrice = (p: Product) => resolveProductPriceDisplay(p);
    const categoryPages = pages.map((page) => {
      const cards = page.items.map((p) => {
        const shownPrice = getPrice(p);
        const image = asset(p.image);
        const discount = shownPrice.crossedPrice && shownPrice.crossedPrice > shownPrice.activePrice
          ? Math.round((1 - shownPrice.activePrice / shownPrice.crossedPrice) * 100) : 0;
        const availability = p.availabilityStatus === 'out_of_stock' ? 'Rupture de stock'
          : p.availabilityStatus === 'on_order' ? 'Sur commande' : 'En stock';
        const stockClass = p.availabilityStatus === 'out_of_stock' ? 'stock out'
          : p.availabilityStatus === 'on_order' ? 'stock order' : 'stock';
        const priceBar = companySettings?.showPrices !== false
          ? (shownPrice.activePrice > 0
              ? `<div class="price-left">${shownPrice.crossedPrice ? `<del>${shownPrice.crossedPrice.toFixed(0)} ${esc(currency)}</del>` : ''}<div class="price-main"><strong>${shownPrice.activePrice.toFixed(0)}</strong> <small>${esc(currency)}</small><span class="unit">/ ${esc(p.priceUnit.fr || 'pi&egrave;ce')}</span></div></div>`
              : `<div class="price-left"><div class="price-main price-ask">Prix sur demande</div></div>`)
          : '<div></div>';
        return `<a class="product-link" href="${esc(siteOrigin)}/products/${encodeURIComponent(p.slug)}"><article class="card"><div class="photo">${image ? `<img src="${esc(image)}" alt="${esc(p.name.fr)}">` : `<span>${esc(company)}</span>`}${discount ? `<b class="discount">-${discount}%</b>` : ''}</div><div class="product-info"><div class="meta"><span class="ref">${esc(p.reference)}</span><span class="${stockClass}">${availability}</span></div><h3>${esc(p.name.fr)}</h3>${p.name.ar ? `<p class="title-ar" dir="rtl" lang="ar">${esc(p.name.ar)}</p>` : ''}</div><div class="price-bar">${priceBar}<span class="show-now">SHOW NOW &rarr;</span></div></article></a>`;
      }).join('');
      const headingNumber = String(page.categoryIndex + 1).padStart(2, '0');
      return `<section class="page products"><header class="cat-header"><div class="cat-top"><span>STE SAM RISE</span><span>CATALOGUE PRODUITS</span></div><div class="cat-main"><div class="cat-title-wrap"><span class="cat-num">${headingNumber}</span><h2>${esc(page.category.name.fr)}</h2></div><span class="cat-pill">${page.count} r&eacute;f&eacute;rences &middot; Page ${page.page}/${page.pageCount}</span></div></header><div class="grid">${cards}</div><footer class="print-footer"><b>${esc(companySettings?.addressFr || 'N° 37 Quartier Industriel Sidi Ghanem')}</b><span>WhatsApp : ${esc(companySettings?.phone || '+212 6 81186943')} &middot; www.stesamrise.com</span><b>${page.page} / ${page.pageCount}</b></footer></section>`;
    }).join('');
    function footer(pageNumber: number, productPage = false) {
      const left = productPage
        ? `STE SAM RISE &middot; ${esc(companySettings?.addressFr || 'N° 37 Q.I. Sidi Ghanem, Marrakech')}`
        : `<b>STE SAM RISE</b> &middot; Catalogue Produits ${esc(date.slice(0, 4))}`;
      return `<footer class="page-footer"><span>${left}</span><span>WhatsApp : ${esc(companySettings?.phone || '')} &middot; www.stesamrise.com</span><b>Page ${pageNumber}</b></footer>`;
    }
    const toc = categoriesWithProducts.map(({ category, products: items }, i) => `<div class="toc-row"><b class="toc-number">${String(i + 1).padStart(2, '0')}</b><strong>${esc(category.name.fr)}</strong><i></i><span>${items.length} produits</span></div>`).join('');
    const contentsPage = `<section class="page contents"><header class="contents-heading"><div><small>STE SAM RISE &middot; CATALOGUE ${esc(date.slice(0, 4))}</small><h1>Sommaire du Catalogue</h1></div><b>${published.length} R&Eacute;F&Eacute;RENCES</b></header><div class="toc">${toc}</div><div class="features"><div><strong>Paiement &agrave; la livraison</strong><p>Commandez en toute confiance partout au Maroc sans avance. V&eacute;rifiez votre commande &agrave; la r&eacute;ception.</p></div><div><strong>Livraison Rapide Maroc</strong><p>Exp&eacute;dition rapide vers Marrakech, Casablanca, Rabat, Tanger, Agadir, F&egrave;s et toutes les villes du Royaume.</p></div><div><strong>Particuliers &amp; Pro B2B</strong><p>Tarifs &eacute;tudi&eacute;s pour particuliers, architectes, h&ocirc;tels, caf&eacute;s, restaurants et chantiers &eacute;lectriques.</p></div></div>${footer(2)}</section>`;
    const featuredItems = published.slice(0, 3);
    const renderFeaturedPrice = (p: Product) => {
      if (companySettings?.showPrices === false) return '';
      const sp = getPrice(p);
      return sp.activePrice > 0
        ? `<div class="f-price"><strong>${sp.activePrice.toFixed(0)}</strong> <small>${esc(currency)}</small></div>`
        : `<div class="f-price"><small>Prix sur demande</small></div>`;
    };
    const featuredTag = (p: Product, idx: number) => {
      if (idx === 0) return 'S&Eacute;LECTION';
      const cat = categories.find((c) => c.id === p.categoryId);
      if (p.categoryId.includes('lampe') || /intellig|rgb|bt-/i.test(p.name.fr)) return 'INTELLIGENT';
      if (p.categoryId.includes('suspension')) return 'SUSPENSION';
      return (cat?.name.fr || 'S&Eacute;LECTION').toUpperCase();
    };
    const tallCard = featuredItems[0]
      ? `<a class="featured-link" href="${esc(siteOrigin)}/products/${encodeURIComponent(featuredItems[0].slug)}"><article class="f-tall"><div class="f-photo">${asset(featuredItems[0].image) ? `<img src="${esc(asset(featuredItems[0].image))}" alt="${esc(featuredItems[0].name.fr)}">` : ''}</div><div class="f-body"><span class="f-tag">${featuredTag(featuredItems[0], 0)}</span><h3>${esc(featuredItems[0].name.fr)}</h3>${renderFeaturedPrice(featuredItems[0])}</div></article></a>`
      : '';
    const rightCards = featuredItems.slice(1, 3).map((p, idx) => `<a class="featured-link f-horiz-link" href="${esc(siteOrigin)}/products/${encodeURIComponent(p.slug)}"><article class="f-horiz"><div class="f-hphoto">${asset(p.image) ? `<img src="${esc(asset(p.image))}" alt="${esc(p.name.fr)}">` : ''}</div><div class="f-hbody"><span class="f-tag">${featuredTag(p, idx + 1)}</span><h3>${esc(p.name.fr)}</h3>${renderFeaturedPrice(p)}</div></article></a>`).join('');
    const cover = `<section class="page cover"><header class="cover-brand">${logo ? `<div class="logo-box"><img src="${esc(logo)}" alt="${esc(company)}"></div>` : `<div class="logo-box"><b>SR</b></div>`}<div class="brand-name"><b>${esc(company)}</b><span>${esc(descriptor)}</span></div><span class="edition-pill">&Eacute;DITION ${esc(date.slice(0, 4))}</span></header><div class="cover-divider"></div><main class="cover-main"><div class="cover-eyebrow">CATALOGUE OFFICIEL &middot; TARIFS TTC</div><h1><span>&Eacute;clairage Moderne &amp;</span><em>Mat&eacute;riel &Eacute;lectrique</em></h1><p class="cover-ar" dir="rtl" lang="ar">&#x625;&#x646;&#x627;&#x631;&#x629; &#x639;&#x635;&#x631;&#x64A;&#x629; &#x648;&#x645;&#x639;&#x62F;&#x627;&#x62A; &#x643;&#x647;&#x631;&#x628;&#x627;&#x626;&#x64A;&#x629;</p><p class="cover-desc">Lustres cristal, suspensions design, appliques murales IP65, lampes intelligentes et &eacute;quipements LED professionnels.</p><div class="cover-featured">${tallCard}<div class="f-stack">${rightCards}</div></div><div class="trust-strip"><div><b>Livraison rapide</b><span>Partout au Maroc</span></div><div><b>Paiement &agrave; la livraison</b><span>Sur toute commande</span></div><div><b>Tarifs TTC</b><span>&Eacute;dition ${esc(date.slice(0, 4))}</span></div></div></main><footer class="cover-footer"><div class="showroom"><b>Showroom &amp; Si&egrave;ge Social</b><span>${esc(companySettings?.addressFr || 'N° 37 Quartier Industriel Sidi Ghanem')}</span><span>T&eacute;l / WhatsApp : ${esc(companySettings?.phone || '+212 6 81186943')} &middot; www.stesamrise.com</span></div><div class="cover-stats"><div><b>${published.length}</b><span>PRODUITS</span></div><div><b>${categoriesWithProducts.length}</b><span>CAT&Eacute;GORIES</span></div></div></footer></section>`;
    const closing = `<section class="page closing"><div class="closing-inner">${logo ? `<img src="${esc(logo)}">` : ''}<h1>Pr&ecirc;t &agrave; <em>Commander</em> ?</h1><p>Commandez directement sur notre site web ou envoyez-nous simplement la<br>r&eacute;f&eacute;rence du produit sur WhatsApp pour une confirmation imm&eacute;diate.</p><div class="contact-grid"><div><small>WHATSAPP &amp; T&Eacute;L&Eacute;PHONE</small><b>${esc(companySettings?.phone || '')}</b></div><div><small>SITE WEB OFFICIEL</small><b>www.stesamrise.com</b></div><div><small>ADRESSE SHOWROOM</small><b>${esc(companySettings?.addressFr || companySettings?.cityFr || 'Marrakech')}</b></div><div><small>LIVRAISON &amp; PAIEMENT</small><b>Partout au Maroc &middot; COD</b></div></div></div><footer>SAM RISE SARL &mdash; &Eacute;quipements &Eacute;lectriques, &Eacute;clairage LED &amp; Luminaires Modernes &middot; Prix TTC en Dirhams Marocains (MAD)</footer></section>`;
    const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><base href="${esc(siteOrigin)}/"><title>STE_SAM_RISE_Catalogue_${esc(date)}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Sans+Arabic:wght@500;600;700&display=swap" rel="stylesheet"><style>
      @page{size:A4 portrait;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;font-family:"Archivo",Arial,sans-serif;color:#0B1F3F;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{width:794px;height:1123px;position:relative;overflow:hidden;page-break-after:always;background:#F3F5F9;padding:16mm}
      .cover,.closing{padding:0;background:#0B1F3F;color:#fff}
      .cover{display:flex;flex-direction:column;padding:44px 48px 36px;background:radial-gradient(circle at 92% 8%,rgba(224,168,0,.16) 0%,rgba(11,31,63,0) 45%),#0B1F3F}
      .cover-brand{display:flex;align-items:center;gap:14px;flex:none}
      .logo-box{width:68px;height:68px;background:#fff;border-radius:14px;display:flex;align-items:center;justify-content:center;padding:8px;flex:none}
      .logo-box img{width:100%;height:100%;object-fit:contain}
      .logo-box b{color:#0B1F3F;font-size:20px;font-weight:800}
      .brand-name{display:flex;flex-direction:column;gap:4px}
      .brand-name b{font-size:22px;font-weight:800;line-height:1.1;color:#fff}
      .brand-name span{font-size:10.5px;font-weight:700;letter-spacing:.12em;color:#E0A800;text-transform:uppercase}
      .edition-pill{margin-inline-start:auto;border-radius:999px;background:#E0A800;color:#0B1F3F;padding:8px 16px;font-size:11px;font-weight:800;letter-spacing:.1em;white-space:nowrap}
      .cover-divider{height:1px;background:#E0A800;margin:26px 0 34px;flex:none}
      .cover-main{display:flex;flex-direction:column;flex:1;min-height:0}
      .cover-eyebrow{font-size:11px;font-weight:700;letter-spacing:.2em;color:#E0A800;text-transform:uppercase}
      .cover h1{font-size:54px;line-height:1.05;font-weight:800;margin:10px 0 10px;letter-spacing:-.02em}
      .cover h1 span,.cover h1 em{display:block;font-style:normal}
      .cover h1 span{color:#fff}
      .cover h1 em{color:#E0A800}
      .cover-ar{font-family:"Noto Sans Arabic",Tahoma,Arial,sans-serif;font-size:18px;font-weight:700;color:#fff;margin:0 0 12px;text-align:right;line-height:1.4}
      .cover-desc{max-width:540px;font-size:13px;line-height:1.65;color:#C9D3E6;margin:0 0 24px}
      .cover-featured{height:408px;display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:none}
      .featured-link{display:block;color:inherit;text-decoration:none;min-width:0;min-height:0;height:100%}
      .f-horiz-link{flex:1;min-height:0}
      .f-tall{background:#fff;border-radius:14px;border-bottom:4px solid #E0A800;overflow:hidden;display:flex;flex-direction:column;height:100%}
      .f-photo{flex:1;min-height:0;background:radial-gradient(circle,#FFFFFF 0%,#E9EDF4 100%);display:flex;align-items:center;justify-content:center;overflow:hidden}
      .f-photo img{width:100%;height:100%;object-fit:cover;display:block}
      .f-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:5px;flex:none}
      .f-tag{font-size:9.5px;font-weight:800;letter-spacing:.12em;color:#7A5900;text-transform:uppercase}
      .f-tall h3{font-size:14px;line-height:1.3;font-weight:800;color:#0B1F3F;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      .f-price{display:flex;align-items:baseline;gap:4px;margin-top:4px}
      .f-price strong{font-size:22px;font-weight:800;color:#0B1F3F;line-height:1}
      .f-price small{font-size:11px;font-weight:700;color:#7A5900}
      .f-stack{display:flex;flex-direction:column;gap:18px;height:100%}
      .f-horiz{flex:1;min-height:0;background:#fff;border-radius:14px;border-bottom:4px solid #E0A800;overflow:hidden;display:flex}
      .f-hphoto{width:150px;flex:none;background:radial-gradient(circle,#FFFFFF 0%,#E9EDF4 100%);display:flex;align-items:center;justify-content:center;overflow:hidden}
      .f-hphoto img{width:100%;height:100%;object-fit:cover;display:block}
      .f-hbody{padding:12px 14px;display:flex;flex-direction:column;flex:1;min-width:0}
      .f-horiz h3{font-size:13px;line-height:1.3;font-weight:800;color:#0B1F3F;margin:5px 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
      .f-horiz .f-price{margin-top:auto}
      .f-horiz .f-price strong{font-size:20px}
      .trust-strip{margin-top:22px;border-radius:12px;border:1px solid rgba(224,168,0,.5);padding:12px 18px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:none}
      .trust-strip>div{display:flex;flex-direction:column;gap:2px}
      .trust-strip b{font-size:11.5px;font-weight:700;color:#fff}
      .trust-strip span{font-size:10px;color:#C9D3E6}
      .cover-footer{margin-top:auto;border-top:1px solid rgba(255,255,255,.25);padding-top:18px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex:none}
      .showroom{display:flex;flex-direction:column;gap:3px;font-size:11px;color:#C9D3E6;line-height:1.4}
      .showroom b{color:#E0A800;font-weight:700;font-size:11px}
      .cover-stats{display:flex;gap:28px;align-items:flex-end}
      .cover-stats>div{display:flex;flex-direction:column;align-items:center;text-align:center}
      .cover-stats b{font-size:30px;line-height:1;font-weight:800;color:#E0A800}
      .cover-stats span{font-size:9.5px;font-weight:700;letter-spacing:.1em;color:#C9D3E6;margin-top:5px}
      .contents{background:#fff}.contents-heading{height:22mm;border-bottom:1.5px solid #0B1F3F;display:flex;align-items:end;justify-content:space-between;padding-bottom:4mm}.contents-heading small{display:block;font-size:7pt;color:#0B1F3F;letter-spacing:1.1pt;font-weight:800}.contents-heading h1{font-size:21pt;line-height:1;margin:2mm 0 0;font-weight:800}.contents-heading>b{font-size:7.5pt;color:#0B1F3F;letter-spacing:.8pt}.toc{display:grid;gap:3mm;margin-top:6mm}.toc-row{height:13mm;padding:2mm 4mm;border:1px solid #dfe6ef;border-radius:3mm;background:#fbfcfe;display:flex;align-items:center;gap:4mm}.toc-number{width:8mm;height:8mm;border-radius:2mm;background:#0B1F3F;color:#E0A800;display:flex;align-items:center;justify-content:center;font-size:8pt}.toc-row strong{font-size:9pt;font-weight:800;white-space:nowrap}.toc-row i{flex:1;border-bottom:1px dotted #b8c4d2}.toc-row>span{background:#F3F5F9;color:#0B1F3F;padding:1.5mm 3.5mm;border-radius:5mm;font-size:7pt;font-weight:800;white-space:nowrap}.features{position:absolute;left:16mm;right:16mm;bottom:26mm;display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.features>div{height:32mm;border-top:1mm solid #E0A800;border-radius:3mm;background:#0B1F3F;color:#fff;padding:4mm}.features strong{display:block;color:#E0A800;font-size:7pt;margin-bottom:2mm}.features p{font-size:6.2pt;color:#d7dfeb;line-height:1.4;margin:0}.page-footer{position:absolute;bottom:14mm;left:16mm;right:16mm;border-top:1px solid #dce3e9;padding-top:3mm;display:flex;justify-content:space-between;gap:3mm;font-size:6pt;color:#586b84}.page-footer>b{white-space:nowrap;color:#0B1F3F}
      .products{padding:0;display:flex;flex-direction:column;background:#F3F5F9}.cat-header{background:#0B1F3F;border-bottom:4px solid #E0A800;padding:26px 40px;color:#fff;flex:none}.cat-top{display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#E0A800;margin-bottom:8px}.cat-main{display:flex;align-items:center;justify-content:space-between;gap:16px}.cat-title-wrap{display:flex;align-items:center;gap:14px;min-width:0}.cat-num{font-size:54px;line-height:.95;font-weight:800;color:#E0A800}.cat-main h2{font-size:32px;line-height:1.1;font-weight:800;margin:0;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cat-pill{border:1.5px solid #E0A800;border-radius:999px;padding:6px 14px;font-size:11px;font-weight:700;color:#fff;white-space:nowrap}
      .grid{flex:1;padding:20px 40px 16px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:18px;min-height:0}
      .product-link{display:block;min-width:0;min-height:0;height:100%;color:inherit;text-decoration:none}
      .card{background:#fff;border-radius:12px;box-shadow:0 4px 14px rgba(11,31,63,.07);overflow:hidden;display:flex;flex-direction:column;height:100%}
      .photo{height:200px;flex:none;background:radial-gradient(circle,#FFFFFF 0%,#E9EDF4 100%);position:relative;display:flex;align-items:center;justify-content:center;padding:0;overflow:hidden}
      .photo img{width:100%;height:100%;object-fit:cover;display:block}
      .photo>span{font-size:11px;color:#64748B}
      .discount{position:absolute;top:0;left:12px;background:#E0A800;color:#0B1F3F;padding:5px 10px 6px;border-radius:0 0 8px 8px;font-size:11px;font-weight:800;line-height:1}
      .product-info{padding:12px 14px 10px;display:flex;flex-direction:column;flex:1;min-height:0}
      .meta{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10px;margin-bottom:6px}
      .ref{color:#64748B;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .stock{color:#0A6B38;font-weight:700;white-space:nowrap}.stock.order{color:#9A3412}.stock.out{color:#B91C1C}
      .card h3{font-size:13.5px;line-height:1.28;margin:0;color:#0B1F3F;font-weight:800;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      .title-ar{font-family:"Noto Sans Arabic",Tahoma,Arial,sans-serif;font-size:15.5px;line-height:1.45;margin:6px 0 0;color:#0B1F3F;font-weight:600;text-align:right;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      .price-bar{margin-top:auto;background:#0B1F3F;border-top:3px solid #E0A800;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:6px;flex:none}
      .price-left{display:flex;flex-direction:column;line-height:1.05}
      .price-left del{font-size:10px;color:#AEB8CC;margin-bottom:2px}
      .price-main{display:flex;align-items:baseline;gap:3px}
      .price-main strong{font-size:21px;font-weight:800;color:#fff;line-height:1}
      .price-main small{font-size:10.5px;font-weight:700;color:#E0A800}
      .price-ask{font-size:12px;font-weight:700;color:#E0A800}
      .unit{font-size:9.5px;color:#AEB8CC;white-space:nowrap;margin-left:2px}
      .show-now{background:#E0A800;color:#0B1F3F;border-radius:6px;padding:5px 8px;font-size:9px;font-weight:800;white-space:nowrap;letter-spacing:.03em;flex:none}
      .print-footer{margin:0 40px 16px;border-top:1px solid #CBD5E1;padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#475569;flex:none}
      .print-footer b{color:#0B1F3F;font-weight:700}
      .closing{display:flex;align-items:center;justify-content:center;text-align:center}.closing-inner{width:100%;padding:20mm 25mm}.closing-inner>img{width:42mm;height:22mm;object-fit:contain;background:#fff;padding:2mm;border-radius:4mm}.closing h1{font-size:23pt;margin:8mm 0 3mm;font-weight:800}.closing h1 em{font-style:normal;color:#E0A800}.closing-inner>p{font-size:9pt;line-height:1.7;color:#d4deeb}.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:11mm auto 0;max-width:150mm;text-align:left}.contact-grid div{height:21mm;padding:4mm 5mm;border:1px solid #66561c;border-radius:3mm;background:#172d49;display:flex;flex-direction:column;justify-content:center;gap:2mm}.contact-grid small{color:#E0A800;font-size:6pt;font-weight:800;letter-spacing:.7pt}.contact-grid b{font-size:8pt}.closing>footer{position:absolute;left:10mm;right:10mm;bottom:22mm;color:#aab8ca;font-size:6.5pt}@media screen{body{background:#e2e8f0;padding:10mm}.page{margin:0 auto 10mm;box-shadow:0 4px 20px #0b1f3a22}}
      </style></head><body>${cover}${contentsPage}${categoryPages}${closing}<script>window.addEventListener('load',async()=>{if(document.fonts&&document.fonts.ready){await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))])}await Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,6000))]);setTimeout(()=>window.print(),300)})</script></body></html>`;
    win.document.open(); win.document.write(html); win.document.close();
  };
  return <div className="space-y-6">
    <section className="flex flex-col gap-5 rounded-2xl bg-[#0B1F3A] p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-start gap-4"><div className="rounded-xl bg-white/10 p-3 text-[#F0A43A]"><BookOpen className="h-6 w-6" /></div><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0A43A]">STE SAM RISE</p><h2 className="mt-1 text-xl font-bold sm:text-2xl">{fr ? 'Catalogue produits PDF' : 'كتالوج المنتجات PDF'}</h2><p className="mt-2 text-sm text-slate-200">{fr ? 'Créez une édition datée au design du catalogue STE SAM RISE.' : 'أنشئ نسخة مؤرخة بتصميم كتالوج STE SAM RISE.'}</p></div></div>
      <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold"><BookOpen className="mr-2 inline h-4 w-4 text-[#F0A43A]" />{published.length} {fr ? 'produits publiés' : 'منتج منشور'}</div>
    </section>
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.85fr)]"><div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold text-[#10243A]">{fr ? 'Préparer le catalogue' : 'إعداد الكتالوج'}</h3><p className="mt-1 text-sm text-slate-500">{fr ? 'Choisissez la date qui apparaîtra dans le PDF.' : 'اختار التاريخ اللي غادي يبان فالكتالوج.'}</p><label htmlFor="catalog-date" className="mt-6 block text-xs font-semibold text-[#10243A]">{fr ? 'Date du catalogue' : 'تاريخ الكتالوج'}</label><input id="catalog-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 min-h-11 w-full max-w-sm rounded-lg border border-slate-300 px-3 text-sm text-[#10243A]" />{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}<button type="button" onClick={generate} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#D4A017] px-5 text-sm font-bold text-[#0B1F3A] hover:bg-[#be8e12]"><Download className="h-4 w-4" />{fr ? 'Générer le PDF' : 'إنشاء الكتالوج PDF'}</button><p className="mt-3 flex gap-2 text-xs text-slate-500"><Printer className="h-4 w-4 shrink-0" />{fr ? 'Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».' : 'فنافذة الطباعة اختار «حفظ بصيغة PDF».'}</p></div>
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="font-bold text-[#10243A]">{fr ? 'Contenu dynamique' : 'محتوى متجدد'}</h3><ul className="mt-4 space-y-3 text-sm text-slate-600"><li>✓ {fr ? 'Les produits publiés apparaissent automatiquement.' : 'المنتجات المنشورة كتدخل تلقائياً.'}</li><li>✓ {fr ? 'Les produits supprimés ou dépubliés sont exclus.' : 'المنتجات المحذوفة أو غير المنشورة كتتحيد.'}</li><li>✓ {fr ? 'Les images, prix, catégories et références viennent du site.' : 'الصور والأثمنة والفئات والمراجع من الموقع.'}</li><li>✓ {fr ? 'Couverture, sommaire, pages catégories et dernière page au format A4.' : 'غلاف وفهرس وصفحات الفئات وصفحة أخيرة بتنسيق A4.'}</li></ul></div></section>
  </div>;
}
