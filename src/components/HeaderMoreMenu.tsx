import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import {
  Calculator,
  Smartphone,
  Globe,
  Shield,
  Search,
  Award,
  Heart,
  ChevronRight,
  Lock,
  X
} from 'lucide-react';

interface HeaderMoreMenuProps {
  lang: Language;
  activeView: 'web' | 'android';
  onViewChange: (view: 'web' | 'android') => void;
  onOpenAdmin: () => void;
  onOpenZakat: () => void;
  onOpenAidTracking: () => void;
  onOpenVolunteerCard: () => void;
  onOpenDonate?: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeaderMoreMenu: React.FC<HeaderMoreMenuProps> = ({
  lang,
  activeView,
  onViewChange,
  onOpenAdmin,
  onOpenZakat,
  onOpenAidTracking,
  onOpenVolunteerCard,
  onOpenDonate,
  onNavigate
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleAction = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`px-3 py-1.5 rounded-sm transition-colors flex items-center gap-2 cursor-pointer border ${
          isOpen
            ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
            : 'bg-white hover:bg-[#F3F0EA] text-[#1A1917] border-[#D6D1C7]'
        }`}
        aria-label={isOpen ? (lang === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu') : (lang === 'bn' ? 'মেনু খুলুন' : 'Open menu')}
        aria-expanded={isOpen}
        title={isOpen ? (lang === 'bn' ? 'বন্ধ করুন' : 'Close') : (lang === 'bn' ? 'মেনু ও সেবা সমূহ' : 'Menu & Tools')}
      >
        {isOpen ? (
          <X className="w-4 h-4 shrink-0" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        )}
        <span className="text-xs font-semibold tracking-wide">
          {isOpen ? (lang === 'bn' ? 'বন্ধ' : 'Close') : (lang === 'bn' ? 'মেনু' : 'Menu')}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-md bg-white shadow-xl border border-[#D6D1C7] z-50 overflow-hidden">
          <div className="bg-[#1A1917] text-[#FAF8F4] px-4 py-3 flex items-center justify-between border-b border-stone-800">
            <span className="text-xs font-semibold tracking-wider uppercase">
              {lang === 'bn' ? 'বিভাগ ও প্রাতিষ্ঠানিক সেবা' : 'Directory & Services'}
            </span>
            <span className="text-[11px] font-mono-num text-stone-400">
              DSW/7892
            </span>
          </div>

          <div className="p-2.5 space-y-1 text-xs max-h-[75vh] overflow-y-auto">
            <div className="pb-2 mb-2 border-b border-[#E4E0D8]">
              <span className="text-[10px] font-semibold text-[#78716C] uppercase tracking-widest px-2 block mb-1.5">
                {lang === 'bn' ? 'বিভাগসমূহ' : 'Foundation Sections'}
              </span>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { id: 'home', bn: 'মূল পাতা', en: 'Home' },
                  { id: 'campaigns', bn: 'চলমান প্রকল্প', en: 'Campaigns' },
                  { id: 'field-work', bn: 'মাঠপর্যায়ে কাজ', en: 'Field Work' },
                  { id: 'transparency', bn: 'ক্যাশ লেজার', en: 'Transparency' },
                  { id: 'verify-receipt', bn: 'রশিদ যাচাই', en: 'Track Receipt' },
                  { id: 'aid-apply', bn: 'সাহায্যের আবেদন', en: 'Apply Aid' },
                  { id: 'volunteer', bn: 'স্বেচ্ছাসেবক', en: 'Volunteers' },
                  { id: 'leadership', bn: 'পরিচালনা পরিষদ', en: 'Leadership' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleAction(() => onNavigate(item.id))}
                    className="px-2.5 py-1.5 rounded-sm bg-[#FAF8F4] hover:bg-[#0F3D2E] text-[#1A1917] hover:text-white text-left text-xs font-medium transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? item.bn : item.en}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-[10px] font-semibold text-[#78716C] uppercase tracking-widest px-2 block mb-1">
              {lang === 'bn' ? 'বিশেষ সেবা ও পোর্টাল' : 'Tools & Governance'}
            </span>

            <button
              onClick={() => handleAction(onOpenZakat)}
              className="w-full flex items-center justify-between p-2 rounded-sm hover:bg-[#F3F0EA] text-[#1A1917] transition-colors cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4 h-4 text-[#0F3D2E] shrink-0" />
                <div>
                  <span className="font-semibold block text-[#1A1917]">
                    {lang === 'bn' ? 'যাকাত ক্যালকুলেটর' : 'Zakat Calculator'}
                  </span>
                  <span className="text-[11px] text-[#78716C] block">
                    {lang === 'bn' ? 'নিসাবভিত্তিক শরিয়াহ সম্মত হিসাব' : 'Shariah Nisab calculation'}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#0F3D2E]" />
            </button>

            <button
              onClick={() => handleAction(onOpenAidTracking)}
              className="w-full flex items-center justify-between p-2 rounded-sm hover:bg-[#F3F0EA] text-[#1A1917] transition-colors cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-[#0F3D2E] shrink-0" />
                <div>
                  <span className="font-semibold block text-[#1A1917]">
                    {lang === 'bn' ? 'সাহায্য আবেদন ট্র্যাকিং' : 'Track Aid Status'}
                  </span>
                  <span className="text-[11px] text-[#78716C] block">
                    {lang === 'bn' ? 'আবেদনের বর্তমান ধাপ ও ভেরিফিকেশন' : '5-stage real-time verification'}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#0F3D2E]" />
            </button>

            <button
              onClick={() => handleAction(onOpenVolunteerCard)}
              className="w-full flex items-center justify-between p-2 rounded-sm hover:bg-[#F3F0EA] text-[#1A1917] transition-colors cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#0F3D2E] shrink-0" />
                <div>
                  <span className="font-semibold block text-[#1A1917]">
                    {lang === 'bn' ? 'ভলান্টিয়ার আইডি কার্ড' : 'Volunteer ID Card'}
                  </span>
                  <span className="text-[11px] text-[#78716C] block">
                    {lang === 'bn' ? 'বারকোডযুক্ত অফিসিয়াল কার্ড প্রিন্ট' : 'Printable verified ID card'}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-[#0F3D2E]" />
            </button>

            <div className="border-t border-[#E4E0D8] my-1.5" />

            <button
              onClick={() => handleAction(() => onViewChange(activeView === 'web' ? 'android' : 'web'))}
              className="w-full flex items-center justify-between p-2 rounded-sm hover:bg-[#F3F0EA] text-[#1A1917] transition-colors cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2.5">
                {activeView === 'web' ? (
                  <Smartphone className="w-4 h-4 text-[#57534E] shrink-0" />
                ) : (
                  <Globe className="w-4 h-4 text-[#57534E] shrink-0" />
                )}
                <div>
                  <span className="font-semibold block text-[#1A1917]">
                    {activeView === 'web'
                      ? (lang === 'bn' ? 'অ্যান্ড্রয়েড অ্যাপ ভিউ' : 'Android App View')
                      : (lang === 'bn' ? 'ওয়েব পোর্টাল ভিউ' : 'Web Portal View')}
                  </span>
                  <span className="text-[11px] text-[#78716C] block">
                    {activeView === 'web'
                      ? (lang === 'bn' ? 'মোবাইল অ্যাপ প্রিভিউ' : 'Mobile client preview')
                      : (lang === 'bn' ? 'ওয়েব পোর্টালে ফিরুন' : 'Return to web portal')}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono-num uppercase text-[#78716C]">
                {activeView === 'web' ? 'App' : 'Web'}
              </span>
            </button>

            <button
              onClick={() => handleAction(onOpenAdmin)}
              className="w-full flex items-center justify-between p-2 rounded-sm hover:bg-[#F3F0EA] text-[#1A1917] transition-colors cursor-pointer group text-left"
            >
              <div className="flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-[#9A3412] shrink-0" />
                <div>
                  <span className="font-semibold block text-[#1A1917]">
                    {lang === 'bn' ? 'প্রশাসনিক ও অডিট প্যানেল' : 'Admin & Audit Portal'}
                  </span>
                  <span className="text-[11px] text-[#78716C] block">
                    {lang === 'bn' ? 'অডিট, ভেরিফিকেশন ও অনুমোদন' : 'Reconciliation & approvals'}
                  </span>
                </div>
              </div>
              <Lock className="w-3.5 h-3.5 text-[#9A3412] shrink-0" />
            </button>
          </div>

          <div className="bg-[#FAF8F4] border-t border-[#E4E0D8] px-3.5 py-2.5 flex items-center justify-between text-[11px] text-[#57534E]">
            <span className="font-mono-num">DSW/7892/2024</span>
            {onOpenDonate && (
              <button
                onClick={() => handleAction(onOpenDonate)}
                className="text-[#0F3D2E] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Heart className="w-3 h-3" />
                <span>{lang === 'bn' ? 'অনুদান' : 'Donate'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
