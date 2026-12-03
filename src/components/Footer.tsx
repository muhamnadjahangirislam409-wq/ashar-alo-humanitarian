import React from 'react';
import { Language } from '../types';
import { FOUNDATION_INFO } from '../constants/accounts';
import { TRANSLATIONS } from '../constants/translations';
import { ShieldCheck, Phone, Mail, MapPin, Globe, MessageCircle } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onLanguageChange?: (lang: Language) => void;
  onOpenAdmin: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onLanguageChange,
  onOpenAdmin,
  onNavigate
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#141311] text-stone-300 pt-14 pb-10 border-t border-stone-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-stone-800">

          {/* Col 1: Foundation Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#0F3D2E] flex items-center justify-center text-white shrink-0">
                <img src="./icon.svg" alt="Ashar Alo" className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif-editorial text-white font-bold text-base">
                  {t.brandName}
                </h4>
                <p className="text-xs text-stone-400">
                  {FOUNDATION_INFO.tagline[lang]}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-md pt-1">
              {lang === 'bn'
                ? 'আশার আলো একটি অরাজনৈতিক, অলাভজনক মানবিক সংস্থা। প্রতিটি অনুদান ব্যাংকের মাধ্যমে সরাসরি প্রান্তিক মানুষের কাছে পৌঁছে দেওয়া হয়।'
                : 'Ashar Alo is an apolitical, non-profit humanitarian foundation. Every donation is audited and distributed directly to those in need.'}
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-300 pt-1 font-mono-num">
              <ShieldCheck className="w-4 h-4 text-[#4ADE80] shrink-0" />
              <span>{lang === 'bn' ? 'রেজিস্ট্রেশন:' : 'Registration:'} {FOUNDATION_INFO.regNo}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h5 className="text-white font-semibold text-xs uppercase tracking-widest">
              {lang === 'bn' ? 'গুরুত্বপূর্ণ বিভাগ' : 'Navigation'}
            </h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => onNavigate('campaigns')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navCampaigns}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('transparency')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navTransparency}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify-receipt')} className="hover:text-white transition-colors cursor-pointer">
                  {lang === 'bn' ? 'রশিদ ও অনুদান যাচাই' : 'Verify Donation Receipt'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('aid-apply')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navAidApply}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('volunteer')} className="hover:text-white transition-colors cursor-pointer">
                  {t.navVolunteer}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-3">
            <h5 className="text-white font-semibold text-xs uppercase tracking-widest">
              {lang === 'bn' ? 'যোগাযোগ ও হেল্পলাইন' : 'Contact & Helpline'}
            </h5>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                <span>{FOUNDATION_INFO.address[lang]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <a href={`tel:+${FOUNDATION_INFO.whatsappNumber}`} className="font-mono-num hover:text-white transition-colors">
                  {FOUNDATION_INFO.emergencyHotline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <a href="tel:+8801815959409" className="font-mono-num hover:text-white transition-colors">
                  {FOUNDATION_INFO.secondaryHotline}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <a href={`mailto:${FOUNDATION_INFO.email}`} className="hover:text-white transition-colors">
                  {FOUNDATION_INFO.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <a
                  href={`tel:+${FOUNDATION_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-white text-[11px] font-semibold rounded-sm border border-stone-700 transition-colors"
                >
                  <Phone className="w-3 h-3 text-emerald-400" />
                  <span>{lang === 'bn' ? 'সরাসরি কল' : 'Call'}</span>
                </a>
                <a
                  href={`https://wa.me/${FOUNDATION_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#15803D] hover:bg-[#166534] text-white text-[11px] font-semibold rounded-sm transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} {lang === 'bn' ? 'আশার আলো মানবিক ফাউন্ডেশন · সমাজসেবা নিবন্ধন: DSW/7892/2024' : 'Ashar Alo Humanitarian Foundation · Reg: DSW/7892/2024'}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {onLanguageChange && (
              <div className="flex items-center gap-1 px-2 py-1 bg-stone-900 rounded-sm text-xs font-medium border border-stone-800">
                <Globe className="w-3.5 h-3.5 text-stone-400" />
                <button
                  onClick={() => onLanguageChange('bn')}
                  className={`px-1.5 py-0.5 rounded-xs transition-colors cursor-pointer ${
                    lang === 'bn' ? 'bg-[#0F3D2E] text-white font-semibold' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  বাংলা
                </button>
                <span className="text-stone-700">|</span>
                <button
                  onClick={() => onLanguageChange('en')}
                  className={`px-1.5 py-0.5 rounded-xs transition-colors cursor-pointer ${
                    lang === 'en' ? 'bg-[#0F3D2E] text-white font-semibold' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>
            )}

            <span className="text-[11px] text-stone-400">
              {lang === 'bn' ? 'স্বতন্ত্র চার্টার্ড অডিট ফার্ম দ্বারা নিরীক্ষিত' : 'Independently Audited'}
            </span>
            <span aria-hidden="true">·</span>
            <button
              onClick={onOpenAdmin}
              className="text-stone-300 hover:text-white underline font-medium cursor-pointer"
            >
              {t.navAdmin}
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
