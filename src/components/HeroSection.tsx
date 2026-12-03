import React, { useState } from 'react';
import { Language, CentralDatabaseState, Campaign } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { ArrowRight, ShieldCheck, Calculator, Search, Award, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  lang: Language;
  state: CentralDatabaseState;
  onOpenDonate: (campaign?: Campaign, amount?: number) => void;
  onNavigate: (sectionId: string) => void;
  onOpenZakat?: () => void;
  onOpenAidTracking?: () => void;
  onOpenVolunteerCard?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  state,
  onOpenDonate,
  onNavigate,
  onOpenZakat,
  onOpenAidTracking,
  onOpenVolunteerCard
}) => {
  const t = TRANSLATIONS[lang];
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    state.campaigns[0]?.id || ''
  );
  const [quickAmount, setQuickAmount] = useState<number>(1000);

  const totalDonations = state.donations
    .filter((d) => d.status === 'approved')
    .reduce((sum, d) => sum + d.amount, 0);

  const totalExpenses = state.expenses.reduce((sum, e) => sum + e.amount, 0);

  const totalLivesImpacted = state.campaigns.reduce(
    (sum, c) => sum + (c.beneficiariesImpacted || 0),
    0
  );

  const selectedCampaign =
    state.campaigns.find((c) => c.id === selectedCampaignId) || state.campaigns[0];

  const getImpactDescription = (amt: number) => {
    if (amt >= 10000) {
      return lang === 'bn'
        ? 'একটি সম্পূর্ণ পরিবারের ঘর মেরামত ও পুনর্বাসন সহায়তা নিশ্চিত করবে।'
        : 'Covers shelter repair and rehabilitation support for an entire displaced family.';
    }
    if (amt >= 5000) {
      return lang === 'bn'
        ? 'একজন প্রান্তিক রোগীর চক্ষু ছানি অপারেশন ও জরুরি ওষুধের সম্পূর্ণ ব্যয় বহন করবে।'
        : 'Funds one complete cataract eye surgery and essential medical supplies.';
    }
    if (amt >= 2500) {
      return lang === 'bn'
        ? '৫ জন সুবিধাবঞ্চিত শিশুর এক মাসের শিক্ষা উপকরণ ও পুষ্টিকর খাদ্য জোগাবে।'
        : 'Provides one month of school kits and daily nutrition for 5 underprivileged children.';
    }
    if (amt >= 1000) {
      return lang === 'bn'
        ? 'একটি বন্যার্ত পরিবারের ৭ দিনের শুকনো খাদ্য, স্যালাইন ও বিশুদ্ধ পানি নিশ্চিত করবে।'
        : 'Supplies 7 days of dry food rations, clean water, and ORS for a flood-affected family.';
    }
    return lang === 'bn'
      ? 'বন্যার্ত ও শীতার্ত মানুষের জন্য জরুরি খাদ্য ও ওষুধ তহবিলে সরাসরি যুক্ত হবে।'
      : 'Directly funds emergency food rations and essential frontline medical supplies.';
  };

  return (
    <section id="hero" className="relative bg-[#081F17] text-white overflow-hidden border-b border-[#16382C]">
      {/* Atmospheric Documentary Photography Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="./images/hero_humanitarian_relief_1792918377873.jpg"
          alt="Ashar Alo Relief Field Team"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061812] via-[#081F17]/92 to-[#081F17]/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-10 sm:pb-12">

        {/* Top Institutional Registration Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-stone-300 pb-4 mb-8 border-b border-white/15">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-medium text-white truncate">{t.heroBadge}</span>
          </div>
          <div className="flex items-center gap-3 font-mono-num text-emerald-300">
            <span>{lang === 'bn' ? 'অডিট অখণ্ডতা: ১০০%' : 'Audit Integrity: 100%'}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{lang === 'bn' ? 'শূন্য-কমিশন ব্যবস্থা' : 'Zero Commission'}</span>
          </div>
        </div>

        {/* 12-Column Flagship Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left 7 Columns: Commanding Mission Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-emerald-300 font-semibold mb-3">
                {lang === 'bn' ? 'আশার আলো মানবিক ফাউন্ডেশন · সরাসরি ফিল্ড অপারেশন' : 'Ashar Alo Humanitarian Foundation · Direct Field Relief'}
              </p>

              <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.18] tracking-tight mb-5 text-balance">
                {t.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-stone-200 leading-relaxed max-w-[60ch]">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenDonate(selectedCampaign, quickAmount)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-stone-100 text-[#081F17] font-bold text-sm rounded-sm transition-colors cursor-pointer shadow-md"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('transparency')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-sm border border-white/25 transition-colors cursor-pointer"
              >
                <span>{t.heroCtaSecondary}</span>
              </button>
            </div>

            {/* Operational Quick Tools */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-2.5 text-xs">
              {onOpenZakat && (
                <button
                  onClick={onOpenZakat}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-stone-100 font-medium rounded-sm border border-white/15 transition-colors cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{lang === 'bn' ? 'যাকাত ক্যালকুলেটর' : 'Zakat Calculator'}</span>
                </button>
              )}

              {onOpenAidTracking && (
                <button
                  onClick={onOpenAidTracking}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-stone-100 font-medium rounded-sm border border-white/15 transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{lang === 'bn' ? 'আবেদনের অগ্রগতি ট্র্যাকিং' : 'Track Aid Status'}</span>
                </button>
              )}

              {onOpenVolunteerCard && (
                <button
                  onClick={onOpenVolunteerCard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-stone-100 font-medium rounded-sm border border-white/15 transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === 'bn' ? 'ভলান্টিয়ার আইডি কার্ড' : 'Volunteer ID Card'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Authoritative Quick-Donate & Impact Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-[#1A1917] rounded-sm shadow-2xl border border-stone-200 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#9A3412] block">
                    {lang === 'bn' ? 'সরাসরি তহবিল সহায়তা' : 'Direct Humanitarian Fund'}
                  </span>
                  <h2 className="font-serif-editorial text-lg font-bold text-[#1A1917]">
                    {lang === 'bn' ? 'আপনার অনুদানের পরিমাণ নির্বাচন করুন' : 'Select Your Contribution'}
                  </h2>
                </div>
                <span className="font-mono-num text-[11px] font-semibold text-[#0F3D2E]">
                  {lang === 'bn' ? '১০০% স্বচ্ছ' : '100% Direct'}
                </span>
              </div>

              {/* Campaign Selector */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                  {lang === 'bn' ? 'অনুদানের খাত' : 'Target Relief Fund'}
                </label>
                <select
                  value={selectedCampaignId}
                  onChange={(e) => setSelectedCampaignId(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-[#F8F7F4] border border-stone-300 rounded-sm px-3 py-2 text-[#1A1917] font-medium focus:outline-[#0F3D2E]"
                >
                  {state.campaigns.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount Presets */}
              <div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 mb-2">
                  {[500, 1000, 2500, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setQuickAmount(amt)}
                      className={`py-2 px-1 text-xs font-mono-num font-bold rounded-sm border transition-colors cursor-pointer ${
                        quickAmount === amt
                          ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                          : 'bg-[#F8F7F4] hover:bg-stone-200 text-[#1A1917] border-stone-300'
                      }`}
                    >
                      ৳{amt.toLocaleString()}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-stone-500 font-mono-num text-sm font-bold">৳</span>
                  <input
                    type="number"
                    min="50"
                    step="50"
                    value={quickAmount}
                    onChange={(e) => setQuickAmount(Number(e.target.value))}
                    aria-label={lang === 'bn' ? 'অনুদানের পরিমাণ' : 'Donation amount'}
                    className="w-full pl-8 pr-3 py-2 text-sm font-mono-num font-bold bg-[#F8F7F4] border border-stone-300 rounded-sm text-[#1A1917] focus:outline-[#0F3D2E]"
                  />
                </div>
              </div>

              {/* Impact Statement */}
              <div className="bg-[#F4F1EA] border border-stone-200 rounded-sm p-3 text-xs text-[#1A1917] flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F3D2E] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{getImpactDescription(quickAmount)}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenDonate(selectedCampaign, quickAmount)}
                className="w-full py-3 bg-[#0F3D2E] hover:bg-[#09291E] text-white font-bold text-sm rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>
                  {lang === 'bn'
                    ? `৳${quickAmount.toLocaleString()} অনুদান প্রদান করুন`
                    : `Donate ৳${quickAmount.toLocaleString()} Now`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-stone-500">
                {lang === 'bn'
                  ? 'বিকাশ, নগদ, রকেট ও ইসলামী ব্যাংক • তাৎক্ষণিক ডিজিটাল মানি রসিদ'
                  : 'bKash, Nagad, Rocket & Islami Bank · Instant verified receipt'}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Anchored 4-Column Architectural Impact Bar */}
      <div className="relative bg-[#05140F]/95 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          <div className="py-5 sm:px-6 first:pl-0">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {t.kpiTotalDonations}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-300 font-mono-num tracking-tight">
              ৳{totalDonations.toLocaleString('en-US')}
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'ব্যাংক ও এমএফএস অডিটকৃত' : 'Audited bank & MFS records'}
            </span>
          </div>

          <div className="py-5 sm:px-6">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {t.kpiTotalDisbursed}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono-num tracking-tight">
              ৳{totalExpenses.toLocaleString('en-US')}
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'ভাউচার ও রশিদ সংরক্ষিত' : 'Verified expense vouchers'}
            </span>
          </div>

          <div className="py-5 sm:px-6">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {t.kpiLivesImpacted}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono-num tracking-tight">
              {totalLivesImpacted.toLocaleString('en-US')}+
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'প্রান্তিক সুবিধাভোগী মানুষ' : 'Direct beneficiaries reached'}
            </span>
          </div>

          <div className="py-5 sm:px-6 last:pr-0">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {t.kpiTransparencyRate}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-300 font-mono-num tracking-tight">
              {lang === 'bn' ? '১০০%' : '100%'}
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'প্রকাশ্য অনলাইন খতিয়ান' : 'Open public ledger'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
