import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { db } from '../db/database';
import { CheckCircle2, Award } from 'lucide-react';

interface VolunteerSectionProps {
  lang: Language;
  onViewIdCard?: (volunteer: any) => void;
}

export const VolunteerSection: React.FC<VolunteerSectionProps> = ({ lang, onViewIdCard }) => {
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [district, setDistrict] = useState('ঢাকা');
  const [profession, setProfession] = useState('');
  const [skills, setSkills] = useState('ত্রাণ বিতরণ, সামাজিক সমন্বয়');

  const [isJoined, setIsJoined] = useState(false);
  const [registeredVol, setRegisteredVol] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      const created = db.registerVolunteer({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        bloodGroup,
        district: district.trim(),
        profession: profession.trim(),
        skills: skills.split(',').map((s) => s.trim()).filter(Boolean)
      });

      setSubmitting(false);
      setRegisteredVol(created);
      setIsJoined(true);
    }, 400);
  };

  return (
    <section id="volunteer" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'স্বেচ্ছাসেবী নেটওয়ার্ক' : 'Volunteer Community'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {t.volTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-2">
            {t.volSubtitle}
          </p>
        </div>

        {isJoined ? (
          <div className="bg-white border border-[#D6D1C7] rounded-sm p-8 text-center space-y-5">
            <CheckCircle2 className="w-10 h-10 text-[#0F3D2E] mx-auto" />

            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1917]">
                {lang === 'bn' ? 'স্বেচ্ছাসেবক আবেদন সফল হয়েছে' : 'Volunteer Application Received'}
              </h3>
              <p className="text-sm text-[#57534E] max-w-md mx-auto mt-1.5 leading-relaxed">
                {lang === 'bn'
                  ? 'আশার আলো পরিবারে আপনাকে স্বাগতম। আপনার জেলার মাঠপর্যায়ের সমন্বয়ক জরুরি ত্রাণ কর্মসূচি আয়োজনে আপনার সাথে যোগাযোগ করবেন।'
                  : 'Welcome to the Ashar Alo family! Our district volunteer coordinator will get in touch with you.'}
              </p>
            </div>

            {registeredVol && (
              <div className="inline-block bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-6 py-3">
                <span className="text-[11px] text-[#78716C] font-semibold block uppercase tracking-wider">
                  {lang === 'bn' ? 'আপনার বরাদ্দকৃত ভলান্টিয়ার আইডি' : 'Assigned Volunteer ID'}
                </span>
                <span className="text-lg font-mono-num font-bold text-[#0F3D2E] block mt-0.5">
                  {registeredVol.id}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {onViewIdCard && registeredVol && (
                <button
                  type="button"
                  onClick={() => onViewIdCard(registeredVol)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0F3D2E] text-white rounded-sm text-xs font-semibold hover:bg-[#0A2B20] transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'অফিসিয়াল আইডি কার্ড দেখুন ও প্রিন্ট করুন' : 'View & Print ID Card'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsJoined(false);
                  setName('');
                  setPhone('');
                  setRegisteredVol(null);
                }}
                className="px-4 py-2.5 bg-[#F3F0EA] text-[#1A1917] rounded-sm text-xs font-semibold hover:bg-stone-200 transition-colors border border-[#D6D1C7] cursor-pointer"
              >
                {lang === 'bn' ? 'অন্য আরেকটি নিবন্ধন করুন' : 'Register Another'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-sm border border-[#D6D1C7] p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'পূর্ণ নাম' : 'Full Name'} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'মোবাইল নম্বর (হোয়াটসঅ্যাপ)' : 'Mobile Number (WhatsApp)'} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="volunteer@example.com"
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldBloodGroup} <span className="text-[#9A3412]">*</span>
                </label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                >
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'বর্তমান জেলা' : 'District'} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder={lang === 'bn' ? 'কক্সবাজার সদর / খুরুশকুল / চট্টগ্রাম / ঢাকা...' : "Cox's Bazar Sadar / Khurushkul / Chattogram..."}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldProfession} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  placeholder={lang === 'bn' ? 'শিক্ষার্থী / চাকরিজীবী / চিকিৎসক' : 'Student / Professional'}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldSkills}
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: ত্রাণ প্যাকেজিং, সাঁতার, প্রাথমিক চিকিৎসা' : 'e.g. Field distribution, first aid, logistics'}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] disabled:bg-stone-400 text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
              >
                {submitting ? (lang === 'bn' ? 'নিবন্ধন হচ্ছে...' : 'Registering...') : t.btnJoinVolunteer}
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
};
