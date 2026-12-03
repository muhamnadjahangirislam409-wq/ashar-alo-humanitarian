import React, { useState } from 'react';
import { Donation, Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { Search, Receipt, CheckCircle2, Clock, AlertCircle, Lock } from 'lucide-react';

interface ReceiptSearchSectionProps {
  donations: Donation[];
  lang: Language;
  onViewReceipt: (donation: Donation) => void;
}

export const ReceiptSearchSection: React.FC<ReceiptSearchSectionProps> = ({
  donations,
  lang,
  onViewReceipt
}) => {
  const t = TRANSLATIONS[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [matchedDonation, setMatchedDonation] = useState<Donation | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTerm = searchTerm.trim().toLowerCase();
    if (!cleanTerm) return;

    const found = donations.find(
      (d) =>
        d.transactionId.toLowerCase() === cleanTerm ||
        d.id.toLowerCase() === cleanTerm ||
        (d.receiptNumber && d.receiptNumber.toLowerCase() === cleanTerm) ||
        d.donorPhone.replace(/[^0-9]/g, '').includes(cleanTerm)
    );

    setMatchedDonation(found || null);
    setHasSearched(true);
  };

  return (
    <section id="verify-receipt" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'স্বয়ংক্রিয় রসিদ অনুসন্ধান' : 'Receipt Verification Portal'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {t.searchReceiptTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-2">
            {lang === 'bn'
              ? 'টাকা পাঠানোর পর প্রাপ্ত ট্রানজেকশন আইডি (TrxID) অথবা ফোন নম্বর দিয়ে আপনার রসিদ বের করুন ও প্রিন্ট করুন।'
              : 'Enter your Transaction ID (TrxID) or mobile number to verify status and download your sealed money receipt.'}
          </p>
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-8">
          <div className="flex items-center gap-2 bg-white border border-[#1A1917]/30 focus-within:border-[#0F3D2E] rounded-sm p-1.5 transition-colors">
            <Search className="w-4 h-4 text-[#78716C] ml-2.5 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchReceiptPlaceholder}
              className="w-full bg-transparent border-none text-xs sm:text-sm text-[#1A1917] focus:outline-none px-2 py-1.5 font-mono-num"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors shrink-0 cursor-pointer"
            >
              {t.btnSearchReceipt}
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#78716C]">
            <Lock className="w-3.5 h-3.5 text-[#0F3D2E] shrink-0" />
            <span>
              {lang === 'bn'
                ? 'কেন্দ্রীয় ব্যাংক স্টেটমেন্ট ও TrxID সামঞ্জস্য মিলিয়ে ডিজিটাল সিলযুক্ত রসিদ প্রদান করা হয়।'
                : 'Reconciled against official banking statements to generate signed verifiable receipts.'}
            </span>
          </div>
        </form>

        {/* Search Results Display */}
        {hasSearched && (
          <div className="max-w-xl mx-auto">
            {matchedDonation ? (
              <div className="bg-white rounded-sm border border-[#D6D1C7] p-6">
                <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-[#E4E0D8]">
                  <div className="flex items-center gap-3">
                    {matchedDonation.status === 'approved' ? (
                      <CheckCircle2 className="w-6 h-6 text-[#0F3D2E] shrink-0" />
                    ) : (
                      <Clock className="w-6 h-6 text-[#9A3412] shrink-0" />
                    )}
                    <div>
                      <span className="text-sm font-bold text-[#1A1917] block">
                        {matchedDonation.status === 'approved' ? t.statusApproved : t.statusPending}
                      </span>
                      <span className="text-[11px] font-mono-num text-[#78716C]">
                        {lang === 'bn' ? 'আইডি:' : 'ID:'} {matchedDonation.id}
                      </span>
                    </div>
                  </div>

                  <span className="text-xl font-bold font-mono-num text-[#0F3D2E]">
                    ৳{matchedDonation.amount.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2 text-xs text-[#57534E] mb-6">
                  <div className="flex justify-between py-1.5 border-b border-[#E4E0D8]">
                    <span>{lang === 'bn' ? 'দাতার নাম' : 'Donor Name'}</span>
                    <span className="font-semibold text-[#1A1917]">{matchedDonation.donorName}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E4E0D8]">
                    <span>{lang === 'bn' ? 'কার্যক্রম' : 'Campaign'}</span>
                    <span className="font-semibold text-[#1A1917] text-right max-w-xs">{matchedDonation.campaignTitle[lang]}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E4E0D8]">
                    <span>{lang === 'bn' ? 'পেমেন্ট চ্যানেল' : 'Payment Channel'}</span>
                    <span className="font-mono-num uppercase text-[#1A1917]">{matchedDonation.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E4E0D8]">
                    <span>TrxID</span>
                    <span className="font-mono-num font-bold text-[#0F3D2E]">{matchedDonation.transactionId}</span>
                  </div>
                  {matchedDonation.verificationNote && (
                    <div className="bg-[#FAF8F4] p-3 rounded-sm border border-[#E4E0D8] text-[11px] text-[#57534E] mt-3">
                      <span className="font-semibold block text-[#1A1917] mb-0.5">{lang === 'bn' ? 'অডিট নোট:' : 'Audit Note:'}</span>
                      {matchedDonation.verificationNote}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end">
                  <button
                    onClick={() => onViewReceipt(matchedDonation)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs sm:text-sm rounded-sm transition-colors cursor-pointer"
                  >
                    <Receipt className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'অফিসিয়াল রসিদ দেখুন ও প্রিন্ট করুন' : 'View Official Money Receipt'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-[#FAF8F4] rounded-sm border border-[#9A3412]/40 p-6 text-center text-[#9A3412] space-y-2">
                <AlertCircle className="w-7 h-7 mx-auto" />
                <h4 className="text-sm font-bold text-[#1A1917]">
                  {t.receiptNotFound}
                </h4>
                <p className="text-xs text-[#57534E] max-w-md mx-auto">
                  {lang === 'bn'
                    ? 'আপনি যদি সদ্য টাকা পাঠিয়ে থাকেন, তবে অনুগ্রহ করে "অনুদান দিন" বাটনে ক্লিক করে TrxID সাবমিট করুন।'
                    : 'If you have recently transferred, please submit your TrxID using the Donate button.'}
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
