import React from 'react';
import { TabKey } from './MainTabBar';
import { Language, CentralDatabaseState, Campaign } from '../types';
import {
  ArrowRight,
  Calculator,
  Search,
  Award
} from 'lucide-react';

interface HomeQuickNavCardsProps {
  lang: Language;
  state: CentralDatabaseState;
  onNavigateTab: (tab: TabKey) => void;
  onOpenDonate?: (campaign?: Campaign) => void;
  onOpenZakat: () => void;
  onOpenAidTracking: () => void;
  onOpenVolunteerCard: () => void;
}

export const HomeQuickNavCards: React.FC<HomeQuickNavCardsProps> = ({
  lang,
  state,
  onNavigateTab,
  onOpenDonate,
  onOpenZakat,
  onOpenAidTracking,
  onOpenVolunteerCard
}) => {
  const activeCampaignsCount = state.campaigns.filter((c) => c.status === 'active' || c.status === 'urgent').length;
  const approvedDonationsCount = state.donations.filter((d) => d.status === 'approved').length;
  const volunteerCount = state.volunteers.length;

  const cards = [
    {
      index: '01',
      tab: 'campaigns' as TabKey,
      meta: lang === 'bn' ? `${activeCampaignsCount}টি সক্রিয় তহবিল` : `${activeCampaignsCount} Active Funds`,
      titleBn: 'চলমান ত্রাণ ও প্রকল্পসমূহ',
      titleEn: 'Active Relief Campaigns',
      descBn: 'শীতবস্ত্র বিতরণ, এতিমদের পুষ্টি এবং চিকিৎসা সহায়তা তহবিলে সরাসরি অংশ নিন।',
      descEn: 'Support winter relief, orphan sustenance, and critical medical funds.'
    },
    {
      index: '02',
      tab: 'field-work' as TabKey,
      meta: lang === 'bn' ? 'প্রত্যক্ষ মাঠ-চিত্র' : 'Field Documentation',
      titleBn: 'মাঠপর্যায়ে বাস্তবায়ন ও ছবি',
      titleEn: 'Field Gallery & Updates',
      descBn: 'কুড়িগ্রাম, সিলেট ও উত্তরবঙ্গে ত্রাণ হস্তান্তরের বাস্তব চিত্র ও সুবিধাভোগীদের তালিকা।',
      descEn: 'Real distribution photos and beneficiary records across flood and cold zones.'
    },
    {
      index: '03',
      tab: 'transparency' as TabKey,
      meta: lang === 'bn' ? '১০০% প্রকাশ্য অডিট' : 'Publicly Audited',
      titleBn: 'ক্যাশ লেজার ও আর্থিক হিসাব',
      titleEn: 'Public Cash Ledger & Audit',
      descBn: 'প্রতিটি টাকা প্রাপ্তি ও খরচের ভাউচারসহ প্রকাশ্য অডিট খতিয়ান।',
      descEn: 'Detailed voucher-backed records of every donation received and disbursed.'
    },
    {
      index: '04',
      tab: 'verify-receipt' as TabKey,
      meta: lang === 'bn' ? `${approvedDonationsCount}টি অনুমোদিত রশিদ` : `${approvedDonationsCount} Verified Receipts`,
      titleBn: 'রশিদ ও অনুদান যাচাই',
      titleEn: 'Receipt & Donation Verification',
      descBn: 'TrxID বা প্রেরকের ফোন নম্বর দিয়ে তাৎক্ষণিক ডিজিটাল রশিদ যাচাই ও ডাউনলোড করুন।',
      descEn: 'Lookup official sealed donation receipt by Transaction ID or phone number.'
    },
    {
      index: '05',
      tab: 'aid-apply' as TabKey,
      meta: lang === 'bn' ? 'অনলাইন আবেদন' : 'Direct Application',
      titleBn: 'জরুরি মানবিক সহায়তার আবেদন',
      titleEn: 'Request Humanitarian Aid',
      descBn: 'প্রান্তিক অসহায়দের জন্য চিকিৎসা ব্যয় বা জরুরি খাদ্য সহায়তার জন্য আবেদন করুন।',
      descEn: 'Apply for critical medical help, emergency rations, or orphan sponsorship.'
    },
    {
      index: '06',
      tab: 'volunteer' as TabKey,
      meta: lang === 'bn' ? `${volunteerCount}জন নিবন্ধিত সদস্য` : `${volunteerCount} Verified Members`,
      titleBn: 'স্বেচ্ছাসেবক দল ও ডিজিটাল আইডি',
      titleEn: 'Volunteer Team & Official ID',
      descBn: 'আমাদের মাঠপর্যায়ের মানবিক পরিবারে যুক্ত হোন ও অফিসিয়াল আইডি কার্ড সংগ্রহ করুন।',
      descEn: 'Join our frontline humanitarian team and generate verified digital ID card.'
    }
  ];

  const featuredFieldMoments = [
    {
      fig: lang === 'bn' ? 'সুনামগঞ্জ · হাওরাঞ্চল' : 'Sunamganj · Haor',
      title: lang === 'bn' ? 'নৌকাযোগে জরুরি বন্যা ত্রাণ ও বিশুদ্ধ পানি বিতরণ' : 'Emergency Boat Flood Relief & Clean Water',
      image: './images/field_boat_flood_relief_1793265729456.jpg'
    },
    {
      fig: lang === 'bn' ? 'কুড়িগ্রাম · চরাঞ্চল' : 'Kurigram · Chars',
      title: lang === 'bn' ? 'তীব্র শীতে অসহায় প্রবীণ ও বিধবাদের মাঝে শীতবস্ত্র' : 'Winter Blankets for Rural Elders & Widows',
      image: './images/field_winter_blanket_relief_1793265729800.jpg'
    },
    {
      fig: lang === 'bn' ? 'সিলেট · চক্ষু ক্যাম্প' : 'Sylhet · Eye Camp',
      title: lang === 'bn' ? 'বিনামূল্যে চক্ষু চিকিৎসা ও ২৫ জন প্রবীণের ছানি অপারেশন' : 'Free Medical Camp & Cataract Eye Surgeries',
      image: './images/campaign_flood_medical_aid_1792918378018.jpg'
    }
  ];

  return (
    <>
      {/* 1. Featured Active Humanitarian Appeals on Home */}
      <section className="py-14 sm:py-16 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-stone-200">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#9A3412] font-bold block mb-1.5">
                {lang === 'bn' ? 'অগ্রাধিকারমূলক আপিল' : 'Priority Humanitarian Appeals'}
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
                {lang === 'bn' ? 'চলমান জরুরি প্রকল্পসমূহ' : 'Active Emergency & Relief Funds'}
              </h2>
            </div>

            <button
              onClick={() => {
                onNavigateTab('campaigns');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="self-start md:self-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F3D2E] hover:underline cursor-pointer"
            >
              <span>{lang === 'bn' ? 'সকল প্রকল্প বিস্তারিত দেখুন' : 'View All Campaigns'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {state.campaigns.slice(0, 3).map((camp) => {
              const percent = Math.min(100, Math.round((camp.raisedAmount / camp.goalAmount) * 100));
              return (
                <article
                  key={camp.id}
                  className="bg-[#FAF8F4] border border-stone-300 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#0F3D2E] transition-colors"
                >
                  <div>
                    <div className="aspect-4/3 w-full overflow-hidden bg-stone-200 border-b border-stone-200">
                      <img
                        src={camp.imageUrl}
                        alt={camp.title[lang]}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-[11px] font-mono-num uppercase tracking-wider mb-2">
                        <span className={camp.urgencyLevel === 'high' ? 'text-[#9A3412] font-bold' : 'text-[#0F3D2E] font-bold'}>
                          {camp.urgencyLevel === 'high'
                            ? (lang === 'bn' ? 'জরুরি আপিল' : 'Urgent Appeal')
                            : (lang === 'bn' ? 'চলমান তহবিল' : 'Active Fund')}
                        </span>
                        <span className="text-stone-400">·</span>
                        <span className="text-stone-600">
                          {camp.beneficiariesImpacted} {lang === 'bn' ? 'উপকৃত' : 'impacted'}
                        </span>
                      </div>

                      <h3 className="font-serif-editorial text-lg font-bold text-[#1A1917] leading-snug mb-2">
                        {camp.title[lang]}
                      </h3>

                      <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed mb-5">
                        {camp.description[lang]}
                      </p>

                      <div className="space-y-1.5 pt-3 border-t border-stone-200">
                        <div className="flex justify-between text-xs font-mono-num">
                          <span className="font-bold text-[#0F3D2E]">৳{camp.raisedAmount.toLocaleString()}</span>
                          <span className="text-stone-500">
                            {lang === 'bn' ? 'লক্ষ্য:' : 'Goal:'} ৳{camp.goalAmount.toLocaleString()}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-stone-200 overflow-hidden">
                          <div className="h-full bg-[#0F3D2E]" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5">
                    <button
                      onClick={() => (onOpenDonate ? onOpenDonate(camp) : onNavigateTab('campaigns'))}
                      className="w-full py-2.5 bg-[#0F3D2E] hover:bg-[#09291E] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
                    >
                      {lang === 'bn' ? 'এই তহবিলে সহায়তা করুন' : 'Support This Fund'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Frontline Field Impact Showcase Strip */}
      <section className="py-14 sm:py-16 bg-[#141715] text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-5 border-b border-white/15">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-emerald-300 font-semibold block mb-1.5">
                {lang === 'bn' ? 'প্রামাণ্য মাঠ-প্রতিবেদন' : 'Verified Ground Operations'}
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {lang === 'bn' ? 'মাঠপর্যায়ে সরাসরি সেবা কার্যক্রম' : 'Frontline Relief in Action'}
              </h2>
            </div>

            <button
              onClick={() => {
                onNavigateTab('field-work');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="self-start md:self-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-300 hover:text-white cursor-pointer"
            >
              <span>{lang === 'bn' ? 'সম্পূর্ণ মাঠ-চিত্র দেখুন' : 'Explore Field Archive'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredFieldMoments.map((item, idx) => (
              <div key={idx} className="group bg-[#1C211E] border border-white/10 rounded-sm overflow-hidden">
                <div className="aspect-4/3 w-full overflow-hidden bg-stone-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono-num text-[11px] text-emerald-300 block mb-1.5">
                    {item.fig}
                  </span>
                  <h3 className="font-serif-editorial text-base font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Institutional Department Directory */}
      <section className="py-14 sm:py-16 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-bold block mb-1.5">
                {lang === 'bn' ? 'বিভাগভিত্তিক সূচিপত্র' : 'Institutional Directory'}
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
                {lang === 'bn' ? 'আলাদা আলাদা বিভাগে বিস্তারিত দেখুন' : 'Explore Foundation Departments'}
              </h2>
              <p className="text-sm text-stone-600 mt-1.5 max-w-2xl">
                {lang === 'bn'
                  ? 'যেকোনো বিভাগে ক্লিক করে সংশ্লিষ্ট প্রতিবেদন, লাইভ লেজার হিসাব অথবা প্রাতিষ্ঠানিক সেবাসমূহে প্রবেশ করুন।'
                  : 'Select any department to inspect dedicated field reports, live ledgers, and humanitarian services.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={onOpenZakat}
                className="px-3 py-1.5 bg-white hover:bg-stone-100 text-[#1A1917] text-xs font-semibold rounded-sm border border-stone-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-[#0F3D2E]" />
                <span>{lang === 'bn' ? 'যাকাত ক্যালকুলেটর' : 'Zakat Calculator'}</span>
              </button>
              <button
                onClick={onOpenAidTracking}
                className="px-3 py-1.5 bg-white hover:bg-stone-100 text-[#1A1917] text-xs font-semibold rounded-sm border border-stone-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 text-[#0F3D2E]" />
                <span>{lang === 'bn' ? 'আবেদন ট্র্যাকিং' : 'Track Aid'}</span>
              </button>
              <button
                onClick={onOpenVolunteerCard}
                className="px-3 py-1.5 bg-white hover:bg-stone-100 text-[#1A1917] text-xs font-semibold rounded-sm border border-stone-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 text-[#9A3412]" />
                <span>{lang === 'bn' ? 'আইডি কার্ড' : 'Volunteer ID'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-300 border border-stone-300">
            {cards.map((card) => (
              <button
                key={card.tab}
                onClick={() => {
                  onNavigateTab(card.tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-white hover:bg-[#F8F6F1] p-6 sm:p-7 transition-colors cursor-pointer flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-4">
                    <span className="font-mono-num font-bold text-[#0F3D2E] tracking-widest">
                      {card.index}
                    </span>
                    <span className="text-[11px] font-mono-num text-stone-500">
                      {card.meta}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-lg font-bold text-[#1A1917] group-hover:text-[#0F3D2E] transition-colors mb-2 leading-snug">
                    {lang === 'bn' ? card.titleBn : card.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                    {lang === 'bn' ? card.descBn : card.descEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-xs font-bold text-[#0F3D2E]">
                  <span>{lang === 'bn' ? 'বিভাগটি খুলুন' : 'Open Department'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};
