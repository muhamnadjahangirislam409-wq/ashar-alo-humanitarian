import React from 'react';
import { Language } from '../types';
import {
  ChevronRight,
  ChevronLeft,
  Globe,
  Heart
} from 'lucide-react';

export type TabKey =
  | 'home'
  | 'campaigns'
  | 'field-work'
  | 'transparency'
  | 'verify-receipt'
  | 'aid-apply'
  | 'volunteer'
  | 'leadership';

interface MainTabBarProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenDonate: () => void;
  campaignCount?: number;
  unverifiedReceiptsCount?: number;
  volunteerCount?: number;
}

interface TabItem {
  key: TabKey;
  labelBn: string;
  labelEn: string;
  meta?: string;
}

export const MainTabBar: React.FC<MainTabBarProps> = ({
  activeTab,
  onTabChange,
  lang,
  onLanguageChange,
  onOpenDonate,
  campaignCount = 3,
  volunteerCount = 4
}) => {
  const tabs: TabItem[] = [
    { key: 'home', labelBn: 'মূল পাতা', labelEn: 'Home' },
    {
      key: 'campaigns',
      labelBn: 'চলমান প্রকল্প',
      labelEn: 'Campaigns',
      meta: `${campaignCount}`
    },
    { key: 'field-work', labelBn: 'মাঠপর্যায়ে কাজ', labelEn: 'Field Work' },
    {
      key: 'transparency',
      labelBn: 'ক্যাশ লেজার ও হিসাব',
      labelEn: 'Transparency'
    },
    { key: 'verify-receipt', labelBn: 'রশিদ যাচাই', labelEn: 'Receipt Verify' },
    { key: 'aid-apply', labelBn: 'সাহায্যের আবেদন', labelEn: 'Apply Aid' },
    {
      key: 'volunteer',
      labelBn: 'স্বেচ্ছাসেবক ও আইডি',
      labelEn: 'Volunteers',
      meta: `${volunteerCount}`
    },
    { key: 'leadership', labelBn: 'পরিচালনা পরিষদ', labelEn: 'Leadership' }
  ];

  const currentIndex = tabs.findIndex((t) => t.key === activeTab);

  return (
    <div className="bg-white border-b border-stone-300 w-full max-w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Crisp High-Contrast Horizontal Tab Strip */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 border-b border-stone-200">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  onTabChange(tab.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#081F17] text-white font-semibold shadow-2xs'
                    : 'text-stone-700 hover:bg-stone-100 hover:text-[#111827] font-medium'
                }`}
                aria-selected={isActive}
                role="tab"
              >
                <span>{lang === 'bn' ? tab.labelBn : tab.labelEn}</span>
                {tab.meta && (
                  <span className={`font-mono-num text-[11px] ${isActive ? 'text-emerald-300' : 'text-stone-500'}`}>
                    · {tab.meta}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* High-Contrast Utility Strip: Context + Language Toggle + Direct Donate CTA */}
        <div className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-num text-[11px] uppercase tracking-wider text-stone-500 hidden sm:inline">
              {lang === 'bn' ? `বিভাগ ০${currentIndex + 1}/০${tabs.length}` : `Section 0${currentIndex + 1}/0${tabs.length}`}
            </span>
            <span className="font-bold text-[#111827] truncate">
              {lang === 'bn' ? tabs[currentIndex]?.labelBn : tabs[currentIndex]?.labelEn}
            </span>

            <div className="flex items-center gap-2 border-l border-stone-300 pl-3">
              {currentIndex > 0 && (
                <button
                  onClick={() => {
                    onTabChange(tabs[currentIndex - 1].key);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-0.5 text-stone-600 hover:text-[#111827] transition-colors cursor-pointer font-medium"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{lang === 'bn' ? 'আগের' : 'Prev'}</span>
                </button>
              )}
              {currentIndex < tabs.length - 1 && (
                <button
                  onClick={() => {
                    onTabChange(tabs[currentIndex + 1].key);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-0.5 text-[#0F3D2E] hover:text-[#081F17] font-semibold transition-colors cursor-pointer"
                >
                  <span className="hidden md:inline">{lang === 'bn' ? 'পরবর্তী' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="inline-flex items-center bg-[#F4F1EA] border border-stone-300 rounded-sm p-0.5">
              <Globe className="w-3.5 h-3.5 text-stone-500 ml-1.5 mr-1 shrink-0" />
              <button
                onClick={() => onLanguageChange('bn')}
                className={`px-2 py-0.5 text-[11px] rounded-xs transition-colors cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#081F17] text-white font-semibold'
                    : 'text-stone-700 hover:text-[#111827]'
                }`}
              >
                বাংলা
              </button>
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-0.5 text-[11px] rounded-xs transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#081F17] text-white font-semibold'
                    : 'text-stone-700 hover:text-[#111827]'
                }`}
              >
                ENG
              </button>
            </div>

            <button
              onClick={onOpenDonate}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0F3D2E] hover:bg-[#081F17] text-white rounded-sm text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
            >
              <Heart className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? 'অনুদান দিন' : 'Donate'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
