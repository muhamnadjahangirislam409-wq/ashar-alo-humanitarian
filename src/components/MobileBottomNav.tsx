import React from 'react';
import { Home, FolderHeart, Camera, HandHeart, Users } from 'lucide-react';
import { TabKey } from './MainTabBar';
import { Language } from '../types';

interface MobileBottomNavProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  lang: Language;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onTabChange,
  lang
}) => {
  const navItems: {
    key: TabKey;
    labelBn: string;
    labelEn: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { key: 'home', labelBn: 'মূল পাতা', labelEn: 'Home', icon: Home },
    { key: 'campaigns', labelBn: 'প্রকল্প', labelEn: 'Projects', icon: FolderHeart },
    { key: 'field-work', labelBn: 'মাঠ-কাজ', labelEn: 'Field', icon: Camera },
    { key: 'aid-apply', labelBn: 'সহায়তা', labelEn: 'Aid', icon: HandHeart },
    { key: 'volunteer', labelBn: 'স্বেচ্ছাসেবক', labelEn: 'Team', icon: Users }
  ];

  const handleTap = (tab: TabKey) => {
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={lang === 'bn' ? 'মোবাইল নেভিগেশন বার' : 'Mobile Navigation Bar'}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-300 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleTap(item.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer select-none ${
                isActive ? 'text-[#0F3D2E] font-bold' : 'text-stone-500 hover:text-stone-800 font-medium'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#0F3D2E] rounded-b-full"
                />
              )}
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-[#0F3D2E]' : 'text-stone-500'}`} />
              <span className="text-[10px] leading-none truncate max-w-full">
                {lang === 'bn' ? item.labelBn : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
