import React, { useState, useEffect } from 'react';
import { Campaign, Language, PaymentMethod, Donation } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { FOUNDATION_ACCOUNTS } from '../constants/accounts';
import { db } from '../db/database';
import { PaymentAccountsList } from './PaymentAccountsList';
import { X, CheckCircle2, ShieldCheck, HeartHandshake, UploadCloud } from 'lucide-react';

interface DonationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  campaigns: Campaign[];
  initialCampaign?: Campaign | null;
  initialAmount?: number;
  onDonationSubmitted: (donation: Donation) => void;
}

export const DonationFormModal: React.FC<DonationFormModalProps> = ({
  isOpen,
  onClose,
  lang,
  campaigns,
  initialCampaign,
  initialAmount,
  onDonationSubmitted
}) => {
  const t = TRANSLATIONS[lang];

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('');
  const [amount, setAmount] = useState<number>(initialAmount || 1000);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');
  const [targetAccount, setTargetAccount] = useState<string>('');
  const [senderNumber, setSenderNumber] = useState<string>('');
  const [transactionId, setTransactionId] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [donorMessage, setDonorMessage] = useState<string>('');
  const [receiptSlip, setReceiptSlip] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedDonation, setSubmittedDonation] = useState<Donation | null>(null);

  // Set default initial campaign and amount
  useEffect(() => {
    if (initialCampaign) {
      setSelectedCampaignId(initialCampaign.id);
    } else if (campaigns.length > 0 && !selectedCampaignId) {
      setSelectedCampaignId(campaigns[0].id);
    }
  }, [initialCampaign, campaigns]);

  useEffect(() => {
    if (isOpen && initialAmount && initialAmount > 0) {
      setAmount(initialAmount);
    }
  }, [isOpen, initialAmount]);

  // Set default target account based on method
  useEffect(() => {
    const acc = FOUNDATION_ACCOUNTS.find((a) => a.iconType === paymentMethod);
    if (acc) {
      setTargetAccount(`${acc.number} (${acc.type})`);
    }
  }, [paymentMethod]);

  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim() || !amount || (!isAnonymous && !donorName.trim())) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    const matchedCamp = campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0];

    const res = await db.submitDonationAsync({
      donorName: isAnonymous ? (lang === 'bn' ? 'বেনামী শুভাকাঙ্ক্ষী' : 'Anonymous Well-wisher') : donorName.trim(),
      isAnonymous,
      donorPhone: donorPhone.trim() || 'N/A',
      donorEmail: donorEmail.trim() || undefined,
      campaignId: matchedCamp.id,
      campaignTitle: matchedCamp.title,
      amount: Number(amount),
      paymentMethod,
      targetAccount,
      senderNumber: senderNumber.trim() || 'N/A',
      transactionId: transactionId.trim().toUpperCase(),
      donorMessage: donorMessage.trim() || undefined,
      receiptSlipUrl: receiptSlip || undefined
    });

    setIsSubmitting(false);

    if (res.success && res.donation) {
      setSubmittedDonation(res.donation);
      onDonationSubmitted(res.donation);
    } else {
      setSubmitError(res.error || 'অনুদান সাবমিট ব্যর্থ হয়েছে। অনুগ্রহ করে তথ্য পরীক্ষা করুন।');
    }
  };

  const handleReset = () => {
    setSubmittedDonation(null);
    setTransactionId('');
    setSenderNumber('');
    setDonorMessage('');
    setReceiptSlip('');
    setSubmitError(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/60 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[92dvh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base sm:text-lg font-bold leading-tight">
                {t.formTitle}
              </h3>
              <p className="text-xs text-stone-300">
                {lang === 'bn' ? 'আশার আলো মানবিক ফাউন্ডেশন • ম্যানুয়াল পেমেন্ট ট্র্যাকিং' : 'Ashar Alo Foundation • Manual Verification Flow'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedDonation ? (
          /* Submission Success View */
          <div className="p-6 sm:p-8 text-center space-y-4 overflow-y-auto flex-1">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h4 className="text-xl font-bold text-stone-900">
              {lang === 'bn' ? 'অনুদানের তথ্য সফলভাবে গৃহীত হয়েছে!' : 'Donation Details Submitted Successfully!'}
            </h4>

            <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
              {lang === 'bn'
                ? 'আপনার প্রদত্ত ট্রানজেকশন আইডি (TrxID) আমাদের সেন্ট্রাল ডেটাবেসে যুক্ত হয়েছে। অ্যাকাউন্টস শাখা ব্যাংক স্টেটমেন্ট মিলিয়ে অবিলম্বে এটি অনুমোদন করবে।'
                : 'Your TrxID has been registered in the central database. Our accounts officer is verifying the deposit against banking statements.'}
            </p>

            <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 max-w-md mx-auto text-left space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-stone-500">Donation ID:</span>
                <span className="font-bold text-stone-900">{submittedDonation.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Transaction ID (TrxID):</span>
                <span className="font-bold text-emerald-800">{submittedDonation.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Amount:</span>
                <span className="font-bold text-stone-900">৳{submittedDonation.amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Verification Status:</span>
                <span className="font-bold text-amber-700">{t.statusPending}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium rounded-lg transition-colors"
              >
                {lang === 'bn' ? 'অন্য আরেকটি অনুদান দিন' : 'Submit Another Donation'}
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                {lang === 'bn' ? 'সম্পন্ন করুন ও খতিয়ানে যান' : 'Close & View Ledger'}
              </button>
            </div>
          </div>
        ) : (
          /* Main Submission Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5 flex-1 overflow-y-auto overscroll-contain">
            
            {/* Step 1: Payment Accounts Guide Drawer */}
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-200">
              <PaymentAccountsList
                lang={lang}
                onSelectAccount={(num, method) => {
                  setTargetAccount(num);
                  setPaymentMethod(method as PaymentMethod);
                }}
              />
            </div>

            <div className="border-t border-stone-200 pt-4">
              <span className="text-xs font-bold text-stone-900 uppercase tracking-wide block mb-3">
                {lang === 'bn' ? 'টাকা পাঠানোর পর নিচের তথ্য পূরণ করুন' : 'Fill Payment Verification Details'}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Target Campaign */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldCampaign} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 focus:outline-emerald-700"
                    required
                  >
                    {campaigns.map((camp) => (
                      <option key={camp.id} value={camp.id}>
                        {camp.title[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldAmount} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-stone-500 font-mono text-sm">৳</span>
                    <input
                      type="number"
                      min="50"
                      step="50"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 font-mono focus:outline-emerald-700"
                      required
                    />
                  </div>
                  {/* Preset Quick Buttons */}
                  <div className="flex gap-1.5 mt-1.5">
                    {[500, 1000, 2000, 5000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setAmount(amt)}
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border transition-colors ${
                          amount === amt
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        ৳{amt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldMethod} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full text-xs sm:text-sm bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 focus:outline-emerald-700 uppercase font-mono"
                    required
                  >
                    <option value="bkash">bKash (বিকাশ)</option>
                    <option value="nagad">Nagad (নগদ)</option>
                    <option value="rocket">Rocket (রকেট)</option>
                    <option value="bank">Bank Transfer (ব্যাংক ট্রান্সফার)</option>
                  </select>
                </div>

                {/* Sender Account Number */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldSenderPhone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="01XXXXXXXXX"
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 font-mono focus:outline-emerald-700"
                    required
                  />
                </div>

                {/* Transaction ID */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldTrxId} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BK9L8M72XP"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 font-mono uppercase focus:outline-emerald-700 font-bold tracking-wider"
                    required
                  />
                </div>

                {/* Donor Name */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-stone-700">
                      {t.fieldDonorName} {!isAnonymous && <span className="text-red-500">*</span>}
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer text-xs text-stone-600 select-none">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded border-stone-300 text-emerald-800 focus:ring-emerald-700"
                      />
                      <span>{t.fieldAnonymous}</span>
                    </label>
                  </div>
                  <input
                    type="text"
                    placeholder={isAnonymous ? (lang === 'bn' ? 'বেনামী থাকবে' : 'Anonymous') : (lang === 'bn' ? 'আপনার নাম' : 'Full Name')}
                    disabled={isAnonymous}
                    value={isAnonymous ? '' : donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className={`w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-emerald-700 ${
                      isAnonymous ? 'bg-stone-100 text-stone-400 cursor-not-allowed' : ''
                    }`}
                    required={!isAnonymous}
                  />
                </div>

                {/* Donor Contact Phone */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldDonorPhone}
                  </label>
                  <input
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 font-mono focus:outline-emerald-700"
                  />
                </div>

                {/* Donor Email */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldDonorEmail}
                  </label>
                  <input
                    type="email"
                    placeholder="donor@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-emerald-700"
                  />
                </div>

                {/* Note or Prayer */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.fieldMessage}
                  </label>
                  <input
                    type="text"
                    placeholder={lang === 'bn' ? 'যেমন: বন্যা দুর্গত শিশুদের জন্য সাহায্য ও দোয়া।' : 'e.g. May this bring peace to flood victims.'}
                    value={donorMessage}
                    onChange={(e) => setDonorMessage(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg text-stone-900 focus:outline-emerald-700"
                  />
                </div>

              </div>
            </div>

            {submitError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                {submitError}
              </div>
            )}

            {/* Submit Action */}
            <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-stone-500">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>{lang === 'bn' ? 'সরাসরি ব্যাংক স্টেটমেন্টের সাথে যাচাইকৃত হবে' : 'Reconciled against banking records'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs sm:text-sm rounded-lg transition-colors"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:bg-emerald-400 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors shadow-xs"
                >
                  {isSubmitting ? t.btnSubmitting : t.btnSubmitDonation}
                </button>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
