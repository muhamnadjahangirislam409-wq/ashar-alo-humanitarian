import React, { useState } from 'react';
import { Language, AidRequestType } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { db } from '../db/database';
import { CheckCircle2, Search } from 'lucide-react';

interface AidRequestSectionProps {
  lang: Language;
  onTrackAid?: (token: string) => void;
}

export const AidRequestSection: React.FC<AidRequestSectionProps> = ({ lang, onTrackAid }) => {
  const t = TRANSLATIONS[lang];

  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [nid, setNid] = useState('');
  const [aidType, setAidType] = useState<AidRequestType>('medical');
  const [income, setIncome] = useState<number>(5000);
  const [familyMembers, setFamilyMembers] = useState<number>(4);
  const [requestedAmount, setRequestedAmount] = useState<number>(15000);
  const [description, setDescription] = useState('');

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedToken, setSubmittedToken] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      const created = db.submitAidRequest({
        applicantName: applicantName.trim(),
        phone: phone.trim(),
        district: district.trim(),
        nidOrBirthCert: nid.trim(),
        aidType,
        monthlyIncome: Number(income),
        familyMembers: Number(familyMembers),
        requestedAmount: Number(requestedAmount),
        description: description.trim()
      });

      setSubmitting(false);
      setSubmittedToken(created.id);
      setIsSubmitted(true);
    }, 400);
  };

  return (
    <section id="aid-apply" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'মানবিক সহায়তা ডেস্ক' : 'Humanitarian Aid Support'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {t.aidApplyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-2 leading-relaxed">
            {t.aidApplySubtitle}
          </p>
        </div>

        {isSubmitted ? (
          <div className="bg-white border border-[#D6D1C7] rounded-sm p-8 text-center space-y-5">
            <CheckCircle2 className="w-10 h-10 text-[#0F3D2E] mx-auto" />

            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1917]">
                {lang === 'bn' ? 'সাহায্যের আবেদন জমা হয়েছে' : 'Aid Application Submitted'}
              </h3>
              <p className="text-sm text-[#57534E] max-w-md mx-auto mt-1.5 leading-relaxed">
                {lang === 'bn'
                  ? 'আবেদনের তথ্য আমাদের কেন্দ্রীয় ডেটাবেসে অন্তর্ভুক্ত হয়েছে। আমাদের স্থানীয় মাঠপর্যায়ের ভেরিফিকেশন টিম দ্রুত যোগাযোগ করবে।'
                  : 'Your request has reached the central database. Our local field verification coordinators will reach out shortly.'}
              </p>
            </div>

            {submittedToken && (
              <div className="inline-block bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-6 py-3">
                <span className="text-[11px] text-[#78716C] font-semibold block uppercase tracking-wider">
                  {lang === 'bn' ? 'অফিসিয়াল আবেদন ট্র্যাকিং টোকেন' : 'Official Application Tracking Token'}
                </span>
                <span className="text-lg font-mono-num font-bold text-[#0F3D2E] block mt-0.5">
                  {submittedToken}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {onTrackAid && submittedToken && (
                <button
                  type="button"
                  onClick={() => onTrackAid(submittedToken)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#0F3D2E] text-white rounded-sm text-xs font-semibold hover:bg-[#0A2B20] transition-colors cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'আবেদনের অগ্রগতি ট্র্যাক করুন' : 'Track Status Live'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setDescription('');
                  setApplicantName('');
                  setPhone('');
                  setSubmittedToken('');
                }}
                className="px-4 py-2.5 bg-[#F3F0EA] text-[#1A1917] rounded-sm text-xs font-semibold hover:bg-stone-200 transition-colors border border-[#D6D1C7] cursor-pointer"
              >
                {lang === 'bn' ? 'নতুন আবেদন জমা দিন' : 'Submit Another Request'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-sm border border-[#D6D1C7] p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldApplicantName} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder={lang === 'bn' ? 'আবেদনকারীর পুরো নাম' : 'Full Name'}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'যোগাযোগের মোবাইল নম্বর' : 'Phone Number'} <span className="text-[#9A3412]">*</span>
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
                  {t.fieldDistrict} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: খুরুশকুল, কক্সবাজার সদর' : "e.g. Khurushkul, Cox's Bazar Sadar"}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldNid} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={nid}
                  onChange={(e) => setNid(e.target.value)}
                  placeholder="NID / Smart Card / Birth ID"
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldAidType} <span className="text-[#9A3412]">*</span>
                </label>
                <select
                  value={aidType}
                  onChange={(e) => setAidType(e.target.value as AidRequestType)}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                >
                  <option value="medical">{lang === 'bn' ? 'চিকিৎসা ও ওষুধ সহায়তা' : 'Medical & Surgery'}</option>
                  <option value="food">{lang === 'bn' ? 'জরুরি খাদ্য ও শুকনো ত্রাণ' : 'Emergency Food'}</option>
                  <option value="shelter">{lang === 'bn' ? 'বন্যা/ঝড়ে বিধ্বস্ত ঘর মেরামত' : 'Shelter Repair'}</option>
                  <option value="education">{lang === 'bn' ? 'শিক্ষার্থীদের বই-খাতা ও ফি' : 'Education Fees'}</option>
                  <option value="rehab">{lang === 'bn' ? 'ক্ষুদ্র পুনর্বাসন (রিকশা/সেলাই মেশিন)' : 'Micro-rehabilitation'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {lang === 'bn' ? 'প্রত্যাশিত আর্থিক সহায়তার পরিমাণ (টাকা)' : 'Requested Amount (BDT)'} <span className="text-[#9A3412]">*</span>
                </label>
                <input
                  type="number"
                  min="500"
                  step="500"
                  required
                  value={requestedAmount}
                  onChange={(e) => setRequestedAmount(Number(e.target.value))}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldIncome}
                </label>
                <input
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value))}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldFamilyCount}
                </label>
                <input
                  type="number"
                  value={familyMembers}
                  onChange={(e) => setFamilyMembers(Number(e.target.value))}
                  className="w-full text-xs sm:text-sm bg-[#FAF8F4] border border-[#D6D1C7] rounded-sm px-3 py-2.5 text-[#1A1917] font-mono-num focus:outline-[#0F3D2E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1A1917] mb-1.5">
                  {t.fieldDescription} <span className="text-[#9A3412]">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার সমস্যার বিস্তারিত লিখুন...' : 'Describe the situation and why assistance is needed...'}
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
                {submitting ? (lang === 'bn' ? 'জমা হচ্ছে...' : 'Submitting...') : t.btnSubmitAid}
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
};
