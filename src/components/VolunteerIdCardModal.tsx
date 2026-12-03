import React, { useState } from 'react';
import { Language, Volunteer } from '../types';
import { FOUNDATION_INFO } from '../constants/accounts';
import { Shield, Printer, X, Search, CheckCircle2, UserCheck, Calendar, Droplet, MapPin, Award } from 'lucide-react';

interface VolunteerIdCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  volunteers: Volunteer[];
  initialVolunteer?: Volunteer | null;
}

export const VolunteerIdCardModal: React.FC<VolunteerIdCardModalProps> = ({
  isOpen,
  onClose,
  lang,
  volunteers,
  initialVolunteer
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(
    initialVolunteer || volunteers[0] || null
  );

  if (!isOpen) return null;

  const filteredVolunteers = volunteers.filter((v) =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.phone.includes(searchQuery) ||
    v.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeVol = selectedVolunteer || initialVolunteer || volunteers[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/80 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 print:p-0 print:bg-white">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[94dvh] flex flex-col print:shadow-none print:border-none print:max-h-none print:m-0">
        
        {/* Header (Hidden when printing) */}
        <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs">
              <Award className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'bn' ? 'অফিসিয়াল ভলান্টিয়ার আইডি কার্ড' : 'Official Volunteer Identity Card'}
              </h3>
              <p className="text-xs text-emerald-300/90">
                {lang === 'bn'
                  ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের সমাজসেবা অধিদপ্তর অনুমোদিত পরিচয়পত্র'
                  : 'DSW Authorized Institutional Volunteer Identification'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
              title="প্রিন্ট করুন"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্রিন্ট / PDF' : 'Print / PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Volunteer Search / Selector (Hidden in print) */}
        <div className="px-6 py-3 bg-stone-100 border-b border-stone-200 flex flex-col sm:flex-row gap-3 items-center justify-between print:hidden">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'bn' ? 'নাম, আইডি বা ফোন দিয়ে খুঁজুন...' : 'Search by name, ID or phone...'}
              className="w-full text-xs bg-white border border-stone-300 rounded-lg pl-9 pr-3 py-2 text-stone-900 focus:outline-emerald-700"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {filteredVolunteers.slice(0, 4).map((vol) => (
              <button
                key={vol.id}
                onClick={() => setSelectedVolunteer(vol)}
                className={`px-2.5 py-1 text-xs rounded-md border whitespace-nowrap transition-colors ${
                  activeVol?.id === vol.id
                    ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {vol.name.split(' ')[0]} ({vol.id})
              </button>
            ))}
          </div>
        </div>

        {/* Printable ID Card Container */}
        <div className="p-6 sm:p-8 overflow-y-auto overscroll-contain flex-1 flex flex-col items-center justify-start bg-stone-50 print:bg-white print:p-0">
          
          {activeVol ? (
            <div className="w-full max-w-md my-auto bg-white rounded-2xl shadow-xl border-2 border-emerald-900 overflow-hidden relative shrink-0 print:shadow-none print:border-2 print:border-emerald-950">
              
              {/* Card Top Brand Band */}
              <div className="bg-emerald-900 text-white p-4 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-700/30 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-center gap-2 mb-1">
                  <img src="./icon.svg" alt="Logo" className="w-8 h-8 rounded-md bg-white p-0.5" />
                  <div className="text-left">
                    <h4 className="text-sm font-bold tracking-tight text-white leading-tight">
                      আশার আলো মানবিক ফাউন্ডেশন
                    </h4>
                    <span className="text-[10px] text-emerald-200 tracking-wider uppercase font-semibold block">
                      Ashar Alo Humanitarian Foundation
                    </span>
                  </div>
                </div>
                <div className="inline-block mt-1 px-2.5 py-0.5 bg-amber-500 text-emerald-950 text-[10px] font-bold rounded-sm uppercase tracking-wider">
                  {lang === 'bn' ? 'অফিসিয়াল ফিল্ড ভলান্টিয়ার' : 'OFFICIAL FIELD VOLUNTEER'}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                
                <div className="flex items-start gap-5">
                  {/* Avatar / Photo Box */}
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="w-24 h-28 rounded-xl bg-stone-100 border-2 border-dashed border-stone-300 flex flex-col items-center justify-center text-stone-400 p-2 text-center shadow-xs">
                      <UserCheck className="w-10 h-10 text-emerald-800 mb-1" />
                      <span className="text-[9px] font-semibold text-stone-500">
                        {lang === 'bn' ? 'সত্যায়িত ছবি' : 'Photo Attached'}
                      </span>
                    </div>
                    <span className="mt-2 text-[10px] font-mono font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {activeVol.id}
                    </span>
                  </div>

                  {/* Profile Details */}
                  <div className="flex-1 space-y-2 text-left">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block">
                        {lang === 'bn' ? 'স্বেচ্ছাসেবকের নাম' : 'Full Name'}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 leading-tight">
                        {activeVol.name}
                      </h3>
                      <span className="text-xs text-emerald-800 font-semibold block">
                        {activeVol.profession || (lang === 'bn' ? 'সমাজকর্মী' : 'Social Worker')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-100 text-xs">
                      <div>
                        <span className="text-[10px] text-stone-400 font-medium block flex items-center gap-1">
                          <Droplet className="w-2.5 h-2.5 text-red-500 inline" />
                          {lang === 'bn' ? 'রক্তের গ্রুপ' : 'Blood Group'}
                        </span>
                        <span className="font-bold text-stone-800">{activeVol.bloodGroup}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-stone-400 font-medium block flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-emerald-600 inline" />
                          {lang === 'bn' ? 'দায়িত্বপ্রাপ্ত অঞ্চল' : 'Assigned Area'}
                        </span>
                        <span className="font-semibold text-stone-800 truncate">{activeVol.district}</span>
                      </div>
                    </div>

                    <div className="pt-1 text-xs">
                      <span className="text-[10px] text-stone-400 font-medium block">
                        {lang === 'bn' ? 'বিশেষ দক্ষতা' : 'Specialization'}
                      </span>
                      <p className="text-stone-700 text-[11px] line-clamp-1 font-medium">
                        {activeVol.skills?.join(', ') || 'জরুরি ত্রাণ সমন্বয় ও মাঠ পরিদর্শন'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verification Barcode & Seal */}
                <div className="mt-6 pt-4 border-t border-stone-200 flex items-center justify-between">
                  <div>
                    {/* Simulated Clean Barcode */}
                    <div className="flex gap-[2px] items-center h-6">
                      <div className="w-[2px] h-6 bg-stone-900" />
                      <div className="w-[1px] h-6 bg-stone-900" />
                      <div className="w-[3px] h-6 bg-stone-900" />
                      <div className="w-[1px] h-6 bg-stone-900" />
                      <div className="w-[2px] h-6 bg-stone-900" />
                      <div className="w-[4px] h-6 bg-stone-900" />
                      <div className="w-[1px] h-6 bg-stone-900" />
                      <div className="w-[2px] h-6 bg-stone-900" />
                      <div className="w-[3px] h-6 bg-stone-900" />
                      <div className="w-[1px] h-6 bg-stone-900" />
                      <div className="w-[2px] h-6 bg-stone-900" />
                    </div>
                    <span className="text-[9px] font-mono text-stone-400 block mt-0.5">
                      HASH: {activeVol.id}-REG-2026
                    </span>
                  </div>

                  <div className="text-right">
                    <div className="w-16 border-b border-stone-400 mb-0.5 mx-auto" />
                    <span className="text-[9px] text-stone-500 font-semibold block">
                      {lang === 'bn' ? 'সাধারণ সম্পাদক স্বাক্ষর' : 'General Secretary'}
                    </span>
                    <span className="text-[8px] text-emerald-800 font-bold block">
                      সত্যায়িত ও অনুমোদিত
                    </span>
                  </div>
                </div>

              </div>

              {/* Card Footer Warning */}
              <div className="bg-stone-100 px-4 py-2 border-t border-stone-200 text-center">
                <span className="text-[9px] text-stone-500 block leading-tight">
                  {lang === 'bn'
                    ? `সরকারি জরুরি ত্রাণ অপারেশনে এই কার্ডটি বৈধ। জরুরি হটলাইন: ${FOUNDATION_INFO.emergencyHotline}`
                    : `Authorized for field relief distribution. Emergency Hotline: ${FOUNDATION_INFO.emergencyHotline}`}
                </span>
              </div>

            </div>
          ) : (
            <div className="text-center py-10 text-stone-500">
              {lang === 'bn' ? 'কোনো স্বেচ্ছাসেবক পাওয়া যায়নি।' : 'No volunteer found.'}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
