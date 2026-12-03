import React, { useState } from 'react';
import { Download, X, Smartphone, Share, PlusSquare, CheckCircle, Info } from 'lucide-react';
import { Language } from '../types';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface HeaderPWAInstallBannerProps {
  lang: Language;
}

export const HeaderPWAInstallBanner: React.FC<HeaderPWAInstallBannerProps> = ({ lang }) => {
  const { isInstalled, isIOS, install, hasNativePrompt } = usePWAInstall();
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('pwa_install_banner_dismissed') === 'true';
    } catch {
      return false;
    }
  });
  const [showIOSModal, setShowIOSModal] = useState<boolean>(false);
  const [showAndroidManualModal, setShowAndroidManualModal] = useState<boolean>(false);

  if (isInstalled || isDismissed) {
    return null;
  }

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      sessionStorage.setItem('pwa_install_banner_dismissed', 'true');
    } catch {
      // ignore storage error
    }
  };

  const handleInstallClick = async () => {
    if (hasNativePrompt) {
      const result = await install();
      if (result === 'manual_needed') {
        if (isIOS) {
          setShowIOSModal(true);
        } else {
          setShowAndroidManualModal(true);
        }
      }
    } else if (isIOS) {
      setShowIOSModal(true);
    } else {
      setShowAndroidManualModal(true);
    }
  };

  return (
    <>
      <aside
        aria-label="App Installation Banner"
        className="bg-[#1A1917] text-[#FAF8F4] px-3 sm:px-6 py-2 border-b border-stone-800 w-full max-w-full overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="./icon.svg"
              alt="Ashar Alo App"
              className="w-6 h-6 rounded-sm bg-[#0F3D2E] p-0.5 shrink-0"
            />
            <div className="min-w-0 flex items-center gap-2 text-xs">
              <span className="font-semibold text-white truncate">
                {lang === 'bn' ? 'আশার আলো মোবাইল অ্যাপ' : 'Ashar Alo Mobile App'}
              </span>
              <span className="hidden md:inline text-stone-400">
                {lang === 'bn'
                  ? '· মাঠকর্মী ও স্বেচ্ছাসেবকদের অফলাইন ব্যবহারের জন্য'
                  : '· Offline field reporting & instant volunteer access'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF8F4] hover:bg-stone-200 text-[#1A1917] font-semibold text-xs rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              title={lang === 'bn' ? 'ব্রাউজারের মাধ্যমে মোবাইলে অ্যাপ ইনস্টল করুন' : 'Install PWA to home screen'}
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? 'ইনস্টল অ্যাপ' : 'Install App'}</span>
            </button>

            <button
              onClick={handleDismiss}
              className="p-1 text-stone-400 hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label={lang === 'bn' ? 'ব্যানার বন্ধ করুন' : 'Dismiss banner'}
              title={lang === 'bn' ? 'বন্ধ করুন' : 'Dismiss'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {showIOSModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain flex items-start justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm my-auto max-h-[90dvh] overflow-y-auto rounded-md bg-white p-5 shadow-2xl border border-[#E4E0D8] text-[#1A1917]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E0D8]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-sm bg-[#0F3D2E] flex items-center justify-center text-white">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#1A1917]">
                    {lang === 'bn' ? 'আইফোন / আইপ্যাডে ইনস্টল করুন' : 'Install on iPhone / iPad'}
                  </h3>
                  <span className="text-[11px] text-[#78716C]">Safari Browser</span>
                </div>
              </div>
              <button
                onClick={() => setShowIOSModal(false)}
                className="text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs sm:text-sm text-[#57534E]">
              <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#FAF8F4] border border-[#E4E0D8]">
                <span className="font-mono-num font-bold text-[#0F3D2E] shrink-0">01</span>
                <div>
                  {lang === 'bn' ? (
                    <>সাফারি ব্রাউজারের নিচের বারে <strong>Share</strong> (<Share className="w-3.5 h-3.5 inline text-[#0F3D2E]" />) আইকনে ট্যাপ করুন।</>
                  ) : (
                    <>Tap the <strong>Share</strong> button (<Share className="w-3.5 h-3.5 inline text-[#0F3D2E]" />) at the bottom toolbar.</>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#FAF8F4] border border-[#E4E0D8]">
                <span className="font-mono-num font-bold text-[#0F3D2E] shrink-0">02</span>
                <div>
                  {lang === 'bn' ? (
                    <>তালিকা থেকে একটু নিচে স্ক্রল করে <strong>Add to Home Screen</strong> (<PlusSquare className="w-3.5 h-3.5 inline text-[#0F3D2E]" />) নির্বাচন করুন।</>
                  ) : (
                    <>Scroll down and select <strong>Add to Home Screen</strong> (<PlusSquare className="w-3.5 h-3.5 inline text-[#0F3D2E]" />).</>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#FAF8F4] border border-[#E4E0D8]">
                <span className="font-mono-num font-bold text-[#0F3D2E] shrink-0">03</span>
                <div>
                  {lang === 'bn' ? (
                    <>ডানদিকের কোণে <strong>Add</strong> বাটনে ট্যাপ করলেই হোম স্ক্রিনে অ্যাপ যুক্ত হয়ে যাবে।</>
                  ) : (
                    <>Tap <strong>Add</strong> in the top-right corner to complete installation.</>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs rounded-sm transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'বুঝতে পেরেছি' : 'Got it'}
            </button>
          </div>
        </div>
      )}

      {showAndroidManualModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain flex items-start justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm my-auto max-h-[90dvh] overflow-y-auto rounded-md bg-white p-5 shadow-2xl border border-[#E4E0D8] text-[#1A1917]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E0D8]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-sm bg-[#0F3D2E] flex items-center justify-center text-white">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#1A1917]">
                    {lang === 'bn' ? 'মোবাইলে ইনস্টল করার নিয়ম' : 'How to Install App'}
                  </h3>
                  <span className="text-[11px] text-[#78716C]">Android / Chrome</span>
                </div>
              </div>
              <button
                onClick={() => setShowAndroidManualModal(false)}
                className="text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs sm:text-sm text-[#57534E]">
              <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#FAF8F4] border border-[#E4E0D8]">
                <Info className="w-4 h-4 text-[#0F3D2E] shrink-0 mt-0.5" />
                <div>
                  {lang === 'bn' ? (
                    <>ব্রাউজারের উপরের ডান কোণে <strong>তিন ডট (⋮) মেনু</strong>-তে ট্যাপ করুন।</>
                  ) : (
                    <>Tap the browser's <strong>three-dots menu (⋮)</strong> in the top right.</>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-sm bg-[#FAF8F4] border border-[#E4E0D8]">
                <CheckCircle className="w-4 h-4 text-[#0F3D2E] shrink-0 mt-0.5" />
                <div>
                  {lang === 'bn' ? (
                    <>মেনু থেকে <strong>"Install app"</strong> বা <strong>"Add to Home screen"</strong> চাপুন।</>
                  ) : (
                    <>Select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.</>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowAndroidManualModal(false)}
              className="w-full py-2.5 bg-[#0F3D2E] hover:bg-[#0A2B20] text-white font-semibold text-xs rounded-sm transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'ঠিক আছে' : 'OK'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
