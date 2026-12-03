import React, { useState } from 'react';
import { CentralDatabaseState, Language, Donation } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { Building, ArrowUpRight, ArrowDownLeft, ShieldCheck } from 'lucide-react';

interface TransparencyLedgerProps {
  state: CentralDatabaseState;
  lang: Language;
  onViewReceipt: (donation: Donation) => void;
}

export const TransparencyLedger: React.FC<TransparencyLedgerProps> = ({
  state,
  lang,
  onViewReceipt
}) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<'expenses' | 'donations'>('expenses');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const approvedDonations = state.donations.filter((d) => d.status === 'approved');
  const totalIn = approvedDonations.reduce((sum, d) => sum + d.amount, 0);
  const totalOut = state.expenses.reduce((sum, e) => sum + e.amount, 0);
  const netBalance = Math.max(0, totalIn - totalOut);

  const filteredExpenses = state.expenses.filter((exp) => {
    if (filterCategory === 'all') return true;
    return exp.category === filterCategory;
  });

  return (
    <section id="transparency" className="py-12 sm:py-16 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-10 pb-6 border-b border-[#E4E0D8]">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#0F3D2E] font-semibold block mb-1.5">
            {lang === 'bn' ? 'অডিট ও আর্থিক স্বচ্ছতা' : 'Audit & Accountability'}
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1917] tracking-tight">
            {t.transparencyTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2">
            {t.transparencySubtitle}
          </p>
        </div>

        {/* 3-Column Architectural Reserve Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D6D1C7] border border-[#D6D1C7] mb-10">
          <div className="bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between text-[#57534E] mb-2">
              <span className="text-xs font-semibold">{t.currentCashBalance}</span>
              <Building className="w-4 h-4 text-[#0F3D2E]" />
            </div>
            <div className="text-3xl font-bold text-[#0F3D2E] font-mono-num tracking-tight">
              ৳{netBalance.toLocaleString('en-US')}
            </div>
            <p className="text-xs text-[#78716C] mt-2">
              {lang === 'bn' ? 'ইসলামী ব্যাংক ও বিকাশ মার্চেন্টে সংরক্ষিত' : 'Held securely in official corporate accounts'}
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between text-[#57534E] mb-2">
              <span className="text-xs font-semibold">{t.kpiTotalDonations}</span>
              <ArrowDownLeft className="w-4 h-4 text-[#0F3D2E]" />
            </div>
            <div className="text-3xl font-bold text-[#1A1917] font-mono-num tracking-tight">
              ৳{totalIn.toLocaleString('en-US')}
            </div>
            <p className="text-xs text-[#78716C] mt-2">
              {approvedDonations.length} {lang === 'bn' ? 'টি সফল অনুদান ভেরিফাইড' : 'verified donations received'}
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between text-[#57534E] mb-2">
              <span className="text-xs font-semibold">{t.totalExpenses}</span>
              <ArrowUpRight className="w-4 h-4 text-[#9A3412]" />
            </div>
            <div className="text-3xl font-bold text-[#1A1917] font-mono-num tracking-tight">
              ৳{totalOut.toLocaleString('en-US')}
            </div>
            <p className="text-xs text-[#78716C] mt-2">
              {state.expenses.length} {lang === 'bn' ? 'টি স্বতন্ত্র ক্রয় ভাউচার' : 'audited expense vouchers'}
            </p>
          </div>
        </div>

        {/* Ledger Table Container */}
        <div className="bg-white border border-[#D6D1C7] rounded-sm overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#E4E0D8] flex flex-wrap items-center justify-between gap-4 bg-[#FAF8F4]">

            {/* Segmented Tab Switch */}
            <div className="inline-flex items-center gap-1 p-1 bg-[#F3F0EA] border border-[#D6D1C7] rounded-sm">
              <button
                onClick={() => setActiveTab('expenses')}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'expenses'
                    ? 'bg-white text-[#1A1917] border border-[#D6D1C7]'
                    : 'text-[#57534E] hover:text-[#1A1917]'
                }`}
              >
                {lang === 'bn' ? 'মাঠপর্যায়ে ব্যয়ের বিবরণী' : 'Direct Field Expenditures'}
              </button>
              <button
                onClick={() => setActiveTab('donations')}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xs transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'donations'
                    ? 'bg-white text-[#1A1917] border border-[#D6D1C7]'
                    : 'text-[#57534E] hover:text-[#1A1917]'
                }`}
              >
                {lang === 'bn' ? 'অনুমোদিত অনুদানের খতিয়ান' : 'Approved Donations Ledger'}
              </button>
            </div>

            {activeTab === 'expenses' && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#57534E] font-medium">
                  {lang === 'bn' ? 'খাত ফিল্টার:' : 'Sector:'}
                </span>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="text-xs bg-white border border-[#D6D1C7] rounded-sm px-3 py-1.5 text-[#1A1917] focus:outline-[#0F3D2E]"
                >
                  <option value="all">{lang === 'bn' ? 'সকল খাত' : 'All Sectors'}</option>
                  <option value="relief_goods">{lang === 'bn' ? 'ত্রাণ সামগ্রী' : 'Relief Goods'}</option>
                  <option value="medical_supplies">{lang === 'bn' ? 'চিকিৎসা ওষুধ' : 'Medical'}</option>
                  <option value="education_materials">{lang === 'bn' ? 'শিক্ষা সামগ্রী' : 'Education'}</option>
                </select>
              </div>
            )}
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'expenses' ? (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F3F0EA] border-b border-[#D6D1C7] text-[#57534E] font-semibold uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">{t.thDate}</th>
                    <th className="py-3.5 px-4">{t.thVoucher}</th>
                    <th className="py-3.5 px-4">{t.thTitle}</th>
                    <th className="py-3.5 px-4">{t.thPaidTo}</th>
                    <th className="py-3.5 px-4 text-right">{t.thAmount}</th>
                    <th className="py-3.5 px-4">{t.thApprovedBy}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E0D8] font-mono-num">
                  {filteredExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-[#FAF8F4] transition-colors">
                      <td className="py-3.5 px-4 text-[#57534E] whitespace-nowrap">
                        {exp.date}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#1A1917] whitespace-nowrap">
                        {exp.voucherNumber}
                      </td>
                      <td className="py-3.5 px-4 font-bn text-[#1A1917] max-w-sm">
                        <div className="font-semibold">{exp.title[lang]}</div>
                        <div className="text-[11px] text-[#78716C] font-mono mt-0.5">{exp.notes}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bn text-[#57534E] whitespace-nowrap">
                        {exp.paidTo}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#1A1917] whitespace-nowrap">
                        ৳{exp.amount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-bn text-[#57534E] whitespace-nowrap">
                        {exp.approvedBy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F3F0EA] border-b border-[#D6D1C7] text-[#57534E] font-semibold uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">{lang === 'bn' ? 'রশিদ নং / তারিখ' : 'Receipt / Date'}</th>
                    <th className="py-3.5 px-4">{lang === 'bn' ? 'দাতার নাম' : 'Donor Name'}</th>
                    <th className="py-3.5 px-4">{lang === 'bn' ? 'অনুদানের খাত' : 'Fund / Campaign'}</th>
                    <th className="py-3.5 px-4">{lang === 'bn' ? 'মাধ্যম ও TrxID' : 'Channel & TrxID'}</th>
                    <th className="py-3.5 px-4 text-right">{lang === 'bn' ? 'পরিমাণ' : 'Amount'}</th>
                    <th className="py-3.5 px-4 text-center">{lang === 'bn' ? 'মানি রসিদ' : 'Voucher'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E0D8] font-mono-num">
                  {approvedDonations.map((don) => (
                    <tr key={don.id} className="hover:bg-[#FAF8F4] transition-colors">
                      <td className="py-3.5 px-4 text-[#57534E] whitespace-nowrap">
                        <div className="font-bold text-[#1A1917]">{don.receiptNumber || don.id}</div>
                        <div className="text-[11px] text-[#78716C]">{new Date(don.createdAt).toLocaleDateString()}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bn text-[#1A1917]">
                        <div className="font-semibold">{don.donorName}</div>
                        {don.donorMessage && (
                          <div className="text-[11px] text-[#78716C] italic max-w-xs truncate">"{don.donorMessage}"</div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bn text-[#57534E] max-w-xs">
                        {don.campaignTitle[lang]}
                      </td>
                      <td className="py-3.5 px-4 text-[#57534E] whitespace-nowrap">
                        <span className="uppercase font-semibold text-[#0F3D2E]">{don.paymentMethod}</span>
                        <span className="block text-[11px] text-[#78716C]">{don.transactionId}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#0F3D2E] whitespace-nowrap">
                        ৳{don.amount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <button
                          onClick={() => onViewReceipt(don)}
                          className="px-3 py-1 text-xs font-semibold text-[#0F3D2E] hover:text-white bg-[#F3F0EA] hover:bg-[#0F3D2E] border border-[#D6D1C7] rounded-sm transition-colors cursor-pointer"
                        >
                          {lang === 'bn' ? 'রশিদ প্রিন্ট' : 'Print Receipt'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="p-4 bg-[#FAF8F4] border-t border-[#E4E0D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0F3D2E]" />
              <span>{lang === 'bn' ? 'সমস্ত খতিয়ান কেন্দ্রীয় ডেটাবেস ও ব্যাংক স্টেটমেন্টের সাথে যাচাইকৃত' : 'Reconciled against verified bank audit logs'}</span>
            </div>
            <span className="font-mono-num">
              {lang === 'bn' ? `সর্বশেষ আপডেট: ${new Date(state.lastUpdated).toLocaleDateString()}` : `Last audited: ${new Date(state.lastUpdated).toLocaleDateString()}`}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
