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
    const locale = fr ? 'fr-MA' : 'ar-MA';
    const dateText = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`));
    const name = fr ? companySettings?.companyNameFr || 'STE SAM RISE' : companySettings?.companyNameAr || 'STE SAM RISE';
    const descriptor = fr ? companySettings?.shortDescriptorFr || 'SAM RISE SARL · MARRAKECH' : companySettings?.shortDescriptorAr || 'SAM RISE SARL · مراكش';
    const logo = asset(companySettings?.logoUrl || '');
    const currency = companySettings?.currency || 'MAD';
    const categoriesById = new Map(categories.map((c) => [c.id, c]));
    const grouped = categories
      .filter((c) => published.some((p) => p.categoryId === c.id))
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .map((category) => ({ category, products: published.filter((p) => p.categoryId === category.id) }));
    const allPages = grouped.flatMap(({ category, products: items }) => {
      const chunks: Product[][] = [];
      for (let i = 0; i < items.length; i += 6) chunks.push(items.slice(i, i + 6));
      return chunks.map((itemsOnPage, i) => ({ category, items: itemsOnPage, index: i + 1, total: chunks.length }));
    });
    const price = (product: Product) => resolveProductPriceDisplay(product);
    const productPages = allPages.map((page, i) => {
      const cards = page.items.map((p) => {
        const pPrice = price(p);
        const image = asset(p.image);
        const discount = pPrice.crossedPrice && pPrice.crossedPrice > pPrice.activePrice
          ? Math.round((1 - pPrice.activePrice / pPrice.crossedPrice) * 100) : 0;
        const stock = p.availabilityStatus === 'in_stock' ? (fr ? 'En stock' : 'متوفر') : (fr ? 'Sur commande' : 'حسب الطلب');
        return `<a class="product-link" href="${esc(siteOrigin)}/products/${encodeURIComponent(p.slug)}"><article class="card"><div class="photo">${image ? `<img src="${esc(image)}" alt="${esc(p.name[language])}">` : `<span>${esc(name)}</span>`}${discount ? `<b class="discount">-${discount}%</b>` : ''}</div><div class="meta"><span>RÉF. ${esc(p.reference)}</span><span class="stock">● ${stock}</span></div><h3>${esc(p.name[language])}</h3><p class="desc">${esc(p.shortDescription[language])}</p><div class="bottom">${companySettings?.showPrices !== false ? `<div class="price">${pPrice.crossedPrice ? `<del>${pPrice.crossedPrice.toFixed(2)} ${esc(currency)}</del>` : ''}<strong>${pPrice.activePrice.toFixed(2)} <small>${esc(currency)}</small></strong><span>${esc(p.priceUnit[language])}</span></div>` : '<div></div>'}<span class="category-tag">${esc(page.category.name[language])}</span><span class="show-now">SHOW NOW →</span></div></article></a>`;
      }).join('');
      const catName = page.category.name[language];
      return `<section class="page products"><header class="runhead">${logo ? `<img src="${esc(logo)}">` : `<b>${esc(name)}</b>`}<span>${esc(name)}</span><span>${esc(dateText)}</span></header><div class="category-head"><div><small>STE SAM RISE · CATALOGUE ${esc(date.slice(0, 4))}</small><h2>${esc(catName)}</h2></div><b>${grouped.find((g) => g.category.id === page.category.id)?.products.length} ${fr ? 'références' : 'مرجع'} · ${page.index}/${page.total}</b></div><div class="grid">${cards}</div>${footer(i + 3)}</section>`;
    }).join('');
    const toc = grouped.map(({ category, products: items }, i) => `<div class="toc-row"><b>${String(i + 1).padStart(2, '0')}</b><strong>${esc(category.name[language])}</strong><i></i><span>${items.length} ${fr ? 'produits' : 'منتج'}</span></div>`).join('');
    function footer(pageNo: number) {
      return `<footer class="footer"><span>${esc(name)} · ${esc(companySettings?.cityFr || 'Marrakech')}</span><span>${esc(companySettings?.phone || '')} · ${pageNo}</span></footer>`;
    }
    const contentsPage = `<section class="page contents"><header class="runhead">${logo ? `<img src="${esc(logo)}">` : `<b>${esc(name)}</b>`}<span>${esc(name)}</span><span>${esc(dateText)}</span></header><h1>${fr ? 'Sommaire du Catalogue' : 'فهرس الكتالوج'}</h1><p class="lead">${published.length} ${fr ? 'références sélectionnées pour vous' : 'مرجع متوفر لكم'}</p><div class="toc">${toc}</div><div class="features"><div><b>01</b><strong>${fr ? 'Paiement à la livraison' : 'الدفع عند الاستلام'}</strong></div><div><b>02</b><strong>${fr ? 'Livraison rapide Maroc' : 'توصيل سريع في المغرب'}</strong></div><div><b>03</b><strong>${fr ? 'Particuliers & Pro B2B' : 'للأفراد والمهنيين'}</strong></div></div>${footer(2)}</section>`;
    const featureCards = published.slice(0, 3).map((p) => {
      const image = asset(p.image);
      const active = price(p).activePrice;
      return `<a class="featured-link" href="${esc(siteOrigin)}/products/${encodeURIComponent(p.slug)}"><div class="featured">${image ? `<img src="${esc(image)}" alt="${esc(p.name[language])}">` : ''}<b>${esc(p.name[language])}</b>${companySettings?.showPrices !== false ? `<span>${active.toFixed(2)} ${esc(currency)}</span>` : ''}</div></a>`;
    }).join('');
    const cover = `<section class="page cover"><header class="cover-brand">${logo ? `<img src="${esc(logo)}">` : ''}<div><b>${esc(name)}</b><span>${esc(descriptor)}</span></div><label>ÉDITION ${esc(date.slice(0, 4))}</label></header><div class="cover-main"><small>CATALOGUE OFFICIEL · ${companySettings?.showPrices !== false ? 'TARIFS TTC' : ''}</small><h1>${fr ? 'Éclairage Moderne & Matériel Électrique' : 'الإنارة الحديثة والمعدات الكهربائية'}</h1><p>${esc(descriptor)}</p><div class="cover-products">${featureCards}</div><div class="cover-stats"><b>${published.length}<span>${fr ? 'RÉFÉRENCES' : 'مرجع'}</span></b><b>${grouped.length}<span>${fr ? 'CATÉGORIES' : 'فئات'}</span></b><b>${esc(dateText)}<span>${fr ? 'DATE DU CATALOGUE' : 'تاريخ الكتالوج'}</span></b></div></div><footer>${esc(companySettings?.phone || '')}　 ·　 ${esc(companySettings?.cityFr || 'Marrakech')}　 ·　 ${esc(new URL(siteOrigin).host)}</footer></section>`;
    const lastPage = `<section class="page closing"><div class="closing-inner">${logo ? `<img src="${esc(logo)}">` : ''}<small>STE SAM RISE · ${esc(date.slice(0, 4))}</small><h1>${fr ? 'Prêt à Commander ?' : 'هل أنت مستعد للطلب؟'}</h1><p>${fr ? 'Contactez-nous pour vos besoins en éclairage et matériel électrique.' : 'تواصلوا معنا لطلبات الإنارة والمعدات الكهربائية.'}</p><div class="contact-grid"><div><small>${fr ? 'TÉLÉPHONE & WHATSAPP' : 'الهاتف وواتساب'}</small><b>${esc(companySettings?.phone || '')}</b></div><div><small>WEB</small><b>${esc(new URL(siteOrigin).host)}</b></div><div><small>${fr ? 'SHOWROOM' : 'المعرض'}</small><b>${esc(companySettings?.addressFr || companySettings?.cityFr || 'Marrakech')}</b></div><div><small>${fr ? 'LIVRAISON' : 'التوصيل'}</small><b>${fr ? 'Partout au Maroc' : 'جميع أنحاء المغرب'}</b></div></div></div><footer>${esc(name)} · ${esc(descriptor)}</footer></section>`;
    const html = `<!doctype html><html lang="${language}" dir="${fr ? 'ltr' : 'rtl'}"><head><meta charset="utf-8"><base href="${esc(siteOrigin)}/"><title>STE_SAM_RISE_Catalogue_${esc(date)}</title><style>
      @page{size:A4 portrait;margin:0}*{box-sizing:border-box}html,body{margin:0;color:#10243a;font-family:Arial,"Noto Sans Arabic",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:white;padding:13mm 14mm 16mm}.cover{padding:0;background:#0b1f3a;color:white;display:flex;flex-direction:column}.cover-brand{height:38mm;padding:9mm 14mm;display:flex;align-items:center;gap:5mm;border-bottom:1px solid #ffffff30}.cover-brand img{width:37mm;height:20mm;object-fit:contain;background:white;border-radius:2mm;padding:2mm}.cover-brand div{display:grid;gap:2mm}.cover-brand div b{font-size:18pt}.cover-brand div span{color:#cad5e2;font-size:9pt}.cover-brand label{margin-inline-start:auto;background:#e4a132;color:#0b1f3a;padding:3mm 4mm;border-radius:2mm;font-size:9pt;font-weight:bold}.cover-main{padding:12mm 14mm;flex:1;display:flex;flex-direction:column}.cover-main>small{color:#f0a43a;font-weight:bold;letter-spacing:1.3pt}.cover h1{font-size:34pt;line-height:1.12;max-width:160mm;margin:6mm 0 2mm}.cover-main>p{color:#cfdae6;font-size:12pt}.cover-products{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:10mm}.featured{height:65mm;background:#fff;border-radius:3mm;padding:3mm;color:#10243a;display:flex;flex-direction:column;gap:2mm;overflow:hidden}.featured img{width:100%;height:42mm;object-fit:contain}.featured b{font-size:9pt}.featured span{font-size:9pt;font-weight:bold;color:#a96512}.cover-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:auto;border-top:1px solid #ffffff40;padding-top:6mm}.cover-stats b{font-size:20pt}.cover-stats span{display:block;font-size:7pt;color:#bdcada;margin-top:1mm}.cover>footer{padding:7mm 14mm;border-top:1px solid #ffffff40;font-size:8pt;color:#d8e1ea}.runhead{height:18mm;display:flex;align-items:center;gap:3mm;border-bottom:1px solid #dce3e9;color:#0b1f3a;font-size:9pt;font-weight:bold}.runhead img{height:12mm;width:23mm;object-fit:contain}.runhead span:last-child{margin-inline-start:auto;color:#69788a;font-weight:normal}.contents h1{font-size:25pt;margin:15mm 0 2mm;color:#0b1f3a}.lead{color:#65758a;margin:0 0 12mm}.toc{display:grid;gap:8mm}.toc-row{display:flex;align-items:center;gap:4mm}.toc-row>b{color:#dfa132;font-size:12pt}.toc-row>strong{font-size:13pt}.toc-row>i{flex:1;border-bottom:1px dotted #9aa8b7}.toc-row>span{color:#68788a;font-size:9pt}.features{position:absolute;bottom:28mm;left:14mm;right:14mm;display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}.features div{height:30mm;background:#0b1f3a;border-radius:2mm;color:white;padding:4mm;display:flex;flex-direction:column;justify-content:space-between}.features b{color:#f0a43a}.features strong{font-size:9pt}.footer{position:absolute;bottom:7mm;left:14mm;right:14mm;border-top:1px solid #dce3e9;padding-top:3mm;display:flex;justify-content:space-between;font-size:7pt;color:#718095}.category-head{height:25mm;margin:4mm 0;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #e0a137}.category-head small{font-size:7pt;color:#b37920;letter-spacing:.8pt}.category-head h2{margin:1mm 0;font-size:18pt;color:#0b1f3a}.category-head>b{font-size:8pt;color:#6b7c8e}.grid{height:207mm;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:4mm}.product-link{display:block;min-width:0;min-height:0;color:inherit;text-decoration:none}.featured-link{display:block;color:inherit;text-decoration:none}.card{height:100%;border:1px solid #e1e6eb;border-radius:2mm;overflow:hidden;display:flex;flex-direction:column;padding:3mm;min-height:0}.photo{height:56mm;background:#f5f6f7;position:relative;display:flex;align-items:center;justify-content:center}.photo img{width:100%;height:100%;object-fit:contain}.photo>span{font-size:8pt;color:#718095}.discount{position:absolute;top:2mm;inset-inline-start:2mm;background:#efb33e;color:#0b1f3a;padding:1.5mm;border-radius:1mm}.meta{display:flex;justify-content:space-between;margin-top:2mm;font-size:6.5pt;color:#63758a}.stock{color:#32835d}.card h3{font-size:10pt;line-height:1.2;margin:2mm 0;color:#10243a}.desc{font-size:7pt;line-height:1.35;color:#67788a;max-height:13mm;overflow:hidden;margin:0}.bottom{margin-top:auto;padding-top:2mm;display:flex;justify-content:space-between;align-items:end}.price{display:flex;flex-direction:column;direction:ltr;align-items:start}.price del{font-size:7pt;color:#8492a1}.price strong{font-size:12pt;color:#0b1f3a}.price small{font-size:7pt}.price>span{font-size:6pt;color:#778596}.category-tag{font-size:6pt;color:#b47923}.show-now{display:inline-block;margin-inline-start:auto;background:#0b1f3a;color:#fff;border-radius:1.5mm;padding:2mm 2.5mm;font-size:6.5pt;font-weight:700;white-space:nowrap}.closing{background:#0b1f3a;color:white;display:flex;align-items:center;justify-content:center;text-align:center}.closing-inner{width:100%;padding:15mm}.closing-inner>img{width:45mm;height:22mm;object-fit:contain;background:#fff;padding:2mm;border-radius:2mm}.closing-inner>small{display:block;color:#f0a43a;margin-top:8mm;letter-spacing:1pt}.closing h1{font-size:32pt;margin:5mm 0}.closing-inner>p{color:#cad5e2}.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:12mm;text-align:start}.contact-grid div{padding:5mm;border:1px solid #ffffff40;border-radius:2mm}.contact-grid small{display:block;color:#f0a43a;margin-bottom:2mm;font-size:7pt}.contact-grid b{font-size:10pt}.closing>footer{position:absolute;bottom:10mm;color:#cad5e2;font-size:8pt}@media screen{body{background:#e8edf2;padding:10mm}.page{margin:0 auto 10mm;box-shadow:0 4px 20px #0b1f3a22}}
      </style></head><body>${cover}${contentsPage}${productPages}${lastPage}<script>window.addEventListener('load',async()=>{await Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,6000))]);setTimeout(()=>window.print(),300)})</script></body></html>`;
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
