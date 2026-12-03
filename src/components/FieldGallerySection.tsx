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
        bn: 'সুনামগঞ্জ ও সিলেট হাওরাঞ্চলে জরুরি নৌকাযোগে বন্যা ত্রাণ বিতরণ',
        en: 'Emergency Boat Flood Relief in Sunamganj & Sylhet Haor'
      },
      location: { bn: 'তাহিরপুর ও শাল্লা, সুনামগঞ্জ', en: 'Tahirpur & Shalla, Sunamganj' },
      date: '২০২৬-০৮-১৫',
      impact: { bn: '৪৫০ পরিবারকে শুকনো খাবার ও পানি বিশুদ্ধকরণ ট্যাবলেট', en: '450 families reached with food and water purification kits' },
      image: './images/field_boat_flood_relief_1793265729456.jpg'
    },
    {
      id: 'field-2',
      fig: '০২',
      figEn: '02',
      title: {
        bn: 'কুড়িগ্রাম ও উলিপুর চরাঞ্চলে তীব্র শীতে কম্বল ও সোয়েটার বিতরণ',
        en: 'Winter Warmth Blankets & Sweaters in Rural Kurigram'
      },
      location: { bn: 'উলিপুর ও চিলমারী, কুড়িগ্রাম', en: 'Ulipur & Chilmari, Kurigram' },
      date: '২০২৬-০১-০৫',
      impact: { bn: '৬০০ জন অসহায় প্রবীণ ও বিধবা নারীকে উষ্ণ বস্ত্র প্রদান', en: '600 impoverished elders provided warm blankets' },
      image: './images/field_winter_blanket_relief_1793265729800.jpg'
    },
    {
      id: 'field-3',
      fig: '০৩',
      figEn: '03',
      title: {
        bn: 'উত্তরবঙ্গে নদীভাঙন কবলিত পরিবারগুলোর মাঝে শুকনো খাদ্য ও টিন বিতরণ',
        en: 'Emergency Food Supplies & Shelter Sheets for River Erosion Victims'
      },
      location: { bn: 'রংপুর ও গাইবান্ধা চরাঞ্চল', en: 'Rangpur & Gaibandha' },
      date: '২০২৬-০৯-২২',
      impact: { bn: '৩৫০ পরিবারের পুনর্বাসনে গৃহনির্মাণ সহায়তা', en: '350 families supported with food & corrugated tin sheets' },
      image: './images/hero_humanitarian_relief_1792918377873.jpg'
    },
    {
      id: 'field-4',
      fig: '০৪',
      figEn: '04',
      title: {
        bn: 'সুবিধাবঞ্চিত শিশুদের জন্য উন্মুক্ত পাঠশালা ও স্কুলব্যাগ বিতরণ',
        en: 'Open-Air Community School & School Kits for Slum Children'
      },
      location: { bn: 'মিরপুর বেড়িবাঁধ ও গাবতলী কলোনি, ঢাকা', en: 'Mirpur & Gabtoli, Dhaka' },
      date: '২০২৬-১০-১০',
      impact: { bn: '২০০ শিশুর খাতা, কলম, বই ও দৈনিক পুষ্টিকর টিফিন নিশ্চিতকরণ', en: '200 children provided notebooks, study bags & daily nutritious snack' },
      image: './images/campaign_children_education_1792918378620.jpg'
    },
    {
      id: 'field-5',
      fig: '০৫',
      figEn: '05',
      title: {
        bn: 'বিনামূল্যে চক্ষু ছানি পরীক্ষা ও ২৫ জন প্রবীণের সফল লেন্স সংযোজন',
        en: 'Free Eye Health Camp & Cataract Surgeries for Impoverished Elders'
      },
      location: { bn: 'গোয়াইনঘাট, সিলেট', en: 'Gowainghat, Sylhet' },
      date: '২০২৬-১০-১৮',
      impact: { bn: '৮৫০ জনকে ফ্রি ব্যবস্থাপত্র ও বিনামূল্যে ওষুধ বিতরণ', en: '850 patients treated with free diagnostic & surgical care' },
      image: './images/campaign_flood_medical_aid_1792918378018.jpg'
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
