import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { HeaderPWAInstallBanner } from './HeaderPWAInstallBanner';
import { HeaderMoreMenu } from './HeaderMoreMenu';

interface HeaderProps {
  lang: Language;
  activeView: 'web' | 'android';
  onViewChange: (view: 'web' | 'android') => void;
  onOpenAdmin: () => void;
  onOpenZakat: () => void;
  onOpenAidTracking: () => void;
  onOpenVolunteerCard: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  activeView,
  onViewChange,
  onOpenAdmin,
  onOpenZakat,
  onOpenAidTracking,
  onOpenVolunteerCard,
  activeSection,
  onNavigate
}) => {
  const t = TRANSLATIONS[lang];

  const primaryLinks = [
    { id: 'home', label: lang === 'bn' ? 'মূল পাতা' : 'Home' },
    { id: 'campaigns', label: lang === 'bn' ? 'চলমান প্রকল্প' : 'Campaigns' },
    { id: 'field-work', label: lang === 'bn' ? 'মাঠপর্যায়ে কাজ' : 'Field Operations' },
    { id: 'transparency', label: lang === 'bn' ? 'আর্থিক স্বচ্ছতা' : 'Transparency' },
    { id: 'verify-receipt', label: lang === 'bn' ? 'রশিদ যাচাই' : 'Receipts' }
  ];

  return (
    <>
      <HeaderPWAInstallBanner lang={lang} />

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-2xs w-full max-w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left group cursor-pointer min-w-0 shrink-0"
          >
            <div className="w-9 h-9 rounded-sm bg-[#081F17] flex items-center justify-center text-white shrink-0">
              <img src="./icon.svg" alt="Ashar Alo Logo" className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <span className="font-serif-editorial text-base sm:text-lg font-bold tracking-tight text-[#111827] block leading-tight truncate">
                {t.brandShort}
              </span>
              <span className="text-[11px] text-stone-600 hidden sm:block leading-none mt-0.5 truncate font-medium">
                {lang === 'bn' ? 'আশার আলো মানবিক ফাউন্ডেশন' : 'Ashar Alo Humanitarian Foundation'}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-stone-600">
            {primaryLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'home' && activeSection === 'hero');
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`whitespace-nowrap transition-colors py-5 -mb-px cursor-pointer border-b-[3px] ${
                    isActive
                      ? 'text-[#081F17] border-[#0F3D2E]'
                      : 'border-transparent hover:text-[#111827]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <HeaderMoreMenu
              lang={lang}
              activeView={activeView}
              onViewChange={onViewChange}
              onOpenAdmin={onOpenAdmin}
              onOpenZakat={onOpenZakat}
              onOpenAidTracking={onOpenAidTracking}
              onOpenVolunteerCard={onOpenVolunteerCard}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </header>
    </>
  );
};
