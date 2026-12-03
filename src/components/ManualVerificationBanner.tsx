import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { PaymentAccountsList } from './PaymentAccountsList';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface ManualVerificationBannerProps {
  lang: Language;
  onOpenDonate: () => void;
}

export const ManualVerificationBanner: React.FC<ManualVerificationBannerProps> = ({
  lang,
  onOpenDonate
}) => {
  const t = TRANSLATIONS[lang];

  const steps = [
    {
      num: '01',
      title: t.step1Title,
      desc: t.step1Desc,
      note: lang === 'bn' ? 'বিকাশ, নগদ, রকেট বা ইসলামী ব্যাংক' : 'MFS Merchant or Direct Bank Deposit'
    },
    {
      num: '02',
      title: t.step2Title,
      desc: t.step2Desc,
      note: lang === 'bn' ? 'লেনদেন শেষে TrxID ও নম্বর জমা' : 'Submit TrxID & sender details'
    },
    {
      num: '03',
      title: t.step3Title,
      desc: t.step3Desc,
      note: lang === 'bn' ? 'অফিসিয়াল সিলযুক্ত ডিজিটাল মানি রসিদ' : 'Sealed official money receipt issued'
    }
  ];

  return (
    <section className="bg-[#F4F1EA] border-b border-stone-300 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Institutional Verification Statement */}
        <div className="bg-white border border-stone-300 rounded-sm p-6 sm:p-8 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#0F3D2E] text-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#9A3412] block mb-1">
                {lang === 'bn' ? 'নিরাপদ ও সরাসরি ব্যাংকিং চ্যানেল' : 'Verified Institutional Channels'}
              </span>
              <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#1A1917] mb-2">
                {t.manualVerificationNoticeTitle}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed max-w-4xl">
                {t.manualVerificationNoticeText}
              </p>
            </div>
          </div>
        </div>

        {/* Direct Official Corporate Accounts Showcase */}
        <div className="bg-white border border-stone-300 rounded-sm p-6 sm:p-8 shadow-xs">
          <PaymentAccountsList
            lang={lang}
            onSelectAccount={() => onOpenDonate()}
          />
        </div>

        {/* 3-Step Hairline Protocol Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-bold block mb-1.5">
                {lang === 'bn' ? 'অর্থনৈতিক প্রক্রিয়া' : 'Verification Protocol'}
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
                {t.donationSectionTitle}
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                {t.donationSectionSubtitle}
              </p>
            </div>

            <button
              onClick={onOpenDonate}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F3D2E] hover:bg-[#09291E] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              <span>{lang === 'bn' ? 'অনুদান ও TrxID জমা দিন' : 'Submit Donation TrxID'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stone-300 border border-stone-300">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-num text-xs font-bold text-[#0F3D2E] tracking-widest block mb-3">
                    {lang === 'bn' ? `ধাপ ${step.num}` : `STEP ${step.num}`}
                  </span>
                  <h4 className="font-serif-editorial text-lg font-bold text-[#1A1917] mb-2 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-stone-200 text-xs font-medium text-stone-500">
                  {step.note}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
