import React from 'react';
import { Heart } from 'lucide-react';
import { Language } from '../types';

interface FloatingDonateButtonProps {
  onOpenDonate: () => void;
  lang: Language;
}

export const FloatingDonateButton: React.FC<FloatingDonateButtonProps> = ({
  onOpenDonate,
  lang
}) => {
  return (
    <aside aria-label="Quick Donation" className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 max-w-[calc(100vw-2rem)]">
      <button
        onClick={onOpenDonate}
        className="flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-md shadow-lg border border-white/15 transition-colors cursor-pointer max-w-full"
        aria-label={lang === 'bn' ? 'সরাসরি অনুদান দিন' : 'Donate Now'}
      >
        <Heart className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">
          {lang === 'bn' ? 'অনুদান দিন' : 'Donate Now'}
        </span>
      </button>
    </aside>
  );
};
