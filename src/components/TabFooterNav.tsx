import React from 'react';
import { TabKey } from './MainTabBar';
import { Language } from '../types';
import { ChevronLeft, ChevronRight, Home, Heart } from 'lucide-react';

interface TabFooterNavProps {
  currentTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  lang: Language;
  onOpenDonate: () => void;
}

const TAB_ORDER: { key: TabKey; bn: string; en: string }[] = [
  { key: 'home', bn: 'মূল পাতা', en: 'Home' },
  { key: 'campaigns', bn: 'চলমান প্রকল্প', en: 'Campaigns' },
  { key: 'field-work', bn: 'মাঠপর্যায়ে কাজ', en: 'Field Work' },
  { key: 'transparency', bn: 'ক্যাশ লেজার ও হিসাব', en: 'Transparency' },
  { key: 'verify-receipt', bn: 'রশিদ যাচাই', en: 'Receipt Verify' },
  { key: 'aid-apply', bn: 'সাহায্যের আবেদন', en: 'Apply Aid' },
  { key: 'volunteer', bn: 'স্বেচ্ছাসেবক ও আইডি', en: 'Volunteers' },
  { key: 'leadership', bn: 'পরিচালনা পরিষদ', en: 'Leadership' }
];

export const TabFooterNav: React.FC<TabFooterNavProps> = ({
  currentTab,
  onTabChange,
  lang,
  onOpenDonate
}) => {
  const currentIndex = TAB_ORDER.findIndex((t) => t.key === currentTab);
  const prevTab = currentIndex > 0 ? TAB_ORDER[currentIndex - 1] : null;
  const nextTab = currentIndex < TAB_ORDER.length - 1 ? TAB_ORDER[currentIndex + 1] : null;

  const handleSwitch = (key: TabKey) => {
    onTabChange(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F3F0EA] border-t border-[#E4E0D8] py-5 sm:py-6 px-4 sm:px-6 lg:px-8 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          {prevTab && (
            <button
              onClick={() => handleSwitch(prevTab.key)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm text-xs sm:text-sm font-medium text-[#1A1917] transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#57534E] shrink-0" />
              <span className="truncate max-w-[140px] sm:max-w-none">
                {lang === 'bn' ? prevTab.bn : prevTab.en}
              </span>
            </button>
          )}

          {currentTab !== 'home' && (
            <button
              onClick={() => handleSwitch('home')}
              className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm text-xs font-medium text-[#57534E] transition-colors shrink-0 cursor-pointer"
              title={lang === 'bn' ? 'মূল পাতায় যান' : 'Go to Home'}
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? 'মূল পাতা' : 'Home'}</span>
            </button>
          )}

          {nextTab ? (
            <button
              onClick={() => handleSwitch(nextTab.key)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1A1917] hover:bg-stone-800 rounded-sm text-xs sm:text-sm font-medium text-white transition-colors shrink-0 cursor-pointer"
            >
              <span className="truncate max-w-[140px] sm:max-w-none">
                {lang === 'bn' ? `পরবর্তী: ${nextTab.bn}` : `Next: ${nextTab.en}`}
              </span>
              <ChevronRight className="w-4 h-4 text-stone-300 shrink-0" />
            </button>
          ) : (
            <button
              onClick={() => handleSwitch('home')}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1A1917] hover:bg-stone-800 rounded-sm text-xs sm:text-sm font-medium text-white transition-colors shrink-0 cursor-pointer"
            >
              <span>{lang === 'bn' ? 'মূল পাতায় ফিরুন' : 'Back to Home'}</span>
              <Home className="w-4 h-4 text-stone-300 shrink-0" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          {currentTab === 'home' ? (
            <button
              onClick={() => handleSwitch('volunteer')}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors shrink-0 cursor-pointer w-full sm:w-auto"
            >
              <span>{lang === 'bn' ? 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন' : 'Join as Volunteer'}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <>
              <span className="text-xs text-[#57534E] hidden md:inline">
                {lang === 'bn' ? 'সরাসরি মানবিক তহবিলে সহায়তা:' : 'Support direct field operations:'}
              </span>
              <button
                onClick={onOpenDonate}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors shrink-0 cursor-pointer w-full sm:w-auto"
              >
                <Heart className="w-4 h-4 shrink-0" />
                <span>{lang === 'bn' ? 'অনুদান দিন' : 'Donate Now'}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
