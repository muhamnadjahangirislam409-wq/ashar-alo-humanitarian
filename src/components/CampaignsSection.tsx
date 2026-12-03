import React from 'react';
import { Campaign, Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { ArrowRight } from 'lucide-react';

interface CampaignsSectionProps {
  campaigns: Campaign[];
  lang: Language;
  onSelectCampaignForDonation: (campaign: Campaign) => void;
}

export const CampaignsSection: React.FC<CampaignsSectionProps> = ({
  campaigns,
  lang,
  onSelectCampaignForDonation
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="campaigns" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-10 pb-6 border-b border-[#E4E0D8]">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'মানবিক কার্যক্রম ও আপিল' : 'Humanitarian Initiatives'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {t.campaignsHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2">
            {t.campaignsSubheading}
          </p>
        </div>

        {/* Museum-Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {campaigns.map((camp) => {
            const percent = Math.min(100, Math.round((camp.raisedAmount / camp.goalAmount) * 100));

            return (
              <article
                key={camp.id}
                className="bg-white border border-[#E4E0D8] hover:border-[#0F3D2E] rounded-sm overflow-hidden transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Clean Uncluttered Image Frame */}
                  <div className="aspect-4/3 w-full overflow-hidden bg-[#F3F0EA] border-b border-[#E4E0D8]">
                    <img
                      src={camp.imageUrl}
                      alt={camp.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Unboxed Quiet Metadata Strip */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num uppercase tracking-wider mb-2.5">
                      {camp.urgencyLevel === 'high' ? (
                        <span className="text-[#9A3412] font-bold">
                          {lang === 'bn' ? 'জরুরি আপিল' : 'Urgent Appeal'}
                        </span>
                      ) : (
                        <span className="text-[#0F3D2E] font-semibold">
                          {lang === 'bn' ? 'নিয়মিত প্রকল্প' : 'Active Program'}
                        </span>
                      )}
                      <span className="text-[#D6D1C7]" aria-hidden="true">·</span>
                      <span className="text-[#78716C]">
                        {camp.beneficiariesImpacted} {lang === 'bn' ? 'জন উপকৃত' : 'impacted'}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial text-lg font-bold text-[#1A1917] leading-snug mb-2.5">
                      {camp.title[lang]}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#57534E] line-clamp-3 leading-relaxed mb-6">
                      {camp.description[lang]}
                    </p>

                    {/* Funding Progress */}
                    <div className="space-y-2 pt-4 border-t border-[#E4E0D8]">
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="font-bold text-[#0F3D2E] font-mono-num text-sm">
                          ৳{camp.raisedAmount.toLocaleString('en-US')}
                        </span>
                        <span className="text-[#78716C] font-mono-num">
                          {t.goalOf} ৳{camp.goalAmount.toLocaleString('en-US')}
                        </span>
                      </div>

                      <div className="w-full h-1 bg-[#E4E0D8] overflow-hidden">
                        <div
                          className="h-full bg-[#0F3D2E] transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#78716C] font-mono-num pt-0.5">
                        <span>{percent}% {lang === 'bn' ? 'সংগৃহীত' : 'funded'}</span>
                        <span>{camp.donorCount} {t.donorsCount}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-6 pb-6 pt-0">
                  <button
                    onClick={() => onSelectCampaignForDonation(camp)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
                  >
                    <span>{t.donateNow}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
