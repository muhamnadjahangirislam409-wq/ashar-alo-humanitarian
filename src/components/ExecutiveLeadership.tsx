import React from 'react';
import { Language } from '../types';
import { EXECUTIVE_LEADERSHIP, FOUNDATION_INFO } from '../constants/accounts';
import { ShieldCheck, Mail, Phone, MessageCircle } from 'lucide-react';

interface ExecutiveLeadershipProps {
  lang: Language;
}

export const ExecutiveLeadership: React.FC<ExecutiveLeadershipProps> = ({ lang }) => {
  return (
    <section id="leadership" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-10 pb-6 border-b border-[#E4E0D8]">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'দায়বদ্ধতা ও প্রাতিষ্ঠানিক নেতৃত্ব' : 'Governance & Leadership'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {lang === 'bn' ? 'কার্যনির্বাহী পরিষদ ও উপদেষ্টা মণ্ডলী' : 'Executive Board & Board of Trustees'}
          </h2>
          <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
            {lang === 'bn'
              ? 'আশার আলো মানবিক ফাউন্ডেশন সরকারের সমাজসেবা আইন ও গঠনতন্ত্র অনুযায়ী অভিজ্ঞ সমাজকর্মী, চিকিৎসক ও চার্টার্ড ফাইন্যান্সিয়াল অডিটরদের সরাসরি তত্ত্বাবধানে পরিচালিত হয়।'
              : 'Guided by former government social welfare directors, medical specialists, and chartered financial auditors.'}
          </p>
        </div>

        {/* 4-Column Hairline Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D6D1C7] border border-[#D6D1C7] mb-12">
          {EXECUTIVE_LEADERSHIP.map((member, i) => (
            <div
              key={i}
              className="bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-num text-[11px] text-[#78716C] block mb-3">
                  0{i + 1} · {member.role[lang]}
                </span>

                <h4 className="font-serif-editorial text-lg font-bold text-[#1A1917]">
                  {member.name[lang]}
                </h4>

                <p className="text-xs text-[#57534E] mt-2 leading-relaxed">
                  {member.designation[lang]}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#E4E0D8] text-[11px] text-[#57534E] space-y-2 font-mono-num">
                {member.phones && member.phones.length > 0 ? (
                  <div className="space-y-1.5">
                    {member.phones.map((num, pIdx) => (
                      <a
                        key={pIdx}
                        href={`tel:+88${num}`}
                        className="flex items-center gap-1.5 text-[#0F3D2E] hover:underline font-semibold"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#0F3D2E] shrink-0" />
                        <span>{num.replace(/(\d{5})(\d{6})/, '$1-$2')}</span>
                      </a>
                    ))}
                  </div>
                ) : member.phone ? (
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#78716C] shrink-0" />
                    <span>{member.phone}</span>
                  </div>
                ) : null}

                {member.email && (
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#78716C] shrink-0" />
                    <span className="truncate">{member.email}</span>
                  </div>
                )}

                {(member.phones?.length || member.whatsapp) && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 font-bn">
                    {member.phones?.[0] && (
                      <a
                        href={`tel:+88${member.phones[0]}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FAF8F4] hover:bg-[#F3F0EA] text-[#0F3D2E] border border-[#D6D1C7] rounded-sm text-[11px] font-semibold transition-colors"
                      >
                        <Phone className="w-3 h-3 shrink-0" />
                        <span>{lang === 'bn' ? 'কল করুন' : 'Call'}</span>
                      </a>
                    )}
                    {member.whatsapp && (
                      <a
                        href={`https://wa.me/${member.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#15803D] hover:bg-[#166534] text-white rounded-sm text-[11px] font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3 h-3 shrink-0" />
                        <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ' : 'WhatsApp'}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Charter & Audit Verification Block */}
        <div className="bg-[#0F3D2E] text-white rounded-sm p-6 sm:p-8 border border-[#0A2B20]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-stone-300 uppercase tracking-[0.16em]">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>{lang === 'bn' ? 'আইনি ও প্রাতিষ্ঠানিক স্বীকৃতি' : 'Legal & Institutional Charter'}</span>
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                {lang === 'bn'
                  ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার কর্তৃক অনুমোদিত ও চার্টার্ড অডিট প্রাপ্ত'
                  : 'Government Registered & Independently Audited Foundation'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-2xl">
                {lang === 'bn'
                  ? `আশার আলো মানবিক ফাউন্ডেশন একটি সংবিধিবদ্ধ সমাজকল্যাণ ট্রাস্ট। এর আর্থিক হিসাব প্রতি অর্থবছর শেষে স্বাধীন চার্টার্ড অ্যাকাউন্ট্যান্টস ফার্ম (${FOUNDATION_INFO.auditFirm}) দ্বারা নিরীক্ষিত হয়।`
                  : `Ashar Alo Humanitarian Foundation is a statutory non-profit trust independently audited at the end of every fiscal year by chartered accountants.`}
              </p>
            </div>

            <div className="bg-[#0A2B20] rounded-sm p-5 border border-white/15 text-xs font-mono-num space-y-2.5 text-stone-200">
              <div className="flex justify-between gap-2">
                <span>{lang === 'bn' ? 'সমাজসেবা নিবন্ধন' : 'DSS Reg No.'}</span>
                <span className="font-bold text-white">{FOUNDATION_INFO.regNo}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>{lang === 'bn' ? 'ট্রাস্ট ডিড নং' : 'Trust Deed'}</span>
                <span className="font-bold text-white">{FOUNDATION_INFO.rjscNo}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>{lang === 'bn' ? 'ই-টিন (TIN)' : 'Tax ID (TIN)'}</span>
                <span className="font-bold text-white">{FOUNDATION_INFO.tinNo}</span>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-white/15 text-[11px] text-stone-300">
                <span>{lang === 'bn' ? 'কর রেয়াত সুবিধা' : 'Tax Exemption'}</span>
                <span className="font-bold text-white font-bn">{lang === 'bn' ? 'প্রযোজ্য' : 'Eligible'}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
