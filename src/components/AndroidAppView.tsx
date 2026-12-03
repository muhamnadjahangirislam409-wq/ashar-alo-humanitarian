import React, { useState } from 'react';
import { CentralDatabaseState, Language, Campaign, Donation } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { FOUNDATION_ACCOUNTS, FOUNDATION_INFO } from '../constants/accounts';
import {
  Smartphone,
  Wifi,
  Battery,
  Home,
  Heart,
  Receipt,
  PhoneCall,
  Bell,
  Copy,
  Check,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Download
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface AndroidAppViewProps {
  state: CentralDatabaseState;
  lang: Language;
  onOpenDonate: (campaign?: Campaign) => void;
  onViewReceipt: (donation: Donation) => void;
  onSwitchToWeb: () => void;
}

export const AndroidAppView: React.FC<AndroidAppViewProps> = ({
  state,
  lang,
  onOpenDonate,
  onViewReceipt,
  onSwitchToWeb
}) => {
  const t = TRANSLATIONS[lang];
  const { install, isInstalled, hasNativePrompt } = usePWAInstall();
  const [mobileTab, setMobileTab] = useState<'home' | 'donate' | 'receipts' | 'aid'>('home');
  const [copiedUssd, setCopiedUssd] = useState<string | null>(null);
  const [searchTrx, setSearchTrx] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleCopyUssd = (ussd: string) => {
    navigator.clipboard.writeText(ussd);
    setCopiedUssd(ussd);
    setTimeout(() => setCopiedUssd(null), 2000);
  };

  const handleTriggerInstall = async () => {
    if (hasNativePrompt) {
      await install();
    } else {
      showToast(lang === 'bn'
        ? 'ব্রাউজারের থ্রি-ডট (⋮) মেনু থেকে "Install app" বা "Add to Home screen" চাপুন।'
        : 'Tap browser menu (⋮) and select "Install app" or "Add to Home screen".');
    }
  };

  const approvedDonations = state.donations.filter((d) => d.status === 'approved');
  const totalRaised = approvedDonations.reduce((sum, d) => sum + d.amount, 0);

  const filteredReceipts = state.donations.filter((d) => {
    if (!searchTrx.trim()) return true;
    const term = searchTrx.trim().toLowerCase();
    return (
      d.transactionId.toLowerCase().includes(term) ||
      d.donorName.toLowerCase().includes(term) ||
      d.id.toLowerCase().includes(term)
    );
  });

  return (
    <div className="py-8 bg-stone-900 min-h-[85vh] flex flex-col items-center justify-center p-4">
      
      {/* Official Mobile Client Top Info Bar */}
      <div className="max-w-md w-full mb-4 flex items-center justify-between text-xs text-stone-300">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-white">আশার আলো অফিশিয়াল মোবাইল ক্লায়েন্ট</span>
        </div>
        <div className="flex items-center gap-3">
          {!isInstalled && (
            <button
              onClick={handleTriggerInstall}
              className="flex items-center gap-1.5 text-xs bg-emerald-800 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-md transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ফোনে ইনস্টল' : 'Install'}</span>
            </button>
          )}
          <button
            onClick={onSwitchToWeb}
            className="text-stone-300 hover:text-white underline font-medium"
          >
            {lang === 'bn' ? 'ওয়েব পোর্টাল' : 'Web Portal'}
          </button>
        </div>
      </div>

      {/* Android Smartphone Device Frame */}
      <div className="relative w-full max-w-[390px] h-[min(780px,80dvh)] bg-black rounded-[48px] p-3 shadow-2xl border-4 border-stone-800 ring-1 ring-stone-700 overflow-hidden flex flex-col">
        
        {/* Hardware Notch / Camera Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-stone-900 ring-1 ring-stone-800" />
        </div>

        {/* Screen Bezel Area */}
        <div className="relative w-full h-full bg-[#fcfbf9] rounded-[38px] overflow-hidden flex flex-col">
          
          {/* Android Status Bar */}
          <div className="bg-emerald-950 text-white px-6 pt-3 pb-1.5 flex items-center justify-between text-[11px] font-mono tracking-tight shrink-0 select-none">
            <span>01:52</span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-emerald-800 px-1 rounded">5G</span>
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Android App Top Header */}
          <div className="bg-emerald-900 text-white px-4 py-3 flex items-center justify-between shadow-xs shrink-0">
            <div className="flex items-center gap-2">
              <img src="./icon.svg" alt="App Icon" className="w-7 h-7 rounded-lg bg-emerald-800 p-0.5" />
              <div>
                <h4 className="font-bold text-sm leading-tight font-bn">
                  {t.brandShort}
                </h4>
                <span className="text-[10px] text-emerald-200 block leading-none">
                  মানবিক ফাউন্ডেশন
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-[10px] bg-emerald-800/80 px-2 py-0.5 rounded-sm text-emerald-100">
                <span>সেন্ট্রাল সিঙ্ক</span>
              </div>
            </div>
          </div>

          {toastMsg && (
            <div className="bg-stone-900 text-white px-3 py-2 text-[11px] font-medium text-center shrink-0">
              {toastMsg}
            </div>
          )}

          {/* Emergency Alert Banner */}
          <div className="bg-amber-500 text-stone-950 px-3 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 shrink-0 font-bn">
            <Bell className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">বন্যা দুর্গতদের জন্য শুকনো খাবার পৌঁছে দিতে স্বেচ্ছাসেবক দল সক্রিয়</span>
          </div>

          {/* Scrollable Screen Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            
            {/* TAB: HOME */}
            {mobileTab === 'home' && (
              <>
                {/* Metric Summary Card */}
                <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-2xl p-4 shadow-xs">
                  <span className="text-[11px] text-emerald-200 block uppercase font-medium">
                    {lang === 'bn' ? 'সরাসরি বিতরণকৃত মোট অনুদান' : 'Total Verified Donations'}
                  </span>
                  <div className="text-2xl font-bold font-mono-num mt-1">
                    ৳{totalRaised.toLocaleString('en-US')}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-emerald-300 mt-3 pt-2 border-t border-emerald-800">
                    <span>{approvedDonations.length} জন দাতা</span>
                    <span>১০০% স্বচ্ছ অডিট</span>
                  </div>
                </div>

                {/* Quick USSD Dialers */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-800 font-bn">
                    <span>{t.appQuickDial}</span>
                    <span className="text-[10px] text-stone-500">ট্যাপ করে কোড কপি করুন</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleCopyUssd('*247#')}
                      className="p-2.5 bg-white rounded-xl border border-stone-200 text-left hover:border-pink-500 transition-colors shadow-2xs"
                    >
                      <span className="text-[10px] text-pink-700 font-bold block">bKash USSD</span>
                      <span className="text-xs font-mono font-bold text-stone-900">*247#</span>
                      <span className="text-[9px] text-stone-400 block mt-0.5">
                        {copiedUssd === '*247#' ? 'কপি হয়েছে!' : 'ট্যাপ করুন'}
                      </span>
                    </button>

                    <button
                      onClick={() => handleCopyUssd('*167#')}
                      className="p-2.5 bg-white rounded-xl border border-stone-200 text-left hover:border-orange-500 transition-colors shadow-2xs"
                    >
                      <span className="text-[10px] text-orange-700 font-bold block">Nagad USSD</span>
                      <span className="text-xs font-mono font-bold text-stone-900">*167#</span>
                      <span className="text-[9px] text-stone-400 block mt-0.5">
                        {copiedUssd === '*167#' ? 'কপি হয়েছে!' : 'ট্যাপ করুন'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Active Campaigns Feed */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-stone-800 uppercase tracking-wide">
                    {lang === 'bn' ? 'জরুরি কর্মসূচি ও ত্রাণ' : 'Active Relief Campaigns'}
                  </h5>

                  {state.campaigns.map((camp) => {
                    const percent = Math.min(100, Math.round((camp.raisedAmount / camp.goalAmount) * 100));

                    return (
                      <div
                        key={camp.id}
                        className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs"
                      >
                        <div className="h-28 w-full bg-stone-100 relative">
                          <img
                            src={camp.imageUrl}
                            alt={camp.title[lang]}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          {camp.urgencyLevel === 'high' && (
                            <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                              জরুরি আপিল
                            </span>
                          )}
                        </div>

                        <div className="p-3">
                          <h6 className="font-bold text-xs text-stone-900 line-clamp-2 leading-snug">
                            {camp.title[lang]}
                          </h6>

                          <div className="mt-2 space-y-1">
                            <div className="flex justify-between text-[11px] font-mono-num">
                              <span className="font-bold text-emerald-900">৳{camp.raisedAmount.toLocaleString()}</span>
                              <span className="text-stone-500">লক্ষ্য: ৳{camp.goalAmount.toLocaleString()}</span>
                            </div>
                            <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${percent}%` }} />
                            </div>
                          </div>

                          <button
                            onClick={() => onOpenDonate(camp)}
                            className="w-full mt-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors"
                          >
                            অনুদান দিন (TrxID সাবমিট)
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* TAB: DONATE / CHANNELS */}
            {mobileTab === 'donate' && (
              <div className="space-y-4">
                <div className="text-center">
                  <h5 className="font-bold text-stone-900 text-sm">
                    {lang === 'bn' ? 'অফিসিয়াল অনুদান চ্যানেল' : 'Official Payment Channels'}
                  </h5>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    টাকা পাঠিয়ে TrxID সাবমিট করুন
                  </p>
                </div>

                <div className="space-y-2.5">
                  {FOUNDATION_ACCOUNTS.map((acc, i) => (
                    <div key={i} className="bg-white p-3 rounded-xl border border-stone-200">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-stone-900">{acc.name}</span>
                        {acc.ussdCode && (
                          <span className="text-[10px] font-mono bg-stone-100 px-1.5 rounded">{acc.ussdCode}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between bg-stone-50 p-2 rounded border border-stone-200">
                        <span className="font-mono font-bold text-xs text-emerald-950">{acc.number}</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(acc.number.replace(/[^0-9]/g, ''));
                            showToast(lang === 'bn' ? 'অ্যাকাউন্ট নম্বর কপি হয়েছে!' : 'Account number copied!');
                          }}
                          className="text-[10px] text-emerald-800 font-semibold underline cursor-pointer"
                        >
                          কপি
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onOpenDonate()}
                  className="w-full py-2.5 bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  TrxID সাবমিট ফর্ম খুলুন
                </button>
              </div>
            )}

            {/* TAB: TRACK RECEIPTS */}
            {mobileTab === 'receipts' && (
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTrx}
                    onChange={(e) => setSearchTrx(e.target.value)}
                    placeholder="TrxID বা নাম দিয়ে খুঁজুন..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg font-mono"
                  />
                </div>

                <div className="space-y-2">
                  {filteredReceipts.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => onViewReceipt(d)}
                      className="bg-white p-3 rounded-xl border border-stone-200 cursor-pointer hover:border-emerald-600 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-xs font-bold text-stone-900 block">{d.donorName}</span>
                          <span className="text-[10px] font-mono text-stone-500">TrxID: {d.transactionId}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold font-mono text-emerald-900">৳{d.amount.toLocaleString()}</span>
                          <span className={`block text-[9px] font-bold ${d.status === 'approved' ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {d.status === 'approved' ? 'অনুমোদিত' : 'অপেক্ষমান'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: AID & EMERGENCY */}
            {mobileTab === 'aid' && (
              <div className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-center space-y-2">
                  <PhoneCall className="w-6 h-6 text-emerald-800 mx-auto" />
                  <h6 className="font-bold text-xs text-emerald-950">{t.appEmergencyHotline}</h6>
                  <p className="font-mono font-bold text-sm text-emerald-900 select-all">
                    {FOUNDATION_INFO.emergencyHotline}
                  </p>
                  <p className="text-[10px] text-emerald-700">২৪ ঘণ্টা যেকোনো দুর্যোগ ও চিকিৎসার সাহায্যে কল করুন</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2 text-xs">
                  <span className="font-bold text-stone-900 block">সাহায্যের জন্য আবেদন</span>
                  <p className="text-stone-600 text-[11px] leading-relaxed">
                    আপনার এলাকায় কোনো পরিবার অনাহার বা চিকিৎসার কষ্টে থাকলে পূর্ণাঙ্গ আবেদন জমা দিতে পারেন।
                  </p>
                  <button
                    onClick={onSwitchToWeb}
                    className="w-full mt-2 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold"
                  >
                    আবেদন ফরম খুলুন
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Android Bottom Navigation Bar */}
          <div className="bg-white border-t border-stone-200 grid grid-cols-4 items-center h-16 shrink-0 z-10">
            <button
              onClick={() => setMobileTab('home')}
              className={`flex flex-col items-center justify-center h-full transition-colors ${
                mobileTab === 'home' ? 'text-emerald-800' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] font-medium mt-1">{t.appBottomNavHome}</span>
            </button>

            <button
              onClick={() => setMobileTab('donate')}
              className={`flex flex-col items-center justify-center h-full transition-colors ${
                mobileTab === 'donate' ? 'text-emerald-800' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="text-[10px] font-medium mt-1">{t.appBottomNavDonate}</span>
            </button>

            <button
              onClick={() => setMobileTab('receipts')}
              className={`flex flex-col items-center justify-center h-full transition-colors ${
                mobileTab === 'receipts' ? 'text-emerald-800' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Receipt className="w-5 h-5" />
              <span className="text-[10px] font-medium mt-1">{t.appBottomNavTrack}</span>
            </button>

            <button
              onClick={() => setMobileTab('aid')}
              className={`flex flex-col items-center justify-center h-full transition-colors ${
                mobileTab === 'aid' ? 'text-emerald-800' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <PhoneCall className="w-5 h-5" />
              <span className="text-[10px] font-medium mt-1">{t.appBottomNavAid}</span>
            </button>
          </div>

          {/* Android System Gesture Bar */}
          <div className="bg-white pb-2 flex justify-center shrink-0">
            <div className="w-32 h-1 bg-stone-300 rounded-full" />
          </div>

        </div>

      </div>
    </div>
  );
};
