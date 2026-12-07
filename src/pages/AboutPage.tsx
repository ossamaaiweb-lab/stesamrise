import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { ABOUT_WAREHOUSE_IMAGE, HERO_IMAGE } from '../shared/catalogData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { language, isRtl, t } = useLanguage();
  const { getContentBlock, getHomepageSection } = useSiteData();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const aboutCms = getContentBlock('about_us');
  const valuesCms = getContentBlock('company_values');
  const servicesCms = getContentBlock('services');
  const aboutPreviewSec = getHomepageSection('about_preview');
  const heroSec = getHomepageSection('hero');

  const pageTitle =
    (language === 'fr' ? aboutCms?.titleFr : aboutCms?.titleAr) || t.aboutPage.title;
  const pageSubtitle =
    (language === 'fr' ? aboutCms?.subtitleFr : aboutCms?.subtitleAr) || t.aboutPage.subtitle;

  const sections = [
    {
      index: '01',
      title: t.aboutPage.sections[0].title,
      body:
        (language === 'fr' ? aboutCms?.bodyFr : aboutCms?.bodyAr) ||
        t.aboutPage.sections[0].body,
    },
    {
      index: '02',
      title:
        (language === 'fr' ? aboutCms?.missionTitleFr : aboutCms?.missionTitleAr) ||
        t.aboutPage.sections[1].title,
      body:
        (language === 'fr' ? aboutCms?.missionBodyFr : aboutCms?.missionBodyAr) ||
        t.aboutPage.sections[1].body,
    },
    {
      index: '03',
      title:
        (language === 'fr' ? aboutCms?.visionTitleFr : aboutCms?.visionTitleAr) ||
        t.aboutPage.sections[2].title,
      body:
        (language === 'fr' ? aboutCms?.visionBodyFr : aboutCms?.visionBodyAr) ||
        t.aboutPage.sections[2].body,
    },
  ];

  const valuesTitle =
    (language === 'fr' ? valuesCms?.titleFr : valuesCms?.titleAr) || t.aboutPage.valuesTitle;
  const valueItems =
    valuesCms?.items && valuesCms.items.length > 0
      ? valuesCms.items.map((v) => ({
          title: language === 'fr' ? v.titleFr : v.titleAr,
          description: language === 'fr' ? v.descriptionFr : v.descriptionAr,
        }))
      : t.aboutPage.values;

  const commitmentTitle =
    (language === 'fr' ? servicesCms?.titleFr : servicesCms?.titleAr) ||
    t.aboutPage.commitmentTitle;
  const commitmentBody =
    (language === 'fr' ? servicesCms?.bodyFr : servicesCms?.bodyAr) ||
    t.aboutPage.commitmentBody;

  return (
    <div className="bg-white">
      <section className="bg-[#10243A] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold text-[#F28C28]">{t.aboutPage.eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {pageSubtitle}
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 bg-[#F4F6F8] min-h-[280px]">
            <img
              src={aboutPreviewSec?.bgImage || ABOUT_WAREHOUSE_IMAGE}
              alt={pageTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            {sections.map((section) => (
              <div
                key={section.index}
                className="p-6 bg-[#F4F6F8] border border-slate-200 rounded-xl space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-tech font-semibold text-[#1769AA]">
                  <span>{section.index}.</span>
                  <span>{section.title}</span>
                </div>
                <h2 className="text-lg font-bold text-[#10243A]">{section.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] border-y border-slate-200 py-14 lg:py-18">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10243A] mb-8">{valuesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueItems.map((val, idx) => (
              <div
                key={`${val.title}-${idx}`}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F28C28]" />
                <h3 className="text-base font-bold text-[#10243A]">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#10243A] text-white rounded-2xl overflow-hidden">
          <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-balance">{commitmentTitle}</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {commitmentBody}
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#d97719] rounded-lg transition-colors cursor-pointer"
              >
                <span>{t.aboutPage.commitmentCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[240px]">
            <img
              src={heroSec?.bgImage || HERO_IMAGE}
              alt={commitmentTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
