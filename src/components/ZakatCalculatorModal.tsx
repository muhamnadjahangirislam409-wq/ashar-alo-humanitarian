import React, { useState } from 'react';
import { Language } from '../types';
import { Calculator, X, Heart, ShieldCheck, HelpCircle } from 'lucide-react';

interface ZakatCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onDonateZakat: (calculatedAmount: number) => void;
}

export const ZakatCalculatorModal: React.FC<ZakatCalculatorModalProps> = ({
  isOpen,
  onClose,
  lang,
  onDonateZakat
}) => {
  // Nisab threshold in BDT (Approximate silver nisab value for Bangladesh 2026)
  const NISAB_THRESHOLD = 85000;

  // Assets
  const [cashInHand, setCashInHand] = useState<number>(0);
  const [bankBalance, setBankBalance] = useState<number>(0);
  const [goldValue, setGoldValue] = useState<number>(0);
  const [silverValue, setSilverValue] = useState<number>(0);
  const [businessInventory, setBusinessInventory] = useState<number>(0);
  const [investments, setInvestments] = useState<number>(0);
  const [loansGivenToOthers, setLoansGivenToOthers] = useState<number>(0);

  // Liabilities
  const [immediateDebts, setImmediateDebts] = useState<number>(0);
  const [dueExpenses, setDueExpenses] = useState<number>(0);

  if (!isOpen) return null;

  const totalAssets = 
    Number(cashInHand || 0) +
    Number(bankBalance || 0) +
    Number(goldValue || 0) +
    Number(silverValue || 0) +
    Number(businessInventory || 0) +
    Number(investments || 0) +
    Number(loansGivenToOthers || 0);

  const totalLiabilities = Number(immediateDebts || 0) + Number(dueExpenses || 0);
  const netWealth = Math.max(0, totalAssets - totalLiabilities);
  const isNisabReached = netWealth >= NISAB_THRESHOLD;
  const zakatPayable = isNisabReached ? Math.round(netWealth * 0.025) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/75 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[94dvh] flex flex-col">
        
        {/* Header */}
        <div className="bg-emerald-950 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs">
              <Calculator className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold leading-tight font-bn">
                {lang === 'bn' ? 'শরিয়াহ সম্মত যাকাত ক্যালকুলেটর' : 'Shariah-Compliant Zakat Calculator'}
              </h3>
              <p className="text-xs text-emerald-300 font-sans">
                {lang === 'bn' ? 'আশার আলো মানবিক ফাউন্ডেশন • নিসাব ও ২.৫% যাকাত হিসাব' : 'Nisab evaluation and 2.5% precise zakat calculation'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-200 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Nisab Alert */}
          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200 flex items-start gap-3 text-xs text-emerald-900">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold block">
                {lang === 'bn' ? 'বর্তমান রৌপ্য নিসাব সীমা: আনুমানিক ৳৮৫,০০০' : 'Current Silver Nisab Threshold: ~BDT 85,000'}
              </span>
              <p className="text-[11px] text-emerald-800 leading-relaxed">
                {lang === 'bn'
                  ? 'আপনার নিট সম্পদ যদি নিসাব পরিমাণ (৫২.৫ তোলা রূপার মূল্য) বা তার বেশি হয় এবং এক বছর অতিবাহিত হয়, তবে এর ২.৫% যাকাত প্রদান ফরজ।'
                  : 'If your net wealth meets or exceeds Nisab and has been in possession for one lunar year, 2.5% is payable.'}
              </p>
            </div>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Zakatable Assets */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider pb-1 border-b border-stone-200">
                {lang === 'bn' ? '১. যাকাতযোগ্য সম্পদসমূহ (টাকা)' : '1. Zakatable Assets (BDT)'}
              </h4>

              <div>
                <label className="block text-xs text-stone-600 mb-1">হাতে নগদ টাকা</label>
                <input
                  type="number"
                  min="0"
                  value={cashInHand || ''}
                  onChange={(e) => setCashInHand(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">ব্যাংক একাউন্ট ও এফডিআর স্থিতি</label>
                <input
                  type="number"
                  min="0"
                  value={bankBalance || ''}
                  onChange={(e) => setBankBalance(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">স্বর্ণ ও স্বর্ণালংকারের বাজারমূল্য</label>
                <input
                  type="number"
                  min="0"
                  value={goldValue || ''}
                  onChange={(e) => setGoldValue(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">রৌপ্য ও রুপার অলংকার মূল্য</label>
                <input
                  type="number"
                  min="0"
                  value={silverValue || ''}
                  onChange={(e) => setSilverValue(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">ব্যবসায়িক পণ্যের বিক্রয়মূল্য (Stock)</label>
                <input
                  type="number"
                  min="0"
                  value={businessInventory || ''}
                  onChange={(e) => setBusinessInventory(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">শেয়ার মার্কেট ও অন্যান্য বিনিয়োগ</label>
                <input
                  type="number"
                  min="0"
                  value={investments || ''}
                  onChange={(e) => setInvestments(Number(e.target.value))}
                  placeholder="0"
                  className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                />
              </div>
            </div>

            {/* Right: Deductible Liabilities & Result */}
            <div className="space-y-4 flex flex-col justify-between">
              
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider pb-1 border-b border-stone-200">
                  {lang === 'bn' ? '২. তাৎক্ষণিক ঋণ ও বকেয়া দেনা' : '2. Deductible Liabilities'}
                </h4>

                <div>
                  <label className="block text-xs text-stone-600 mb-1">অবিলম্বে পরিশোধযোগ্য ব্যক্তিগত ঋণ</label>
                  <input
                    type="number"
                    min="0"
                    value={immediateDebts || ''}
                    onChange={(e) => setImmediateDebts(Number(e.target.value))}
                    placeholder="0"
                    className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-600 mb-1">বকেয়া বিল ও পারিবারিক খরচ</label>
                  <input
                    type="number"
                    min="0"
                    value={dueExpenses || ''}
                    onChange={(e) => setDueExpenses(Number(e.target.value))}
                    placeholder="0"
                    className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg p-2 focus:outline-emerald-800"
                  />
                </div>
              </div>

              {/* Total Calculation Card */}
              <div className="bg-stone-900 text-white rounded-2xl p-5 space-y-3 border border-stone-800">
                <div className="flex justify-between text-xs text-stone-300 pb-2 border-b border-stone-800">
                  <span>মোট যাকাতযোগ্য সম্পদ:</span>
                  <span className="font-mono font-bold text-white">৳{totalAssets.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-stone-300 pb-2 border-b border-stone-800">
                  <span>বাদ মোট দেনা/দায়:</span>
                  <span className="font-mono text-red-300">- ৳{totalLiabilities.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-stone-300 pb-2 border-b border-stone-800">
                  <span>নিট যাকাতযোগ্য সম্পদ:</span>
                  <span className="font-mono font-bold text-emerald-400">৳{netWealth.toLocaleString()}</span>
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-emerald-300 uppercase tracking-wider font-semibold block">
                        প্রদেয় যাকাত (২.৫%)
                      </span>
                      <span className="text-[10px] text-stone-400">
                        {isNisabReached ? 'ফরজ যাকাত ধার্যকৃত' : 'নিসাব সীমার নিচে (যাকাত প্রযোজ্য নয়)'}
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                      ৳{zakatPayable.toLocaleString()}
                    </div>
                  </div>
                </div>

                {zakatPayable > 0 && (
                  <button
                    onClick={() => {
                      onDonateZakat(zakatPayable);
                      onClose();
                    }}
                    className="w-full mt-3 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Heart className="w-4 h-4" />
                    <span>এই যাকাত আশার আলো তহবিলে প্রদান করুন</span>
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
