import React from 'react';
import { Donation, Language } from '../types';
import { FOUNDATION_INFO } from '../constants/accounts';
import { X, Printer, CheckCircle, ShieldCheck } from 'lucide-react';

interface DonationReceiptModalProps {
  donation: Donation | null;
  onClose: () => void;
  lang: Language;
}

export const DonationReceiptModal: React.FC<DonationReceiptModalProps> = ({
  donation,
  onClose,
  lang
}) => {
  if (!donation) return null;

  const handlePrint = () => {
    window.print();
  };

  const isApproved = donation.status === 'approved';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/70 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4 print:static print:overflow-visible print:bg-white print:p-0">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[92dvh] flex flex-col print:max-h-none print:shadow-none print:border-none print:m-0">
        
        {/* Top Control Bar (Hidden during print) */}
        <div className="no-print bg-stone-900 text-white px-6 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs sm:text-sm font-semibold">
              {lang === 'bn' ? 'অফিসিয়াল অনুদান রসিদ ও ভাউচার' : 'Official Money Receipt Voucher'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-medium transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'রসিদ প্রিন্ট করুন' : 'Print Receipt'}</span>
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The Printable Physical Receipt Layout */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-2 sm:p-4 print:overflow-visible print:p-0">
          <div className="printable-voucher p-6 sm:p-8 bg-[#fdfcf9] text-stone-900 border border-stone-300 rounded-xl relative">
          
          {/* Header Lockup with Foundation Seal */}
          <div className="border-b-2 border-stone-800 pb-4 mb-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-emerald-900 flex items-center justify-center text-white shrink-0 p-1">
                  <img src="./icon.svg" alt="Ashar Alo Seal" className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-950 font-bn">
                    আশার আলো মানবিক ফাউন্ডেশন
                  </h2>
                  <p className="text-xs font-semibold text-stone-600 font-en">
                    Ashar Alo Humanitarian Foundation
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    রেজিস্ট্রেশন নং: {FOUNDATION_INFO.regNo} • {FOUNDATION_INFO.tagline.bn}
                  </p>
                </div>
              </div>

              {/* Receipt Status Badge */}
              <div className="text-right">
                <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-bold rounded-md ${
                  isApproved 
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                }`}>
                  {isApproved ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{lang === 'bn' ? 'যাচাইকৃত ও অনুমোদিত' : 'VERIFIED & PAID'}</span>
                    </>
                  ) : (
                    <span>{lang === 'bn' ? 'যাচাই প্রক্রিয়াধীন' : 'PENDING AUDIT'}</span>
                  )}
                </span>
                <span className="block text-xs font-mono font-bold text-stone-700 mt-2">
                  নং: {donation.receiptNumber || donation.id}
                </span>
              </div>
            </div>
            
            <p className="text-[10px] text-stone-500 mt-2 font-mono">
              {FOUNDATION_INFO.address.bn} • হটলাইন: {FOUNDATION_INFO.emergencyHotline}
            </p>
          </div>

          {/* Receipt Watermark Title */}
          <div className="text-center mb-6">
            <span className="inline-block px-4 py-1 bg-stone-100 text-stone-800 text-xs font-bold uppercase tracking-widest border border-stone-300 rounded">
              {lang === 'bn' ? 'অনুদান গ্রহণ মানি রসিদ (Donation Receipt)' : 'Official Donation Receipt'}
            </span>
          </div>

          {/* Main Tabular Definition List */}
          <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs sm:text-sm border-y border-stone-300 py-4 font-mono-num">
            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'অনুদানের তারিখ:' : 'Date:'}</span>
              <span className="font-semibold text-stone-900 font-mono">
                {new Date(donation.createdAt).toLocaleDateString('bn-BD', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'অনুমোদনের তারিখ:' : 'Verified Date:'}</span>
              <span className="font-semibold text-stone-900 font-mono">
                {donation.verifiedAt
                  ? new Date(donation.verifiedAt).toLocaleDateString('bn-BD', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  : (lang === 'bn' ? 'যাচাইাধীন' : 'Under Review')}
              </span>
            </div>

            <div className="col-span-2 bg-stone-50 p-2.5 rounded border border-stone-200">
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'দাতার নাম:' : 'Received With Thanks From:'}</span>
              <span className="text-base font-bold text-emerald-950 font-bn">
                {donation.donorName}
              </span>
              {donation.donorPhone && donation.donorPhone !== 'N/A' && (
                <span className="text-xs text-stone-600 block mt-0.5 font-mono">
                  মোবাইল: {donation.donorPhone}
                </span>
              )}
            </div>

            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'অনুদানের খাত:' : 'Relief Fund / Campaign:'}</span>
              <span className="font-semibold text-stone-900 font-bn">
                {donation.campaignTitle[lang]}
              </span>
            </div>

            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'প্রদানের মাধ্যম:' : 'Payment Channel:'}</span>
              <span className="font-semibold text-stone-900 font-mono uppercase">
                {donation.paymentMethod} • TrxID: {donation.transactionId}
              </span>
            </div>

            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'ফাউন্ডেশন প্রাপক অ্যাকাউন্ট:' : 'Target Account:'}</span>
              <span className="font-semibold text-stone-800 font-mono text-xs">
                {donation.targetAccount}
              </span>
            </div>

            <div>
              <span className="text-xs text-stone-500 block">{lang === 'bn' ? 'প্রেরক অ্যাকাউন্ট:' : 'Sender Account:'}</span>
              <span className="font-semibold text-stone-800 font-mono text-xs">
                {donation.senderNumber}
              </span>
            </div>

            {/* Total Amount Box */}
            <div className="col-span-2 bg-emerald-900 text-white p-3.5 rounded-lg flex items-center justify-between mt-2">
              <div>
                <span className="text-xs text-emerald-200 block uppercase tracking-wider font-semibold">
                  {lang === 'bn' ? 'মোট অনুদানের পরিমাণ' : 'Total Donated Amount'}
                </span>
                <span className="text-xs text-emerald-100 font-bn">
                  {lang === 'bn' ? 'সততা ও নিষ্ঠার সাথে মাঠপর্যায়ে বিতরণের জন্য গৃহীত' : 'Received for direct humanitarian relief'}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">
                ৳{donation.amount.toLocaleString('en-US')}
              </div>
            </div>
          </div>

          {/* Verification Remark and Footer Signatures */}
          <div className="mt-8 pt-4 flex items-end justify-between text-xs">
            
            {/* Left Note & Verification Hash */}
            <div className="max-w-xs space-y-2">
              <div className="p-2.5 bg-stone-100 rounded-lg border border-stone-200 text-[11px] text-stone-600 space-y-1">
                <div>
                  <span className="font-bold block text-stone-800">
                    {lang === 'bn' ? 'অডিট ও ভেরিফিকেশন মন্তব্য:' : 'Verification Note:'}
                  </span>
                  <span>{donation.verificationNote || (lang === 'bn' ? 'ব্যাংক স্টেটমেন্ট ও TrxID সামঞ্জস্যপূর্ণ।' : 'Reconciled with bank transaction log.')}</span>
                </div>

                {donation.bankStatementRef && (
                  <div className="font-mono text-[10px] text-emerald-950 pt-1 border-t border-stone-200">
                    <span className="font-bold">ব্যাংক অডিট লগ:</span> {donation.bankStatementRef}
                  </div>
                )}

                {donation.verificationHash && (
                  <div className="font-mono text-[9px] text-stone-500 break-all select-all pt-0.5">
                    <span className="font-bold">ডিজিটাল সিল (SHA-256):</span> {donation.verificationHash}
                  </div>
                )}
              </div>

              <p className="text-[10px] text-stone-500">
                * আশার আলো মানবিক ফাউন্ডেশনের প্রতিটি অনুদান আয়কর অধ্যাদেশ অনুসারে জনকল্যাণমূলক সেবায় সংরক্ষিত।
              </p>
            </div>

            {/* Right Signature Stamp */}
            <div className="text-center space-y-1">
              <div className="w-28 border-b border-stone-800 mx-auto pb-1">
                <span className="font-serif italic text-sm text-stone-800">
                  {donation.verifiedBy || 'হিসাব কর্মকর্তা'}
                </span>
              </div>
              <span className="block text-[11px] font-bold text-stone-700">
                {lang === 'bn' ? 'অনুমোদনকারী কর্মকর্তা' : 'Authorized Signatory'}
              </span>
              <span className="block text-[10px] text-stone-500">
                হিসাব ও নিরীক্ষা শাখা, আশার আলো
              </span>
            </div>

          </div>

          </div>
        </div>

      </div>
    </div>
  );
};
