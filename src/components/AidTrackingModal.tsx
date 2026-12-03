import React, { useState } from 'react';
import { Language, AidRequest } from '../types';
import { Search, X, CheckCircle2, Clock, AlertCircle, UserCheck, ShieldCheck, FileText, Phone, MapPin } from 'lucide-react';

interface AidTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  aidRequests: AidRequest[];
  initialToken?: string;
}

export const AidTrackingModal: React.FC<AidTrackingModalProps> = ({
  isOpen,
  onClose,
  lang,
  aidRequests,
  initialToken = ''
}) => {
  const [tokenInput, setTokenInput] = useState(initialToken || (aidRequests[0]?.id || ''));
  const [matchedRequest, setMatchedRequest] = useState<AidRequest | null>(
    aidRequests.find((r) => r.id === initialToken) || aidRequests[0] || null
  );
  const [searchError, setSearchError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    const cleaned = tokenInput.trim().toUpperCase();
    if (!cleaned) return;

    const found = aidRequests.find(
      (r) => r.id.toUpperCase() === cleaned || r.phone.includes(cleaned)
    );

    if (found) {
      setMatchedRequest(found);
    } else {
      setMatchedRequest(null);
      setSearchError(
        lang === 'bn'
          ? 'এই ট্র্যাকিং আইডি বা মোবাইল নম্বরে কোনো আবেদন পাওয়া যায়নি। অনুগ্রহ করে সঠিক টোকেন দিন।'
          : 'No application found with this tracking token or phone number.'
      );
    }
  };

  // 5 Stages of genuine NGO relief verification
  const stages = [
    {
      num: 1,
      titleBn: 'আবেদন ডিজিটাল ডেটাবেসে নথিভুক্ত',
      titleEn: 'Application Digitized & Logged',
      descBn: 'কেন্দ্রীয় সুরক্ষিত ডেটাবেসে আবেদন ও তথ্যাদি সফলভাবে সংরক্ষিত হয়েছে।',
      descEn: 'Application data entered in central encrypted database.',
      completed: true
    },
    {
      num: 2,
      titleBn: 'কাগজপত্র ও জাতীয় পরিচয়পত্র নিরীক্ষণ',
      titleEn: 'NID & Document Review',
      descBn: 'আবেদনকারীর NID নম্বর ও পারিবারিক আয়ের প্রাথমিক নথি হিসাব শাখা দ্বারা নিরীক্ষিত।',
      descEn: 'Identity documents and vulnerability criteria verified.',
      completed: matchedRequest ? matchedRequest.status !== 'under_review' || true : true
    },
    {
      num: 3,
      titleBn: 'স্থানীয় মাঠপর্যায়ের প্রতিনিধি সরেজমিন তদন্ত',
      titleEn: 'Field Officer Physical Inspection',
      descBn: 'আমাদের জেলা ফিল্ড কো-অর্ডিনেটর আবেদনকারীর বাড়িতে উপস্থিত হয়ে বাস্তবতা যাচাই করেছেন।',
      descEn: 'Field representative completed on-site home inspection.',
      completed: matchedRequest ? (matchedRequest.status === 'verified_approved' || matchedRequest.status === 'disbursed') : false
    },
    {
      num: 4,
      titleBn: 'নির্বাহী ত্রাণ ও কল্যাণ বোর্ড চূড়ান্ত অনুমোদন',
      titleEn: 'Executive Relief Board Approval',
      descBn: 'ফাউন্ডেশনের ট্রাস্টি বোর্ড ও মেডিকেল বোর্ড কর্তৃক তহবিল বরাদ্দ পাস হয়েছে।',
      descEn: 'Board of Trustees sanctioned fund disbursement.',
      completed: matchedRequest ? (matchedRequest.status === 'verified_approved' || matchedRequest.status === 'disbursed') : false
    },
    {
      num: 5,
      titleBn: 'তহবিল ছাড় বা সরাসরি ত্রাণ সামগ্রী হস্তান্তর',
      titleEn: 'Aid Disbursement / Medical Transfer',
      descBn: 'ব্যাংকিং চ্যানেল / এমএফএস অথবা সরাসরি চেক মাধ্যমে আবেদনকারীর হাতে সহায়তা পৌঁছানো।',
      descEn: 'Direct bank transfer or in-kind medicine delivered.',
      completed: matchedRequest ? matchedRequest.status === 'disbursed' : false
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/75 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[94dvh] flex flex-col">
        
        {/* Header */}
        <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'bn' ? 'সাহায্যের আবেদনের অগ্রগতি ট্র্যাকিং' : 'Aid Application Status Tracking'}
              </h3>
              <p className="text-xs text-emerald-300/90">
                {lang === 'bn'
                  ? 'স্বচ্ছতা ও নিরপেক্ষতার সাথে আবেদন নিরীক্ষণের লাইভ অবস্থান'
                  : 'Transparent live tracking of humanitarian support applications'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 sm:p-6 bg-stone-50 border-b border-stone-200">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="text"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder={lang === 'bn' ? 'আবেদন টোকেন (যেমন: AID-2026-001) বা ফোন নম্বর লিখুন' : 'Enter Aid Token (e.g. AID-2026-001) or phone number'}
                className="w-full text-xs sm:text-sm bg-white border border-stone-300 rounded-xl pl-9 pr-3 py-2.5 text-stone-900 font-mono focus:outline-emerald-700"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors shadow-xs shrink-0"
            >
              {lang === 'bn' ? 'অবস্থা দেখুন' : 'Track'}
            </button>
          </form>

          {searchError && (
            <p className="text-xs text-red-600 mt-2 font-medium flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {searchError}
            </p>
          )}
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {matchedRequest ? (
            <div>
              {/* Applicant Summary Card */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold bg-emerald-800 text-white px-2 py-0.5 rounded">
                      {matchedRequest.id}
                    </span>
                    <span className="text-xs text-stone-500 font-medium">
                      {matchedRequest.submittedAt}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-stone-900">
                    {matchedRequest.applicantName}
                  </h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-600 mt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-stone-400" />
                      {matchedRequest.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      {matchedRequest.district}
                    </span>
                  </div>
                </div>

                <div className="sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-emerald-200">
                  <span className="text-xs text-stone-500 block">
                    {lang === 'bn' ? 'প্রার্থিত সহায়তা পরিমাণ' : 'Requested Aid Amount'}
                  </span>
                  <span className="text-lg font-bold text-emerald-900 font-mono">
                    ৳ {matchedRequest.requestedAmount.toLocaleString('en-IN')}
                  </span>
                  <div className="mt-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 text-xs font-bold rounded-full ${
                        matchedRequest.status === 'verified_approved' || matchedRequest.status === 'disbursed'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : matchedRequest.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {matchedRequest.status === 'disbursed'
                        ? (lang === 'bn' ? 'তহবিল ছাড় ও চিকিৎসা প্রদান সম্পন্ন' : 'Disbursed')
                        : matchedRequest.status === 'verified_approved'
                        ? (lang === 'bn' ? 'অনুমোদিত ও বরাদ্দকৃত' : 'Approved & Sanctioned')
                        : matchedRequest.status === 'rejected'
                        ? (lang === 'bn' ? 'পুনর্বিবেচনার জন্য স্থগিত' : 'Deferred')
                        : (lang === 'bn' ? 'মাঠপর্যায়ে তদন্তাধীন' : 'Field Investigation Underway')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Application Details */}
              <div className="mt-4 p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700">
                <span className="font-semibold text-stone-900 block mb-1">
                  {lang === 'bn' ? 'আবেদনের বিবরণ ও প্রেক্ষাপট:' : 'Application Description:'}
                </span>
                <p className="leading-relaxed">{matchedRequest.description}</p>
              </div>

              {/* Institutional 5-Stage Step Progress */}
              <div className="mt-6">
                <h5 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-4">
                  {lang === 'bn' ? 'নিরীক্ষা ও সহায়তা হস্তান্তরের ধাপসমূহ' : 'Inspection & Disbursement Stages'}
                </h5>

                <div className="space-y-4">
                  {stages.map((stage, idx) => {
                    const isLast = idx === stages.length - 1;
                    return (
                      <div key={stage.num} className="flex items-start gap-3 relative">
                        {/* Connecting Line */}
                        {!isLast && (
                          <div
                            className={`absolute left-4 top-8 bottom-0 w-0.5 -ml-px ${
                              stage.completed ? 'bg-emerald-600' : 'bg-stone-200'
                            }`}
                          />
                        )}

                        {/* Step Marker */}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 font-bold text-xs ${
                            stage.completed
                              ? 'bg-emerald-700 text-white shadow-xs'
                              : 'bg-stone-200 text-stone-500'
                          }`}
                        >
                          {stage.completed ? <CheckCircle2 className="w-4 h-4" /> : stage.num}
                        </div>

                        {/* Content */}
                        <div className="flex-1 pb-4">
                          <h6
                            className={`text-sm font-bold ${
                              stage.completed ? 'text-stone-900' : 'text-stone-400'
                            }`}
                          >
                            {lang === 'bn' ? stage.titleBn : stage.titleEn}
                          </h6>
                          <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                            {lang === 'bn' ? stage.descBn : stage.descEn}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Field Coordinator Contact Alert */}
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">
                    {lang === 'bn' ? 'জরুরি প্রয়োজনে সরাসরি সহায়তা ডেস্ক:' : 'Direct Assistance Desk:'}
                  </span>
                  <span>
                    {lang === 'bn'
                      ? 'যেকোনো আপডেট জানতে আমাদের চেয়ারম্যান ও সেন্ট্রাল এইড হটলাইন 01870-717294 (সকাল ৯টা - রাত ৯টা) নম্বরে যোগাযোগ করে টোকেন নম্বরটি জানান।'
                      : 'Call central aid hotline 01870-717294 (9 AM - 9 PM) quoting your token ID.'}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 text-stone-500">
              <FileText className="w-12 h-12 text-stone-300 mx-auto mb-2" />
              <p className="text-sm font-medium">
                {lang === 'bn'
                  ? 'আপনার আবেদন টোকেন দিয়ে সার্চ করুন।'
                  : 'Enter your application token to view progress.'}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
