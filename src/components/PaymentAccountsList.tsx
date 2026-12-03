import React, { useState } from 'react';
import { FOUNDATION_ACCOUNTS } from '../constants/accounts';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { Copy, Check, Building2, PhoneCall, Smartphone } from 'lucide-react';

interface PaymentAccountsListProps {
  lang: Language;
  onSelectAccount?: (accountNumber: string, method: string) => void;
}

export const PaymentAccountsList: React.FC<PaymentAccountsListProps> = ({
  lang,
  onSelectAccount
}) => {
  const t = TRANSLATIONS[lang];
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (num: string, id: string) => {
    // clean number
    const clean = num.replace(/\s+/g, '').replace(/-/g, '');
    navigator.clipboard.writeText(clean);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const hasPlaceholderAccounts = FOUNDATION_ACCOUNTS.some((a) => a.number.includes('ABC'));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">
          {lang === 'bn' ? 'ফাউন্ডেশনের অফিসিয়াল অ্যাকাউন্ট নম্বরসমূহ' : 'Official Foundation Payment Channels'}
        </h4>
        <span className="text-xs text-stone-500">
          {hasPlaceholderAccounts
            ? (lang === 'bn' ? 'নম্বর শীঘ্রই যুক্ত হবে' : 'Numbers pending update')
            : (lang === 'bn' ? 'ক্লিক করে নম্বর কপি করুন' : 'Click to copy number')}
        </span>
      </div>

      {hasPlaceholderAccounts && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 leading-relaxed">
          <strong className="font-bold">
            {lang === 'bn' ? 'সতর্কতা:' : 'Notice:'}
          </strong>{' '}
          {lang === 'bn'
            ? 'নগদ, বিকাশ, রকেট ও ব্যাংকের আসল নম্বর এখনো যুক্ত করা হয়নি। ভুল নম্বরে টাকা পাঠানো এড়াতে অক্ষর (ABC) নমুনা দেখানো হয়েছে—আসল নম্বর জানতে চেয়ারম্যান (01870-717294) এর সাথে যোগাযোগ করুন।'
            : 'Official Nagad, bKash, Rocket, and bank account numbers are not yet added. Letter placeholders (ABC) are shown to prevent accidental transfers.'}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FOUNDATION_ACCOUNTS.map((acc, idx) => {
          const isCopied = copiedId === `acc-${idx}`;
          const isMFS = acc.iconType !== 'bank';

          return (
            <div
              key={`acc-${idx}`}
              className="bg-white rounded-xl border border-stone-200 p-4 hover:border-emerald-600 transition-colors shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {isMFS ? (
                      <div className="w-7 h-7 rounded-lg bg-pink-50 text-pink-700 flex items-center justify-center font-bold text-xs">
                        <Smartphone className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">
                        <Building2 className="w-4 h-4" />
                      </div>
                    )}
                    <span className="text-xs font-bold text-stone-900">
                      {acc.name}
                    </span>
                  </div>

                  {acc.ussdCode && (
                    <span className="text-[11px] font-mono font-medium text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                      {acc.ussdCode}
                    </span>
                  )}
                </div>

                {/* Account Number Box with 1-Click Copy */}
                <div className="flex items-center justify-between bg-stone-50 rounded-lg p-2.5 border border-stone-200 my-2">
                  <div>
                    <span className="text-xs text-stone-500 block leading-none mb-1">
                      {isMFS ? (lang === 'bn' ? 'মার্চেন্ট / পার্সোনাল নম্বর' : 'MFS Account Number') : (lang === 'bn' ? 'হিসাব নম্বর' : 'Account Number')}
                    </span>
                    <span className="text-base sm:text-lg font-bold font-mono text-emerald-950 tracking-wide select-all">
                      {acc.number}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopy(acc.number, `acc-${idx}`)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      isCopied
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-300'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.copiedText}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.copyNumber}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bank extra metadata */}
                {acc.branch && (
                  <div className="text-xs text-stone-600 space-y-0.5 mb-2 font-mono">
                    <p>শাখা: {acc.branch}</p>
                    <p>রাউটিং কোড: {acc.routingNumber}</p>
                  </div>
                )}

                {/* Instructions */}
                <p className="text-[11px] text-stone-600 leading-relaxed mt-2 bg-stone-50/50 p-2 rounded border border-stone-100">
                  {acc.instructions[lang]}
                </p>
              </div>

              {onSelectAccount && (
                <div className="mt-3 pt-2 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={() => onSelectAccount(acc.number, acc.iconType)}
                    className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    {lang === 'bn' ? 'এই অ্যাকাউন্টে জমা দিন →' : 'Use this account →'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
