import React from 'react';
import { Language, CentralDatabaseState } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { FOUNDATION_INFO } from '../constants/accounts';
import {
  ArrowRight,
  ShieldCheck,
  Search,
  Award,
  Users,
  HeartHandshake,
  PhoneCall,
  MapPin,
  MessageCircle
} from 'lucide-react';

interface HeroSectionProps {
  lang: Language;
  state: CentralDatabaseState;
  onNavigate: (sectionId: string) => void;
  onOpenAidTracking?: () => void;
  onOpenVolunteerCard?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  state,
  onNavigate,
  onOpenAidTracking,
  onOpenVolunteerCard
}) => {
  const t = TRANSLATIONS[lang];

  const totalLivesImpacted = state.campaigns.reduce(
    (sum, c) => sum + (c.beneficiariesImpacted || 0),
    0
  );

  const corePillars = [
    {
      num: '০১',
      numEn: '01',
      titleBn: 'জরুরি দুর্যোগ ও বন্যা ত্রাণ',
      titleEn: 'Emergency Flood & Disaster Relief',
      descBn: 'বন্যার্ত ও নদীভাঙন ক্ষতিগ্রস্ত পরিবারে বিশুদ্ধ পানি, খাদ্য ও আশ্রয় সহায়তা।',
      descEn: 'Clean water, emergency rations, and shelter assistance in flood zones.'
    },
    {
      num: '০২',
      numEn: '02',
      titleBn: 'সুবিধাবঞ্চিত শিশুদের শিক্ষা ও পুষ্টি',
      titleEn: 'Child Education & Nutrition',
      descBn: 'প্রান্তিক ও এতিম শিশুদের উন্মুক্ত পাঠশালা, বই-খাতা ও পুষ্টিকর খাবার।',
      descEn: 'Community schooling, study kits, and daily wholesome nutrition.'
    },
    {
      num: '০৩',
      numEn: '03',
      titleBn: 'বিনামূল্যে চিকিৎসা ও চক্ষু ক্যাম্প',
      titleEn: 'Free Medical & Eye Care Camps',
      descBn: 'চরাঞ্চল ও গ্রামে বিশেষজ্ঞ চিকিৎসক সেবা, ওষুধ ও ছানি অপারেশন।',
      descEn: 'Specialist health consultations, free medicine, and cataract surgeries.'
    }
  ];

  return (
    <section id="hero" className="relative bg-[#081F17] text-white overflow-hidden border-b border-[#16382C]">
      {/* Atmospheric Documentary Photography Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="./images/khurushkul_coastal_relief_1796297015078.jpg"
          alt="Ashar Alo Khurushkul Relief Field Team"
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
            <span>{lang === 'bn' ? 'অরাজনৈতিক মানবিক সংস্থা' : 'Non-Profit Humanitarian Trust'}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{FOUNDATION_INFO.regNo}</span>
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
                onClick={() => onNavigate('field-work')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-stone-100 text-[#081F17] font-bold text-sm rounded-sm transition-colors cursor-pointer shadow-md"
              >
                <span>{lang === 'bn' ? 'মাঠপর্যায়ের কার্যক্রম দেখুন' : 'Explore Field Operations'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('volunteer')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-sm border border-white/25 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4 text-emerald-300" />
                <span>{lang === 'bn' ? 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন' : 'Join as Volunteer'}</span>
              </button>
            </div>

            {/* Operational Quick Tools (Non-Financial) */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-2.5 text-xs">
              <button
                onClick={() => onNavigate('aid-apply')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-stone-100 font-medium rounded-sm border border-white/15 transition-colors cursor-pointer"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-emerald-300" />
                <span>{lang === 'bn' ? 'জরুরি সহায়তার আবেদন' : 'Apply for Aid'}</span>
              </button>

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

          {/* Right 5 Columns: Institutional Humanitarian Mission & Helpline Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-[#1A1917] rounded-sm shadow-2xl border border-stone-200 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#9A3412] block">
                    {lang === 'bn' ? 'প্রাতিষ্ঠানিক কর্মপরিকল্পনা' : 'Institutional Mandate'}
                  </span>
                  <h2 className="font-serif-editorial text-lg font-bold text-[#1A1917]">
                    {lang === 'bn' ? 'আমাদের প্রধান মানবিক সেবাসমূহ' : 'Core Humanitarian Pillars'}
                  </h2>
                </div>
                <span className="font-mono-num text-[11px] font-semibold text-[#0F3D2E]">
                  {lang === 'bn' ? 'সরাসরি সেবা' : 'Direct Field'}
                </span>
              </div>

              <div className="space-y-3">
                {corePillars.map((pillar) => (
                  <div
                    key={pillar.numEn}
                    className="p-3 bg-[#FAF8F4] border border-stone-200 rounded-sm flex items-start gap-3"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#0F3D2E] mt-0.5 shrink-0">
                      {lang === 'bn' ? pillar.num : pillar.numEn}
                    </span>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#1A1917] leading-snug">
                        {lang === 'bn' ? pillar.titleBn : pillar.titleEn}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-stone-600 mt-0.5 leading-relaxed">
                        {lang === 'bn' ? pillar.descBn : pillar.descEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#F4F1EA] border border-stone-200 rounded-sm p-3.5 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#1A1917]">
                    <PhoneCall className="w-4 h-4 text-[#0F3D2E] shrink-0" />
                    <div>
                      <span className="text-[10px] text-stone-500 block leading-none">
                        {lang === 'bn' ? 'জরুরি মানবিক ও চেয়ারম্যান হটলাইন' : 'Emergency & Chairman Hotline'}
                      </span>
                      <span className="font-mono-num font-bold text-sm text-[#0F3D2E]">
                        {FOUNDATION_INFO.emergencyHotline}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-stone-600">
                    <MapPin className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
                    <span>{lang === 'bn' ? 'খুরুশকুল, কক্সবাজার সদর' : "Khurushkul, Cox's Bazar"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-200/80">
                  <a
                    href={`tel:+${FOUNDATION_INFO.whatsappNumber}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-stone-100 text-[#0F3D2E] font-bold text-xs rounded-sm border border-stone-300 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'bn' ? 'সরাসরি কল করুন' : 'Call Now'}</span>
                  </a>
                  <a
                    href={`https://wa.me/${FOUNDATION_INFO.whatsappNumber}?text=${encodeURIComponent('আসসালামু আলাইকুম, আশার আলো মানবিক ফাউন্ডেশন সম্পর্কে যোগাযোগ করতে চাই।')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('leadership')}
                className="w-full py-2.5 bg-[#0F3D2E] hover:bg-[#09291E] text-white font-bold text-xs sm:text-sm rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>
                  {lang === 'bn' ? 'পরিচালনা পরিষদ ও পরিচিতি দেখুন' : 'Meet Foundation Leadership'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Anchored 4-Column Humanitarian Impact Bar (Non-Financial) */}
      <div className="relative bg-[#05140F]/95 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          <div className="py-5 sm:px-6 first:pl-0">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {t.kpiLivesImpacted}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-emerald-300 font-mono-num tracking-tight">
              {totalLivesImpacted.toLocaleString('en-US')}+
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'প্রান্তিক সুবিধাভোগী মানুষ' : 'Direct beneficiaries reached'}
            </span>
          </div>

          <div className="py-5 sm:px-6">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {lang === 'bn' ? 'সক্রিয় প্রকল্প' : 'Active Programs'}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono-num tracking-tight">
              {state.campaigns.length}
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'মাঠপর্যায়ে চলমান কর্মসূচি' : 'Ongoing relief initiatives'}
            </span>
          </div>

          <div className="py-5 sm:px-6">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {lang === 'bn' ? 'নিবন্ধিত স্বেচ্ছাসেবক' : 'Verified Volunteers'}
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono-num tracking-tight">
              {state.volunteers.length}+
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'সারা দেশে মানবিক কর্মী' : 'Active grassroots team'}
            </span>
          </div>

          <div className="py-5 sm:px-6 last:pr-0">
            <span className="text-xs text-stone-300 font-medium block mb-1">
              {lang === 'bn' ? 'সরকারি নিবন্ধন' : 'Govt. Registration'}
            </span>
            <div className="text-xl sm:text-2xl font-bold text-emerald-300 font-mono-num tracking-tight">
              {FOUNDATION_INFO.regNo}
            </div>
            <span className="text-[11px] text-stone-400 mt-1 block">
              {lang === 'bn' ? 'সমাজসেবা অধিদপ্তর অনুমোদিত' : 'Department of Social Services'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
