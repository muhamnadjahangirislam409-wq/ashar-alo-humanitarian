import React from 'react';
import { Language } from '../types';
import { ArrowRight } from 'lucide-react';

interface FieldGallerySectionProps {
  lang: Language;
  onOpenDonate: () => void;
}

export const FieldGallerySection: React.FC<FieldGallerySectionProps> = ({
  lang,
  onOpenDonate
}) => {
  const activities = [
    {
      id: 'field-1',
      fig: '০১',
      figEn: '01',
      title: {
        bn: 'খুরুশকুল ইউনিয়নে উপকূলীয় ক্ষতিগ্রস্ত পরিবারে খাদ্য ও বিশুদ্ধ পানি বিতরণ',
        en: "Coastal Food Rations & Clean Water Distribution in Khurushkul, Cox's Bazar"
      },
      location: { bn: 'খুরুশকুল ইউনিয়ন, কক্সবাজার সদর', en: "Khurushkul Union, Cox's Bazar Sadar" },
      date: '২০২৬-০৮-১৫',
      impact: { bn: '৪৫০ পরিবারকে চাল, ডাল ও নিরাপদ খাবার পানি প্রদান', en: '450 families reached with dry food rations and clean drinking water' },
      image: './images/khurushkul_coastal_relief_1796297015078.jpg'
    },
    {
      id: 'field-2',
      fig: '০২',
      figEn: '02',
      title: {
        bn: 'বাঁকখালী নদী চ্যানেলে নৌকাযোগে জরুরি ত্রাণ ও পানির জারিকেন পৌঁছানো',
        en: "Boat Relief Supply Delivery Along Bakkhali Channel, Khurushkul"
      },
      location: { bn: 'বাঁকখালী তীর, খুরুশকুল, কক্সবাজার', en: "Bakkhali Bank, Khurushkul, Cox's Bazar" },
      date: '২০২৬-০৯-২২',
      impact: { bn: '৩৫০ দুর্গম উপকূলীয় পরিবারে জরুরি খাদ্য ও খাবার পানি', en: '350 coastal riverine households supplied emergency rations & water' },
      image: './images/khurushkul_river_boat_aid_1796297016676.jpg'
    },
    {
      id: 'field-3',
      fig: '০৩',
      figEn: '03',
      title: {
        bn: 'খুরুশকুল কুলিয়াপাড়া ও ঘোনাপাড়ায় প্রবীণ ও বিধবাদের মাঝে শীতবস্ত্র বিতরণ',
        en: "Winter Warmth Blankets for Elders & Widows in Khurushkul"
      },
      location: { bn: 'কুলিয়াপাড়া, খুরুশকুল, কক্সবাজার সদর', en: "Kuliapara, Khurushkul, Cox's Bazar Sadar" },
      date: '২০২৬-০১-০৫',
      impact: { bn: '৬০০ জন অসহায় প্রবীণ ও বিধবা নারীকে উষ্ণ কম্বল প্রদান', en: '600 impoverished elders provided warm wool blankets' },
      image: './images/khurushkul_winter_blankets_1796297016537.jpg'
    },
    {
      id: 'field-4',
      fig: '০৪',
      figEn: '04',
      title: {
        bn: 'উপকূলীয় সুবিধাবঞ্চিত শিশুদের উন্মুক্ত পাঠশালা ও স্কুলব্যাগ উপহার',
        en: "Coastal Community Learning Center & School Kits in Khurushkul"
      },
      location: { bn: 'আশ্রয়ণ ও চরপাড়া, খুরুশকুল, কক্সবাজার', en: "Charpara, Khurushkul, Cox's Bazar" },
      date: '২০২৬-১০-১০',
      impact: { bn: '২০০ শিশুর খাতা, কলম, স্কুলব্যাগ ও শিক্ষাসহায়তা নিশ্চিতকরণ', en: '200 coastal children provided notebooks, study bags & learning support' },
      image: './images/khurushkul_children_school_1796297017113.jpg'
    },
    {
      id: 'field-5',
      fig: '০৫',
      figEn: '05',
      title: {
        bn: 'খুরুশকুল ইউনিয়নে বিনামূল্যে গ্রামীণ স্বাস্থ্য পরীক্ষা ও ওষুধ বিতরণ ক্যাম্প',
        en: "Free Village Health Checkup & Medicine Distribution Camp in Khurushkul"
      },
      location: { bn: 'খুরুশকুল সদর, কক্সবাজার জেলা', en: "Khurushkul Sadar, Cox's Bazar District" },
      date: '২০২৬-১০-১৮',
      impact: { bn: '৮৫০ জনকে ফ্রি ডাক্তারি পরামর্শ ও প্রয়োজনীয় ওষুধ বিতরণ', en: '850 patients treated with free consultations & essential medicines' },
      image: './images/khurushkul_medical_camp_1796297018566.jpg'
    }
  ];

  return (
    <section id="field-work" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Archive Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#E4E0D8]">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
              {lang === 'bn' ? 'প্রামাণ্য মাঠ-প্রতিবেদন' : 'Documentary Field Archive'}
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
              {lang === 'bn' ? 'মাঠপর্যায়ে আশার আলোর সেবা কার্যক্রম' : 'Verified Frontline Operations'}
            </h2>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              {lang === 'bn'
                ? 'প্রতিটি কার্যক্রম সরাসরি আমাদের নিবন্ধিত স্বেচ্ছাসেবক ও কর্মকর্তাদের তত্ত্বাবধানে পরিচালিত হয়—সরাসরি সুবিধাভোগীদের হাতে পৌঁছে যায় আপনার সহায়তা।'
                : 'Every operation is executed directly on the ground by verified volunteers and trustees.'}
            </p>
          </div>

          <button
            onClick={onOpenDonate}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <span>{lang === 'bn' ? 'মাঠপর্যায়ে সহায়তা পাঠান' : 'Support Field Operations'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Documentary Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {activities.map((item, idx) => (
            <article
              key={item.id}
              className={`bg-white border border-[#E4E0D8] rounded-sm overflow-hidden flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className={`w-full overflow-hidden bg-[#F3F0EA] border-b border-[#E4E0D8] ${idx === 0 ? 'aspect-16/9' : 'aspect-4/3'}`}>
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6">
                  {/* Editorial Plate Caption Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-num text-[#78716C] mb-2">
                    <span className="font-bold text-[#0F3D2E]">
                      {lang === 'bn' ? `চিত্র ${item.fig}` : `FIG. ${item.figEn}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="font-serif-editorial font-bold text-lg sm:text-xl text-[#1A1917] mb-2.5 leading-snug">
                    {item.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    <strong className="text-[#1A1917] font-semibold">
                      {lang === 'bn' ? 'অর্জিত ফলাফল: ' : 'Measured Impact: '}
                    </strong>
                    {item.impact[lang]}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3 bg-[#FAF8F4] border-t border-[#E4E0D8] flex items-center justify-between text-[11px] text-[#78716C] font-mono-num">
                <span>#FLD-{item.id.toUpperCase()}</span>
                <span className="text-[#0F3D2E] font-semibold font-bn">
                  {lang === 'bn' ? 'সরেজমিনে যাচাইকৃত' : 'Field Verified'}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
