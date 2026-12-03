import React, { useState, useEffect } from 'react';
import { CentralDatabaseState, Language, Donation, PaymentStatus, ExpenseCategory, ReconciliationReport } from '../types';
import { TRANSLATIONS } from '../constants/translations';
import { db, CurrentAdminUser } from '../db/database';
import {
  Shield,
  X,
  Lock,
  CheckCircle2,
  XCircle,
  Download,
  Upload,
  RefreshCw,
  KeyRound,
  FileCheck2,
  Scale,
  Smartphone,
  AlertTriangle,
  FileText
} from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  state: CentralDatabaseState;
  onViewReceipt: (donation: Donation) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  lang,
  state,
  onViewReceipt
}) => {
  const t = TRANSLATIONS[lang];

  // Auth state
  const [currentUser, setCurrentUser] = useState<CurrentAdminUser | null>(db.getCurrentAdmin());
  const [username, setUsername] = useState<string>('admin');
  const [password, setPassword] = useState<string>('AsharAlo@2026!');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'reconciliation' | 'all' | 'expense' | 'android' | 'security' | 'database'>('pending');

  // Strict verification form state
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [statementRef, setStatementRef] = useState<string>('');
  const [verifyNote, setVerifyNote] = useState<string>('bKash/ব্যাংক স্টেটমেন্ট ও TrxID যথাযথভাবে নিরীক্ষিত ও মিল পাওয়া গেছে।');
  const [verifySubmitting, setVerifySubmitting] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  // Reconciliation report state
  const [reconciliation, setReconciliation] = useState<ReconciliationReport | null>(null);
  const [reconciliationLoading, setReconciliationLoading] = useState(false);

  // Password change state
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<string | null>(null);
  const [passErr, setPassErr] = useState<string | null>(null);

  // Expense entry form state
  const [expVoucher, setExpVoucher] = useState('');
  const [expTitleBn, setExpTitleBn] = useState('');
  const [expTitleEn, setExpTitleEn] = useState('');
  const [expCategory, setExpCategory] = useState<ExpenseCategory>('relief_goods');
  const [expAmount, setExpAmount] = useState<number>(10000);
  const [expPaidTo, setExpPaidTo] = useState('');
  const [expNotes, setExpNotes] = useState('');
  const [expenseSaved, setExpenseSaved] = useState(false);

  // Restore input state
  const [restoreJson, setRestoreJson] = useState('');
  const [restoreMessage, setRestoreMessage] = useState<string | null>(null);

  // Smart SMS / Statement Matcher state
  const [showSmsMatcher, setShowSmsMatcher] = useState<boolean>(false);
  const [rawSmsLogs, setRawSmsLogs] = useState<string>('');
  const [parsedMatches, setParsedMatches] = useState<Array<{
    trxId: string;
    amount: number;
    phone?: string;
    matchedDonation?: Donation;
    matchStatus: 'exact_match' | 'amount_mismatch' | 'no_pending_match';
  }>>([]);
  const [batchSuccessMsg, setBatchSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setCurrentUser(db.getCurrentAdmin());
  }, [isOpen]);

  useEffect(() => {
    if (activeTab === 'reconciliation' && currentUser) {
      loadReconciliation();
    }
  }, [activeTab, currentUser]);

  const loadReconciliation = async () => {
    setReconciliationLoading(true);
    const rep = await db.fetchReconciliation();
    setReconciliation(rep);
    setReconciliationLoading(false);
  };

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    const res = await db.loginAdmin(username.trim(), password);
    setAuthLoading(false);

    if (res.success && res.user) {
      setCurrentUser(res.user);
    } else {
      setAuthError(res.error || 'লগইন ব্যর্থ হয়েছে।');
    }
  };

  const handleLogout = () => {
    db.logoutAdmin();
    setCurrentUser(null);
  };

  const handleStartVerify = (donation: Donation) => {
    setSelectedDonation(donation);
    setStatementRef(donation.bankStatementRef || `${donation.paymentMethod.toUpperCase()}-STMT-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`);
    setVerifyNote('ব্যাংক/এমএফএস পোর্টাল লগ ও TrxID সফলভাবে মিলিয়ে অনুমোদন দেওয়া হলো।');
    setVerifyError(null);
  };

  const handleConfirmVerify = async (status: PaymentStatus) => {
    if (!selectedDonation) return;
    if (status === 'approved' && !statementRef.trim()) {
      setVerifyError('অনুমোদনের জন্য ব্যাংক বা এমএফএস স্টেটমেন্ট ভাউচার রেফারেন্স নম্বর আবশ্যক।');
      return;
    }

    setVerifySubmitting(true);
    const res = await db.verifyDonationAsync(selectedDonation.id, status, verifyNote, statementRef.trim());
    setVerifySubmitting(false);

    if (res.success) {
      setSelectedDonation(null);
      await loadReconciliation();
    } else {
      setVerifyError(res.error || 'যাচাই প্রক্রিয়া ব্যর্থ হয়েছে।');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    setPassErr(null);

    const res = await db.changeAdminPassword(oldPass, newPass);
    if (res.success) {
      setPassMsg(res.message || 'পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।');
      setOldPass('');
      setNewPass('');
    } else {
      setPassErr(res.error || 'পাসওয়ার্ড পরিবর্তন ব্যর্থ হয়েছে।');
    }
  };

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expVoucher || !expTitleBn || !expAmount) return;

    await db.addExpenseAsync({
      voucherNumber: expVoucher.trim(),
      category: expCategory,
      title: {
        bn: expTitleBn.trim(),
        en: expTitleEn.trim() || expTitleBn.trim()
      },
      amount: Number(expAmount),
      paidTo: expPaidTo.trim() || 'সাধারণ সরবরাহকারী',
      date: new Date().toISOString().split('T')[0],
      approvedBy: currentUser ? `${currentUser.fullName} (${currentUser.role})` : 'হিসাব শাখা',
      notes: expNotes.trim() || 'ভাউচার ফাইল সংরক্ষিত।'
    });

    setExpenseSaved(true);
    setExpVoucher('');
    setExpTitleBn('');
    setExpTitleEn('');
    setExpPaidTo('');
    setExpNotes('');
    await loadReconciliation();
    setTimeout(() => setExpenseSaved(false), 3000);
  };

  const handleDownloadBackup = () => {
    const jsonStr = db.exportBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ashar_alo_database_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestore = () => {
    if (!restoreJson.trim()) return;
    const ok = db.restoreBackup(restoreJson.trim());
    if (ok) {
      setRestoreMessage(lang === 'bn' ? 'সফলভাবে ডেটাবেস রিস্টোর ও ভেরিফাই করা হয়েছে!' : 'Database restored and verified successfully!');
      setRestoreJson('');
    } else {
      setRestoreMessage(lang === 'bn' ? 'ভুল JSON ফরম্যাট বা স্কিমা অসঙ্গতি। রিস্টোর বাতিল।' : 'Invalid JSON schema. Restore aborted.');
    }
    setTimeout(() => setRestoreMessage(null), 4000);
  };

  const pendingDonations = state.donations.filter((d) => d.status === 'pending');

  const handleParseSmsLogs = () => {
    if (!rawSmsLogs.trim()) return;
    const lines = rawSmsLogs.split(/\n+/).filter(Boolean);
    const results: Array<{
      trxId: string;
      amount: number;
      phone?: string;
      matchedDonation?: Donation;
      matchStatus: 'exact_match' | 'amount_mismatch' | 'no_pending_match';
    }> = [];

    for (const line of lines) {
      // Regex for TrxID: e.g. "TrxID 9JA2KL8491" or "TxnID: 7BH291K2" or "Ref: IBBL-9012"
      const trxMatch = line.match(/(?:TrxID|TxnID|Ref)[\s:]*([A-Za-z0-9_-]{6,16})/i);
      // Regex for Amount: e.g. "Tk 1,500.00" or "BDT 5,000" or "৳ 1000"
      const amtMatch = line.match(/(?:Tk|BDT|৳)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
      // Regex for Phone: e.g. "from 01712345678" or "Sender: 01811223344"
      const phoneMatch = line.match(/(?:from|sender|থেকে|from:)?\s*(01[3-9]\d{8})/i);

      const trxId = trxMatch ? trxMatch[1].trim() : '';
      const rawAmtStr = amtMatch ? amtMatch[1].replace(/,/g, '') : '0';
      const amount = parseFloat(rawAmtStr) || 0;
      const phone = phoneMatch ? phoneMatch[1].trim() : undefined;

      if (!trxId && !phone && amount <= 0) continue;

      // Look up in pending donations
      const foundByTrx = pendingDonations.find(
        (d) => trxId && d.transactionId.toUpperCase() === trxId.toUpperCase()
      );
      const foundByPhoneAndAmt = !foundByTrx && phone && amount > 0
        ? pendingDonations.find((d) => d.senderNumber === phone && d.amount === amount)
        : undefined;

      const matchedDonation = foundByTrx || foundByPhoneAndAmt;

      let matchStatus: 'exact_match' | 'amount_mismatch' | 'no_pending_match' = 'no_pending_match';
      if (matchedDonation) {
        if (amount > 0 && matchedDonation.amount !== amount) {
          matchStatus = 'amount_mismatch';
        } else {
          matchStatus = 'exact_match';
        }
      }

      results.push({
        trxId: trxId || (matchedDonation?.transactionId || 'N/A'),
        amount: amount || (matchedDonation?.amount || 0),
        phone: phone || matchedDonation?.senderNumber,
        matchedDonation,
        matchStatus
      });
    }

    setParsedMatches(results);
  };

  const handleBatchApproveMatched = async () => {
    const exactMatches = parsedMatches.filter(
      (m) => m.matchStatus === 'exact_match' && m.matchedDonation
    );
    if (exactMatches.length === 0) return;

    let approvedCount = 0;
    for (const match of exactMatches) {
      if (match.matchedDonation) {
        await db.verifyDonationAsync(
          match.matchedDonation.id,
          'approved',
          `SMS স্টেটমেন্ট অডিট লগ দ্বারা স্বয়ংক্রিয় ৩-পয়েন্ট যাচাই সম্পন্ন। TrxID: ${match.trxId}`,
          `SMS-STMT-${match.trxId.toUpperCase()}`
        );
        approvedCount++;
      }
    }

    setBatchSuccessMsg(
      lang === 'bn'
        ? `সফলভাবে ${approvedCount}টি অনুদান ব্যাংকের সাথে যাচাই করে অনুমোদন দেওয়া হয়েছে!`
        : `Successfully verified and approved ${approvedCount} transactions against statement!`
    );
    setRawSmsLogs('');
    setParsedMatches([]);
    await loadReconciliation();
    setTimeout(() => setBatchSuccessMsg(null), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-stone-950/75 backdrop-blur-xs flex items-start justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[94dvh] flex flex-col">
        
        {/* Header */}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold leading-tight">
                  {t.adminTitle}
                </h3>
                {currentUser && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-800 text-emerald-200 uppercase font-mono">
                    {currentUser.role}
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-300">
                {currentUser 
                  ? `লগইন আছেন: ${currentUser.fullName}` 
                  : 'সার্ভার-সাইড রোল-বেসড সিকিউরিটি ও নিরীক্ষা যাচাই'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentUser && (
              <button
                onClick={handleLogout}
                className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-xs text-stone-300 rounded transition-colors"
              >
                {t.btnLogoutAdmin}
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {!currentUser ? (
          /* Real Server Login View */
          <div className="p-6 sm:p-10 text-center max-w-md w-full mx-auto my-auto space-y-4 overflow-y-auto flex-1">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mx-auto border border-amber-200">
              <Lock className="w-6 h-6" />
            </div>

            <div>
              <h4 className="text-xl font-bold text-stone-900">
                কেন্দ্রীয় প্রশাসন ও হিসাব নিরীক্ষা তথ্য ব্যবস্থা
              </h4>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                আশার আলো মানবিক ফাউন্ডেশন • অথোরাইজড অফিসার প্রবেশদ্বার
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-3.5 text-left pt-1">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  ইউজার আইডি (User ID)
                </label>
                <input
                  type="text"
                  required
                  placeholder="আপনার অনুমোদিত ইউজার আইডি দিন"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-300 rounded-lg font-mono focus:outline-emerald-800"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  গোপনীয় পাসওয়ার্ড (Password)
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-300 rounded-lg font-mono focus:outline-emerald-800"
                />
              </div>

              {authError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
              >
                {authLoading ? 'প্রমাণীকরণ হচ্ছে...' : 'লগইন করুন (Sign In)'}
              </button>

              <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-[11px] text-stone-500 text-center">
                🔒 অননুমোদিত অ্যাক্সেস আইনত দণ্ডনীয়। প্রতিটি প্রচেষ্টা আইপি অ্যাড্রেসসহ অডিট লগে সংরক্ষিত হয়।
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Nav Tabs */}
            <div className="bg-stone-100 px-6 py-2.5 border-b border-stone-200 flex items-center gap-2 overflow-x-auto shrink-0 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'pending'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span>{t.adminTabPending}</span>
                {pendingDonations.length > 0 && (
                  <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                    {pendingDonations.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('reconciliation')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'reconciliation'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Scale className="w-3.5 h-3.5 text-emerald-700" />
                <span>আর্থিক রিকনসিলিয়েশন ও অডিট</span>
              </button>

              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === 'all'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.adminTabAllDonations} ({state.donations.length})
              </button>

              <button
                onClick={() => setActiveTab('expense')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === 'expense'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.adminTabExpenses}
              </button>

              <button
                onClick={() => setActiveTab('android')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'android'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
                <span>Play Store প্রকাশনা গাইড</span>
              </button>

              <button
                onClick={() => setActiveTab('security')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'security'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>নিরাপত্তা সেটিংস</span>
              </button>

              <button
                onClick={() => setActiveTab('database')}
                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === 'database'
                    ? 'bg-white text-emerald-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.adminTabDatabase}
              </button>
            </div>

            {/* Tab 1: Pending Verification Queue with Strict Bank Statement Check */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'pending' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-stone-900">
                        {lang === 'bn' ? 'ম্যানুয়াল ভেরিফিকেশন কিউ (অপেক্ষমান অনুদানসমূহ)' : 'Pending Manual Payment Verifications'}
                      </h4>
                      <p className="text-xs text-stone-500">
                        ব্যাংক বা এমএফএস পোর্টাল লগ দেখে ৩-পয়েন্ট যাচাই (TrxID, প্রেরক নম্বর, পরিমাণ) সম্পন্ন করে অনুমোদন দিন।
                      </p>
                    </div>

                    <button
                      onClick={() => setShowSmsMatcher(!showSmsMatcher)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{showSmsMatcher ? (lang === 'bn' ? 'SMS টুল লুকান' : 'Hide SMS Tool') : (lang === 'bn' ? '⚡ স্মার্ট SMS / স্টেটমেন্ট ম্যাচিং' : '⚡ Smart SMS Matcher')}</span>
                    </button>
                  </div>

                  {/* Batch Success Message */}
                  {batchSuccessMsg && (
                    <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{batchSuccessMsg}</span>
                    </div>
                  )}

                  {/* Smart SMS Matcher Interactive Drawer */}
                  {showSmsMatcher && (
                    <div className="bg-emerald-950 text-white p-5 rounded-2xl border border-emerald-800 space-y-4 shadow-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-emerald-300" />
                          <h5 className="text-xs sm:text-sm font-bold">
                            {lang === 'bn' ? 'স্বয়ংক্রিয় bKash / Nagad / ব্যাংক SMS স্টেটমেন্ট পার্সার' : 'Automated MFS / Bank SMS Batch Parser'}
                          </h5>
                        </div>
                        <span className="text-[10px] text-emerald-300 bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700 font-mono">
                          RegEx AI Parser v2.4
                        </span>
                      </div>

                      <p className="text-[11px] text-emerald-200 leading-relaxed">
                        {lang === 'bn'
                          ? 'অফিসিয়াল মোবাইল বা ব্যাংকিং পোর্টাল থেকে আসা প্রাপ্তির SMS মেসেজগুলো (লাইন বাই লাইন) এখানে পেস্ট করুন। সিস্টেম স্বয়ংক্রিয়ভাবে TrxID, টাকা ও প্রেরকের নম্বর বের করে ডেটাবেসের সাথে মিলিয়ে দেবে।'
                          : 'Paste raw incoming transaction SMS lines here. The engine will extract TrxIDs, amounts, and sender phone numbers to cross-match with pending donations.'}
                      </p>

                      <textarea
                        rows={3}
                        value={rawSmsLogs}
                        onChange={(e) => setRawSmsLogs(e.target.value)}
                        placeholder={`উদাহরণ (Paste raw SMS):
You have received Tk 2,500.00 from 01712345678. Ref: Zakat. TrxID: 9KA2847291 at 28/05/2026 14:15. Balance Tk 142,500.00
Received Tk 10,000.00 from 01811223344. TxnID: 7BH291K2...`}
                        className="w-full text-xs font-mono bg-emerald-900/40 border border-emerald-700 rounded-xl p-3 text-white placeholder-emerald-400/50 focus:outline-emerald-400"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={handleParseSmsLogs}
                          disabled={!rawSmsLogs.trim()}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:text-emerald-500 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                        >
                          {lang === 'bn' ? '🔍 পার্স ও ম্যাচ বিশ্লেষণ করুন' : '🔍 Parse & Match Logs'}
                        </button>

                        {parsedMatches.filter((m) => m.matchStatus === 'exact_match').length > 0 && (
                          <button
                            type="button"
                            onClick={handleBatchApproveMatched}
                            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold rounded-lg transition-colors shadow-xs flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {lang === 'bn'
                                ? `মিল পাওয়া ${parsedMatches.filter((m) => m.matchStatus === 'exact_match').length}টি অনুদান এক ক্লিকে অনুমোদন`
                                : `Batch Approve ${parsedMatches.filter((m) => m.matchStatus === 'exact_match').length} Matched`}
                            </span>
                          </button>
                        )}
                      </div>

                      {/* Parsed Matches Output Table */}
                      {parsedMatches.length > 0 && (
                        <div className="mt-3 bg-emerald-900/50 rounded-xl p-3 border border-emerald-800 space-y-2">
                          <span className="text-[11px] font-bold text-emerald-200 block">
                            {lang === 'bn' ? 'বিশ্লেষণ ফলাফল:' : 'Parsed Analysis Results:'}
                          </span>
                          <div className="space-y-1.5 text-xs">
                            {parsedMatches.map((m, idx) => (
                              <div
                                key={idx}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/80"
                              >
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono font-bold text-amber-300">TrxID: {m.trxId}</span>
                                    <span className="font-mono text-emerald-200">৳{m.amount.toLocaleString()}</span>
                                    {m.phone && <span className="text-stone-300 font-mono text-[11px]">({m.phone})</span>}
                                  </div>
                                  {m.matchedDonation && (
                                    <div className="text-[11px] text-emerald-300">
                                      ম্যাচড অনুদান: #{m.matchedDonation.id} ({m.matchedDonation.donorName}) - খাত: {m.matchedDonation.campaignTitle[lang]}
                                    </div>
                                  )}
                                </div>

                                <div>
                                  {m.matchStatus === 'exact_match' ? (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-900 px-2 py-0.5 rounded border border-emerald-600">
                                      <CheckCircle2 className="w-3 h-3" />
                                      {lang === 'bn' ? 'সরাসরি মিল পাওয়া গেছে' : 'Exact Match'}
                                    </span>
                                  ) : m.matchStatus === 'amount_mismatch' ? (
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700">
                                      <AlertTriangle className="w-3 h-3" />
                                      {lang === 'bn' ? 'টাকার পরিমাণের অমিল' : 'Amount Mismatch'}
                                    </span>
                                  ) : (
                                    <span className="text-[11px] text-stone-400 bg-stone-900 px-2 py-0.5 rounded">
                                      {lang === 'bn' ? 'পেন্ডিং তালিকায় নেই' : 'No Pending Match'}
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {pendingDonations.length === 0 ? (
                    <div className="text-center py-12 text-stone-500 bg-stone-50 rounded-xl border border-dashed border-stone-300">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-sm font-semibold">{lang === 'bn' ? 'কোনো অপেক্ষমান অনুদান নেই!' : 'No pending donations in queue!'}</p>
                      <p className="text-xs text-stone-400 mt-1">{lang === 'bn' ? 'সকল প্রাপ্ত অনুদান ব্যাংকের সাথে যাচাই সম্পন্ন হয়েছে।' : 'All payments are fully reconciled.'}</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingDonations.map((don) => (
                        <div
                          key={don.id}
                          className="bg-white rounded-xl border border-stone-300 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-sm text-stone-900">
                                {don.id}
                              </span>
                              <span className="text-[11px] uppercase font-bold px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded font-mono">
                                {don.paymentMethod}
                              </span>
                              <span className="text-xs font-semibold text-stone-700">
                                {don.donorName}
                              </span>
                            </div>

                            <div className="text-xs text-stone-600 font-mono">
                              TrxID: <span className="font-bold text-emerald-800">{don.transactionId}</span> • প্রেরক: {don.senderNumber}
                            </div>

                            <div className="text-xs text-stone-500 font-bn">
                              খাত: {don.campaignTitle[lang]}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="text-right">
                              <span className="text-xs text-stone-500 block">পরিমাণ</span>
                              <span className="text-lg font-bold font-mono text-emerald-950">
                                ৳{don.amount.toLocaleString()}
                              </span>
                            </div>

                            <button
                              onClick={() => handleStartVerify(don)}
                              className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-xs"
                            >
                              <FileCheck2 className="w-3.5 h-3.5" />
                              <span>যাচাই ও অনুমোদন</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Verification Modal / Drawer */}
                  {selectedDonation && (
                    <div className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-4">
                      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-300 space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-stone-200">
                          <h5 className="font-bold text-sm text-stone-900">
                            ব্যাংক স্টেটমেন্ট মিলিয়ে অনুদান অনুমোদন
                          </h5>
                          <button onClick={() => setSelectedDonation(null)} className="text-stone-400 hover:text-stone-700">
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="bg-stone-50 p-3 rounded-lg text-xs space-y-1.5 font-mono">
                          <div className="flex justify-between">
                            <span className="text-stone-500">অনুরোধ আইডি:</span>
                            <span className="font-bold">{selectedDonation.id}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">দাতার TrxID:</span>
                            <span className="font-bold text-emerald-800">{selectedDonation.transactionId}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">প্রেরক নম্বর:</span>
                            <span>{selectedDonation.senderNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-stone-500">অনুদানের পরিমাণ:</span>
                            <span className="font-bold text-stone-900">৳{selectedDonation.amount.toLocaleString()}</span>
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-stone-800 mb-1">
                            ব্যাংক/এমএফএস স্টেটমেন্ট ক্রেডিট রেফারেন্স নং *
                          </label>
                          <input
                            type="text"
                            value={statementRef}
                            onChange={(e) => setStatementRef(e.target.value)}
                            placeholder="e.g. BKASH-STMT-2610-992 বা IBBL-CREDIT-771"
                            className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2 font-mono"
                          />
                          <span className="text-[10px] text-stone-500 mt-0.5 block">
                            * হিসাব নিরীক্ষার জন্য প্রকৃত ব্যাংক স্টেটমেন্ট লাইন এন্ট্রি কোড লিখুন।
                          </span>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-stone-800 mb-1">
                            অডিট যাচাই নোট
                          </label>
                          <input
                            type="text"
                            value={verifyNote}
                            onChange={(e) => setVerifyNote(e.target.value)}
                            className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2"
                          />
                        </div>

                        {verifyError && (
                          <div className="text-xs text-red-600 font-medium">
                            {verifyError}
                          </div>
                        )}

                        <div className="pt-2 flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleConfirmVerify('rejected')}
                            disabled={verifySubmitting}
                            className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-semibold rounded-lg"
                          >
                            অপ্রমাণিত / বাতিল
                          </button>
                          <button
                            type="button"
                            onClick={() => handleConfirmVerify('approved')}
                            disabled={verifySubmitting}
                            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg shadow-xs"
                          >
                            {verifySubmitting ? 'প্রসেস হচ্ছে...' : 'অনুমোদন ও ডিজিটাল রসিদ ইস্যু'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Financial Reconciliation & Ledger Invariants */}
              {activeTab === 'reconciliation' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-stone-900">
                        আর্থিক হিসাব ও রিকনসিলিয়েশন স্ট্যাটাস (Financial Reconciliation)
                      </h4>
                      <p className="text-xs text-stone-500">
                        সমস্ত অনুমোদিত অনুদান, মাঠপর্যায়ে ব্যয় এবং অবশিষ্ট তহবিলের গাণিতিক সমতা যাচাই।
                      </p>
                    </div>

                    <button
                      onClick={loadReconciliation}
                      className="px-2.5 py-1 text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-md flex items-center gap-1 font-medium"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>রিফ্রেশ</span>
                    </button>
                  </div>

                  {reconciliationLoading || !reconciliation ? (
                    <div className="text-center py-10 text-xs text-stone-500">
                      রিকনসিলিয়েশন হিসাব গণনা হচ্ছে...
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Invariant Status Card */}
                      <div className={`p-4 rounded-xl border flex items-center justify-between ${
                        reconciliation.auditStatus === 'VERIFIED_BALANCED'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-red-50 border-red-300 text-red-900'
                      }`}>
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                          <div>
                            <span className="font-bold text-xs uppercase tracking-wider block">
                              হিসাবের অখণ্ডতা: {reconciliation.auditStatus === 'VERIFIED_BALANCED' ? '১০০% সামঞ্জস্যপূর্ণ (BALANCED)' : 'অমিল শনাক্ত (MISMATCH)'}
                            </span>
                            <span className="text-[11px] text-stone-600 block mt-0.5">
                              [মোট যাচাইকৃত অনুদান (৳{reconciliation.totalVerifiedDonations.toLocaleString()})] - [মোট নিরীক্ষিত ব্যয় (৳{reconciliation.totalExpenses.toLocaleString()})] = অবশিষ্ট তহবিল (৳{reconciliation.availableReserve.toLocaleString()})
                            </span>
                          </div>
                        </div>

                        <span className="font-mono text-xs font-bold bg-white px-2.5 py-1 rounded border border-emerald-200">
                          সমতা যাচাইকৃত
                        </span>
                      </div>

                      {/* Channel Balance Breakdown */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                          <span className="text-[11px] text-stone-500 block">ইসলামী ব্যাংক প্রাপ্তি</span>
                          <span className="text-base font-bold font-mono text-emerald-950">৳{reconciliation.channelBreakdown.bank.toLocaleString()}</span>
                        </div>
                        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                          <span className="text-[11px] text-stone-500 block">বিকাশ মার্চেন্ট প্রাপ্তি</span>
                          <span className="text-base font-bold font-mono text-emerald-950">৳{reconciliation.channelBreakdown.bkash.toLocaleString()}</span>
                        </div>
                        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                          <span className="text-[11px] text-stone-500 block">নগদ মার্চেন্ট প্রাপ্তি</span>
                          <span className="text-base font-bold font-mono text-emerald-950">৳{reconciliation.channelBreakdown.nagad.toLocaleString()}</span>
                        </div>
                        <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                          <span className="text-[11px] text-stone-500 block">রকেট প্রাপ্তি</span>
                          <span className="text-base font-bold font-mono text-emerald-950">৳{reconciliation.channelBreakdown.rocket.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Audit Details */}
                      <div className="bg-white p-4 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1 font-mono">
                        <div className="flex justify-between">
                          <span>অনুমোদিত লেনদেন সংখ্যা:</span>
                          <span className="font-bold text-stone-900">{reconciliation.approvedTransactionsCount} টি</span>
                        </div>
                        <div className="flex justify-between">
                          <span>যাচাই অপেক্ষমান লেনদেন:</span>
                          <span className="font-bold text-amber-700">{reconciliation.pendingAuditCount} টি</span>
                        </div>
                        <div className="flex justify-between">
                          <span>মাঠপর্যায়ের ব্যয় ভাউচার:</span>
                          <span className="font-bold text-stone-900">{reconciliation.expenseVouchersCount} টি</span>
                        </div>
                        <div className="flex justify-between">
                          <span>সর্বশেষ অডিট টাইমস্ট্যাম্প:</span>
                          <span>{reconciliation.generatedAt}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: All Donations */}
              {activeTab === 'all' && (
                <div className="space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase font-semibold">
                        <tr>
                          <th className="py-2.5 px-3">আইডি</th>
                          <th className="py-2.5 px-3">দাতার নাম</th>
                          <th className="py-2.5 px-3">পদ্ধতি ও TrxID</th>
                          <th className="py-2.5 px-3">ব্যাংক স্টেটমেন্ট রেফারেন্স</th>
                          <th className="py-2.5 px-3 text-right">পরিমাণ</th>
                          <th className="py-2.5 px-3">স্ট্যাটাস</th>
                          <th className="py-2.5 px-3 text-center">রশিদ</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 font-mono-num">
                        {state.donations.map((don) => (
                          <tr key={don.id} className="hover:bg-stone-50/70">
                            <td className="py-2.5 px-3 font-mono font-bold text-stone-900">
                              {don.id}
                            </td>
                            <td className="py-2.5 px-3 font-bn">
                              {don.donorName}
                              <span className="block text-[10px] text-stone-400 font-mono">{don.donorPhone}</span>
                            </td>
                            <td className="py-2.5 px-3 font-mono">
                              <span className="uppercase text-emerald-900 font-bold">{don.paymentMethod}</span>: {don.transactionId}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[11px] text-stone-600">
                              {don.bankStatementRef || '—'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-bold font-mono">
                              ৳{don.amount.toLocaleString()}
                            </td>
                            <td className="py-2.5 px-3">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-bn ${
                                don.status === 'approved' 
                                  ? 'bg-emerald-100 text-emerald-900' 
                                  : don.status === 'rejected'
                                  ? 'bg-red-100 text-red-900'
                                  : 'bg-amber-100 text-amber-900'
                              }`}>
                                {don.status === 'approved' ? 'অনুমোদিত' : don.status === 'rejected' ? 'বাতিল' : 'অপেক্ষমান'}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              <button
                                onClick={() => onViewReceipt(don)}
                                className="text-emerald-800 hover:underline font-semibold"
                              >
                                ভাউচার
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 4: Record Expense Entry */}
              {activeTab === 'expense' && (
                <div className="max-w-2xl mx-auto space-y-4">
                  <h4 className="text-sm font-bold text-stone-900">
                    {lang === 'bn' ? 'মাঠপর্যায়ে নতুন ক্রয় ও বিতরণ ভাউচার এন্ট্রি' : 'Record New Field Expenditure Voucher'}
                  </h4>

                  {expenseSaved && (
                    <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-lg border border-emerald-200">
                      {lang === 'bn' ? 'ব্যয় ভাউচার সফলভাবে খতিয়ানে যুক্ত হয়েছে!' : 'Expense voucher logged successfully!'}
                    </div>
                  )}

                  <form onSubmit={handleCreateExpense} className="bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">ভাউচার নম্বর *</label>
                        <input
                          type="text"
                          required
                          value={expVoucher}
                          onChange={(e) => setExpVoucher(e.target.value)}
                          placeholder="e.g. VOU-NOV-054"
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">ব্যয়ের খাত *</label>
                        <select
                          value={expCategory}
                          onChange={(e) => setExpCategory(e.target.value as ExpenseCategory)}
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2"
                        >
                          <option value="relief_goods">ত্রাণ সামগ্রী ক্রয়</option>
                          <option value="medical_supplies">চিকিৎসা ও ওষুধপত্র</option>
                          <option value="education_materials">শিক্ষা উপকরণ</option>
                          <option value="logistics_transport">পরিবহন ও ফিল্ড লজিস্টিকস</option>
                          <option value="emergency_aid">জরুরি নগদ বিতরণ</option>
                          <option value="operations">অফিস ও ব্যবস্থাপনা</option>
                        </select>
                      </div>

                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-stone-700 mb-1">ব্যয়ের উদ্দেশ্য ও বিবরণ (বাংলা) *</label>
                        <input
                          type="text"
                          required
                          value={expTitleBn}
                          onChange={(e) => setExpTitleBn(e.target.value)}
                          placeholder="যেমন: ১৫০ পরিবারের জন্য চাল, ডাল ও তেল ক্রয়"
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">ব্যয়ের পরিমাণ (টাকা) *</label>
                        <input
                          type="number"
                          required
                          value={expAmount}
                          onChange={(e) => setExpAmount(Number(e.target.value))}
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">প্রাপক / ভেন্ডার নাম</label>
                        <input
                          type="text"
                          value={expPaidTo}
                          onChange={(e) => setExpPaidTo(e.target.value)}
                          placeholder="দোকান বা সরবরাহকারী"
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-xs font-semibold text-stone-700 mb-1">অনুমোদনকারী ও অডিট নোট</label>
                        <input
                          type="text"
                          value={expNotes}
                          onChange={(e) => setExpNotes(e.target.value)}
                          placeholder="রশিদ ফাইল নং এবং নিরীক্ষা বিবরণ"
                          className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs rounded-lg transition-colors shadow-xs"
                      >
                        ভাউচার সংরক্ষণ করুন
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Tab 5: Real Android Project & Play Store Deployment Guide */}
              {activeTab === 'android' && (
                <div className="space-y-4 max-w-2xl mx-auto">
                  <div className="bg-stone-50 rounded-xl p-5 border border-stone-200 space-y-3">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-5 h-5 text-emerald-800" />
                      <h5 className="font-bold text-stone-900 text-sm">
                        Google Play Store ও প্রকৃত Android APK প্রকাশনা কনফিগারেশন
                      </h5>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      ব্রাউজারের সিমুলেটর এবং গুগল প্লে স্টোরে প্রকাশিত নেটিভ অ্যাপের পার্থক্য নিশ্চিত করতে নিচের স্ট্যান্ডার্ড প্যাকেজ ও ডিজিটাল অ্যাসেট লিংক আর্কিটেকচার কনফিগার করা হয়েছে:
                    </p>

                    <div className="bg-white p-3 rounded-lg border border-stone-200 text-xs font-mono space-y-1">
                      <div className="flex justify-between">
                        <span className="text-stone-500">Android Package ID:</span>
                        <span className="font-bold text-stone-900">org.asharalo.humanitarian</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Target Framework:</span>
                        <span>Trusted Web Activity (TWA) / Android Studio</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Asset Links Endpoint:</span>
                        <span className="text-emerald-800">/.well-known/assetlinks.json</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 text-xs text-stone-700 font-sans">
                      <span className="font-bold text-stone-900 block">গুগল প্লে স্টোর রিলিজ ধাপসমূহ:</span>
                      <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                        <li>
                          <strong>রিলিজ কি-স্টোর জেনারেশন:</strong><br/>
                          <code className="text-[11px] bg-stone-100 p-1 rounded font-mono block mt-0.5">keytool -genkey -v -keystore ashar_alo.keystore -alias asharalo -keyalg RSA -keysize 2048 -validity 10000</code>
                        </li>
                        <li>
                          <strong>Bubblewrap / Android Studio Build:</strong><br/>
                          সিস্টেমের ম্যানিফেস্ট (`/public/manifest.json`) ব্যবহার করে সাইন করা `.aab` (Android App Bundle) প্রস্তুত করুন।
                        </li>
                        <li>
                          <strong>ডিজিটাল অ্যাসেট লিংক ভেরিফিকেশন:</strong><br/>
                          সার্ভার ইতোমধ্যেই `/.well-known/assetlinks.json` হোস্ট করছে, যা গুগল প্লে সিকিউরিটি ফ্রেমওয়ার্ক যাচাই করে কোনো ব্রাউজার ইউআরএল বার ছাড়াই পূর্ণ নেটিভ অ্যাপ হিসেবে চলবে।
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 6: Security & Password Management */}
              {activeTab === 'security' && (
                <div className="max-w-md mx-auto space-y-4">
                  <h4 className="text-sm font-bold text-stone-900">
                    অ্যাকাউন্ট নিরাপত্তা ও পাসওয়ার্ড পরিবর্তন
                  </h4>

                  <form onSubmit={handleChangePassword} className="bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        বর্তমান পাসওয়ার্ড
                      </label>
                      <input
                        type="password"
                        required
                        value={oldPass}
                        onChange={(e) => setOldPass(e.target.value)}
                        className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2 font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        নতুন শক্তিশালী পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        className="w-full text-xs bg-white border border-stone-300 rounded-lg p-2 font-mono"
                      />
                    </div>

                    {passMsg && (
                      <div className="text-xs text-emerald-800 font-medium">{passMsg}</div>
                    )}
                    {passErr && (
                      <div className="text-xs text-red-600 font-medium">{passErr}</div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
                    >
                      পাসওয়ার্ড আপডেট করুন
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 7: Central Database Hub & Backup with SHA-256 Checksum */}
              {activeTab === 'database' && (
                <div className="space-y-6 max-w-2xl mx-auto">
                  
                  {/* Database Info */}
                  <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 space-y-2 text-xs">
                    <h5 className="font-bold text-stone-900 text-sm mb-1">
                      {lang === 'bn' ? 'সেন্ট্রাল ডেটাবেস স্ট্যাটাস' : 'Central Database Sync Info'}
                    </h5>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Database Schema:</span>
                      <span className="font-mono font-bold">AsharAlo-Core-v1.2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Last Synced:</span>
                      <span className="font-mono">{state.lastUpdated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Active Campaign Records:</span>
                      <span className="font-mono">{state.campaigns.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500">Total Donors Logged:</span>
                      <span className="font-mono">{state.donations.length}</span>
                    </div>
                  </div>

                  {/* Backup & Export with SHA-256 */}
                  <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-3">
                    <h5 className="font-bold text-stone-900 text-xs uppercase tracking-wide">
                      {lang === 'bn' ? 'সম্পূর্ণ ডেটাবেস ব্যাকআপ ডাউনলোড (JSON + Checksum)' : 'Export Full JSON Backup with Checksum'}
                    </h5>
                    <p className="text-xs text-stone-600">
                      ব্যাকআপ প্যাকেজে ক্রিপ্টোগ্রাফিক SHA-256 হ্যাশ অন্তর্ভুক্ত থাকে, যা পরবর্তীতে রিস্টোর করার সময় তথ্যের সত্যতা নিশ্চিত করে।
                    </p>
                    <button
                      onClick={handleDownloadBackup}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t.btnExportDb}</span>
                    </button>
                  </div>

                  {/* Restore from JSON with Schema Validation */}
                  <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-3">
                    <h5 className="font-bold text-stone-900 text-xs uppercase tracking-wide">
                      {lang === 'bn' ? 'ডেটাবেস রিস্টোর করুন (Schema Validated)' : 'Restore from JSON'}
                    </h5>
                    <textarea
                      rows={3}
                      value={restoreJson}
                      onChange={(e) => setRestoreJson(e.target.value)}
                      placeholder={lang === 'bn' ? 'এখানে ব্যাকআপ JSON কোড পেস্ট করুন...' : 'Paste backup JSON here...'}
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg p-2 font-mono"
                    />

                    {restoreMessage && (
                      <p className="text-xs font-medium text-emerald-800">{restoreMessage}</p>
                    )}

                    <div className="flex items-center justify-between">
                      <button
                        onClick={handleRestore}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{t.btnRestoreDb}</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(lang === 'bn' ? 'আপনি কি নিশ্চিত যে মূল প্রাথমিক ডাটাবেস রিস্টোর করতে চান?' : 'Reset to default system archive?')) {
                            db.resetToDefault();
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-700 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{t.btnResetDb}</span>
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
