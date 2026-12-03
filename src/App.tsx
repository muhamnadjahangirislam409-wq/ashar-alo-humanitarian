/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { db } from './db/database';
import { CentralDatabaseState, Language, Campaign, Donation, Volunteer } from './types';
import { Header } from './components/Header';
import { MainTabBar, TabKey } from './components/MainTabBar';
import { TabFooterNav } from './components/TabFooterNav';
import { HomeQuickNavCards } from './components/HomeQuickNavCards';
import { HeroSection } from './components/HeroSection';
import { ManualVerificationBanner } from './components/ManualVerificationBanner';
import { CampaignsSection } from './components/CampaignsSection';
import { ReceiptSearchSection } from './components/ReceiptSearchSection';
import { TransparencyLedger } from './components/TransparencyLedger';
import { AidRequestSection } from './components/AidRequestSection';
import { VolunteerSection } from './components/VolunteerSection';
import { FieldGallerySection } from './components/FieldGallerySection';
import { ExecutiveLeadership } from './components/ExecutiveLeadership';
import { DonationFormModal } from './components/DonationFormModal';
import { DonationReceiptModal } from './components/DonationReceiptModal';
import { AdminPanelModal } from './components/AdminPanelModal';
import { ZakatCalculatorModal } from './components/ZakatCalculatorModal';
import { VolunteerIdCardModal } from './components/VolunteerIdCardModal';
import { AidTrackingModal } from './components/AidTrackingModal';
import { FloatingDonateButton } from './components/FloatingDonateButton';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { AndroidAppView } from './components/AndroidAppView';
import { Footer } from './components/Footer';

export default function App() {
  const [dbState, setDbState] = useState<CentralDatabaseState>(db.getState());
  const [lang, setLang] = useState<Language>('bn');
  const [activeView, setActiveView] = useState<'web' | 'android'>('web');
  const [activeTab, setActiveTab] = useState<TabKey>('home');

  // Modals
  const [isDonationModalOpen, setIsDonationModalOpen] = useState<boolean>(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [presetDonationAmount, setPresetDonationAmount] = useState<number | undefined>(undefined);
  const [receiptDonation, setReceiptDonation] = useState<Donation | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isZakatOpen, setIsZakatOpen] = useState<boolean>(false);
  const [isVolunteerCardOpen, setIsVolunteerCardOpen] = useState<boolean>(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  const [isAidTrackingOpen, setIsAidTrackingOpen] = useState<boolean>(false);
  const [trackingToken, setTrackingToken] = useState<string>('');

  // Subscribe to central database updates
  useEffect(() => {
    const unsubscribe = db.subscribe((newState) => {
      setDbState(newState);
    });
    return () => unsubscribe();
  }, []);

  // Lock background page scroll while any modal overlay is open
  const hasOpenModal =
    isDonationModalOpen ||
    Boolean(receiptDonation) ||
    isAdminOpen ||
    isZakatOpen ||
    isVolunteerCardOpen ||
    isAidTrackingOpen;

  useEffect(() => {
    if (!hasOpenModal) return;
    const prevOverflow = document.documentElement.style.overflowY;
    document.documentElement.style.overflowY = 'hidden';
    return () => {
      document.documentElement.style.overflowY = prevOverflow;
    };
  }, [hasOpenModal]);

  const handleOpenDonate = (campaign?: Campaign, amount?: number) => {
    setSelectedCampaign(campaign || null);
    setPresetDonationAmount(amount);
    setIsDonationModalOpen(true);
  };

  const handleViewReceipt = (donation: Donation) => {
    setReceiptDonation(donation);
  };

  const handleNavigate = (sectionOrTabId: string) => {
    setActiveView('web');
    let tab: TabKey = 'home';
    if (sectionOrTabId === 'hero' || sectionOrTabId === 'home') tab = 'home';
    else if (sectionOrTabId === 'campaigns') tab = 'campaigns';
    else if (sectionOrTabId === 'field-work' || sectionOrTabId === 'field') tab = 'field-work';
    else if (sectionOrTabId === 'transparency') tab = 'transparency';
    else if (sectionOrTabId === 'verify-receipt' || sectionOrTabId === 'verify') tab = 'verify-receipt';
    else if (sectionOrTabId === 'aid-apply' || sectionOrTabId === 'aid') tab = 'aid-apply';
    else if (sectionOrTabId === 'volunteer') tab = 'volunteer';
    else if (sectionOrTabId === 'leadership') tab = 'leadership';

    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSectionBanner = (
    kickerBn: string,
    kickerEn: string,
    titleBn: string,
    titleEn: string,
    descBn: string,
    descEn: string,
    ctaLabelBn: string,
    ctaLabelEn: string,
    onCtaClick: () => void,
    ctaVariant: 'primary' | 'secondary' = 'primary'
  ) => (
    <div className="bg-[#081F17] text-white py-9 sm:py-11 px-4 sm:px-6 lg:px-8 border-b border-[#16382C]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300 block mb-1.5">
            {lang === 'bn' ? kickerBn : kickerEn}
          </span>
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white leading-tight">
            {lang === 'bn' ? titleBn : titleEn}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
            {lang === 'bn' ? descBn : descEn}
          </p>
        </div>
        <button
          onClick={onCtaClick}
          className={`px-5 py-2.5 font-bold text-xs sm:text-sm rounded-sm transition-colors shrink-0 cursor-pointer ${
            ctaVariant === 'primary'
              ? 'bg-white hover:bg-stone-100 text-[#081F17]'
              : 'bg-white/10 hover:bg-white/20 text-white border border-white/25'
          }`}
        >
          {lang === 'bn' ? ctaLabelBn : ctaLabelEn}
        </button>
      </div>
    </div>
  );

  return (
    <div className={`min-h-dvh flex flex-col bg-[#FAF8F4] text-[#1A1917] overflow-x-clip pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0 ${lang === 'bn' ? 'font-bn' : 'font-en'}`}>

      {/* Global Header */}
      <Header
        lang={lang}
        activeView={activeView}
        onViewChange={setActiveView}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenZakat={() => setIsZakatOpen(true)}
        onOpenAidTracking={() => {
          setTrackingToken('');
          setIsAidTrackingOpen(true);
        }}
        onOpenVolunteerCard={() => {
          setSelectedVolunteer(null);
          setIsVolunteerCardOpen(true);
        }}
        activeSection={activeTab}
        onNavigate={handleNavigate}
      />

      {/* Horizontal Tab Rail + Utility Strip */}
      {activeView === 'web' && (
        <MainTabBar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          lang={lang}
          onLanguageChange={setLang}
          onOpenDonate={() => handleOpenDonate()}
          campaignCount={dbState.campaigns.length}
          volunteerCount={dbState.volunteers.length}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'android' ? (
          <AndroidAppView
            state={dbState}
            lang={lang}
            onOpenDonate={handleOpenDonate}
            onViewReceipt={handleViewReceipt}
            onSwitchToWeb={() => setActiveView('web')}
          />
        ) : (
          <div className="tab-view-container">

            {/* Tab 1: Home (মূল পাতা) */}
            {activeTab === 'home' && (
              <div>
                <HeroSection
                  lang={lang}
                  state={dbState}
                  onNavigate={handleNavigate}
                  onOpenAidTracking={() => {
                    setTrackingToken('');
                    setIsAidTrackingOpen(true);
                  }}
                  onOpenVolunteerCard={() => {
                    setSelectedVolunteer(null);
                    setIsVolunteerCardOpen(true);
                  }}
                />

                <HomeQuickNavCards
                  lang={lang}
                  state={dbState}
                  onNavigateTab={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenAidTracking={() => {
                    setTrackingToken('');
                    setIsAidTrackingOpen(true);
                  }}
                  onOpenVolunteerCard={() => {
                    setSelectedVolunteer(null);
                    setIsVolunteerCardOpen(true);
                  }}
                />

                <TabFooterNav
                  currentTab="home"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 2: Campaigns (চলমান প্রকল্প ও আপদকালীন ত্রাণ) */}
            {activeTab === 'campaigns' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · বিভাগ: ত্রাণ ও প্রকল্প',
                  'Ashar Alo · Relief & Development Projects',
                  'চলমান মানবিক প্রকল্প ও আপদকালীন ত্রাণ',
                  'Active Relief Projects & Emergency Appeals',
                  'আপনার প্রতিটি অনুদান সরাসরি ফিল্ডে খরচ হয় এবং ১০০% ভাউচার দ্বারা সমর্থিত।',
                  'Every contribution is directly audited, mapped to recipients, and backed by verifiable receipts.',
                  'সরাসরি অনুদান দিন',
                  'Make a Direct Donation',
                  () => handleOpenDonate()
                )}

                <CampaignsSection
                  campaigns={dbState.campaigns}
                  lang={lang}
                  onSelectCampaignForDonation={(camp) => handleOpenDonate(camp)}
                />

                <TabFooterNav
                  currentTab="campaigns"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 3: Field Work Gallery (মাঠপর্যায়ে কাজ ও ছবি) */}
            {activeTab === 'field-work' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · সরাসরি মাঠপর্যায়ে',
                  'Ashar Alo · Frontline Field Operations',
                  'ত্রাণ বিতরণ কার্যক্রম ও প্রামাণ্য চিত্রের আর্কাইভ',
                  'Field Operations & Documentary Archive',
                  'কক্সবাজার সদর, খুরুশকুল ইউনিয়ন ও উপকূলীয় অঞ্চলে সরাসরি পরিচালিত ত্রাণ বিতরণ এবং সুবিধাভোগীদের তথ্য।',
                  'Direct distribution photographs, beneficiary verification, and geotagged relief operations.',
                  'মাঠের কাজে সহায়তা দিন',
                  'Support Field Efforts',
                  () => handleOpenDonate()
                )}

                <FieldGallerySection
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />

                <TabFooterNav
                  currentTab="field-work"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 4: Transparency & Cash Ledger (স্বচ্ছতা ও হিসাব) */}
            {activeTab === 'transparency' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · প্রাতিষ্ঠানিক অডিট',
                  'Ashar Alo · Institutional Financial Transparency',
                  'স্বচ্ছতা, ব্যাংক খতিয়ান ও ক্যাশ ভাউচার লেজার',
                  'Public Cash Ledger & Expense Vouchers',
                  'প্রতিটি টাকার প্রাপ্তি ও ব্যয়ের স্বচ্ছ হিসাব। প্রতিটি খরচের সাথে সংশ্লিষ্ট ভাউচার ও রশিদ সংযুক্ত।',
                  'Every single donation and disbursement is recorded here with scanned receipt verification.',
                  'অ্যাডমিন অডিট পোর্টাল',
                  'Admin Audit Portal',
                  () => setIsAdminOpen(true),
                  'secondary'
                )}

                <TransparencyLedger
                  state={dbState}
                  lang={lang}
                  onViewReceipt={handleViewReceipt}
                />

                <ManualVerificationBanner
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />

                <TabFooterNav
                  currentTab="transparency"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 5: Receipt Search & Verification (রশিদ ও অনুদান যাচাই) */}
            {activeTab === 'verify-receipt' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · ডিজিটাল নিরাপত্তা সিল',
                  'Ashar Alo · Official Security Seal',
                  'অনলাইন অনুদান রশিদ ও অনুমোদন যাচাই',
                  'Donation Receipt & Transaction Verification',
                  'আপনার বিকাশ, নগদ, রকেট বা ব্যাংক লেনদেনের TrxID অথবা ফোন নম্বর দিয়ে অফিসিয়াল রশিদ সংগ্রহ করুন।',
                  'Enter your MFS Transaction ID or phone number to download your authenticated receipt.',
                  'নতুন অনুদান জমা দিন',
                  'Submit New Donation',
                  () => handleOpenDonate()
                )}

                <ReceiptSearchSection
                  donations={dbState.donations}
                  lang={lang}
                  onViewReceipt={handleViewReceipt}
                />

                <TabFooterNav
                  currentTab="verify-receipt"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 6: Aid Request & Live Tracking (সাহায্যের আবেদন ও ট্র্যাকিং) */}
            {activeTab === 'aid-apply' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · সংকটকালীন সহায়তা',
                  'Ashar Alo · Emergency Humanitarian Aid',
                  'জরুরি মানবিক সহায়তার জন্য আবেদন করুন',
                  'Apply for Distress & Medical Relief Aid',
                  'চিকিৎসা, পুষ্টিকর খাবার, শীতবস্ত্র বা দুর্যোগপূর্ণ পরিস্থিতিতে আর্থিক সহায়তার আবেদন জমা দিন।',
                  'Submit medical prescriptions, local council verification, or distress reports for review.',
                  'পূর্বের আবেদনের স্ট্যাটাস দেখুন',
                  'Track Existing Aid Status',
                  () => {
                    setTrackingToken('');
                    setIsAidTrackingOpen(true);
                  },
                  'secondary'
                )}

                <AidRequestSection
                  lang={lang}
                  onTrackAid={(token) => {
                    setTrackingToken(token);
                    setIsAidTrackingOpen(true);
                  }}
                />

                <TabFooterNav
                  currentTab="aid-apply"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 7: Volunteers & ID Card (স্বেচ্ছাসেবক পরিবার ও আইডি কার্ড) */}
            {activeTab === 'volunteer' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · মাঠের শক্তি',
                  'Ashar Alo · Grassroots Frontline Volunteers',
                  'স্বেচ্ছাসেবক পরিবার ও ডিজিটাল পরিচয়পত্র',
                  'Volunteer Community & Verified ID Cards',
                  'দেশের প্রতিটি জেলা ও উপজেলায় আর্তমানবতার সেবায় কাজ করে যাচ্ছে আমাদের নিবন্ধিত স্বেচ্ছাসেবকরা।',
                  'Our verified frontline volunteer network delivers emergency aid with full transparency.',
                  'অফিসিয়াল আইডি কার্ড মুদ্রণ',
                  'Print Official ID Card',
                  () => {
                    setSelectedVolunteer(null);
                    setIsVolunteerCardOpen(true);
                  },
                  'secondary'
                )}

                <VolunteerSection
                  lang={lang}
                  onViewIdCard={(vol) => {
                    setSelectedVolunteer(vol);
                    setIsVolunteerCardOpen(true);
                  }}
                />

                <TabFooterNav
                  currentTab="volunteer"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

            {/* Tab 8: Leadership & Governance (পরিচালনা পরিষদ) */}
            {activeTab === 'leadership' && (
              <div>
                {renderSectionBanner(
                  'আশার আলো · প্রাতিষ্ঠানিক প্রশাসন',
                  'Ashar Alo · Executive Governance & Board',
                  'কার্যনির্বাহী পরিষদ ও উপদেষ্টা মণ্ডলী',
                  'Executive Leadership & Advisory Council',
                  'সমাজসেবা অধিদপ্তরের অনুমোদন ও গঠনতন্ত্র অনুযায়ী পরিচালিত নিবেদিতপ্রাণ নেতৃত্ব।',
                  'Led by respected educationists, medical professionals, and humanitarian organizers.',
                  'আর্থিক স্বচ্ছতা খতিয়ান',
                  'View Financial Ledger',
                  () => handleNavigate('transparency'),
                  'secondary'
                )}

                <ExecutiveLeadership lang={lang} />

                <TabFooterNav
                  currentTab="leadership"
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  lang={lang}
                  onOpenDonate={() => handleOpenDonate()}
                />
              </div>
            )}

          </div>
        )}
      </main>

      {/* Institutional Footer */}
      <Footer
        lang={lang}
        onLanguageChange={setLang}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Floating Donation Button (Shown outside Home tab to keep Home non-financial) */}
      {activeTab !== 'home' && activeView === 'web' && (
        <FloatingDonateButton
          onOpenDonate={() => handleOpenDonate()}
          lang={lang}
        />
      )}

      {/* Native Mobile App Bottom Navigation Bar */}
      {activeView === 'web' && (
        <MobileBottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          lang={lang}
        />
      )}

      {/* Offline Status Indicator */}
      <OfflineIndicator lang={lang} />

      {/* Modals */}
      <DonationFormModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        lang={lang}
        campaigns={dbState.campaigns}
        initialCampaign={selectedCampaign}
        initialAmount={presetDonationAmount}
        onDonationSubmitted={() => {}}
      />

      <DonationReceiptModal
        donation={receiptDonation}
        onClose={() => setReceiptDonation(null)}
        lang={lang}
      />

      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        lang={lang}
        state={dbState}
        onViewReceipt={handleViewReceipt}
      />

      <ZakatCalculatorModal
        isOpen={isZakatOpen}
        onClose={() => setIsZakatOpen(false)}
        lang={lang}
        onDonateZakat={(calcAmount) => {
          setIsZakatOpen(false);
          const zakatCampaign = dbState.campaigns.find((c) => c.id === 'camp-winter-clothes') || dbState.campaigns[0];
          setSelectedCampaign(zakatCampaign);
          setPresetDonationAmount(calcAmount);
          setIsDonationModalOpen(true);
        }}
      />

      <VolunteerIdCardModal
        isOpen={isVolunteerCardOpen}
        onClose={() => setIsVolunteerCardOpen(false)}
        lang={lang}
        volunteers={dbState.volunteers}
        initialVolunteer={selectedVolunteer}
      />

      <AidTrackingModal
        isOpen={isAidTrackingOpen}
        onClose={() => setIsAidTrackingOpen(false)}
        lang={lang}
        aidRequests={dbState.aidRequests}
        initialToken={trackingToken}
      />

    </div>
  );
}
