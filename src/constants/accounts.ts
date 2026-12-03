import { AccountInfo, LocalizedString } from '../types';

export const FOUNDATION_ACCOUNTS: AccountInfo[] = [
  {
    name: 'bKash Merchant Account',
    type: 'bKash Merchant (Official)',
    number: '01711-000222',
    ussdCode: '*247#',
    iconType: 'bkash',
    instructions: {
      bn: 'আপনার বিকাশ অ্যাপের "Payment" অপশনে যান অথবা *247# ডায়াল করে ৩ চাপুন। আশার আলো মার্চেন্ট নম্বর 01711000222 দিন। অনুদানের পরিমাণ লিখে রেফারেন্সে আপনার নাম বা সংশ্লিষ্ট ক্যাম্পেইনের নাম লিখুন। পিন নম্বর দিয়ে লেনদেন সম্পন্ন করে প্রাপ্ত ট্রানজেকশন আইডি (TrxID) নিচে সাবমিট করুন।',
      en: 'Open bKash App, select "Payment" or dial *247# and choose 3. Enter Official Merchant Number 01711000222, enter amount, reference, and your PIN. Copy the Transaction ID (TrxID) and submit below.'
    }
  },
  {
    name: 'Nagad Merchant Account',
    type: 'Nagad Merchant (Official)',
    number: '01811-000333',
    ussdCode: '*167#',
    iconType: 'nagad',
    instructions: {
      bn: 'আপনার নগদ অ্যাপ থেকে "মার্চেন্ট পে" নির্বাচন করুন অথবা *167# ডায়াল করে ৪ চাপুন। আশার আলো মার্চেন্ট নম্বর দিন 01811000333। টাকার পরিমাণ ও পিন দিয়ে লেনদেন সম্পন্ন করে এসএমএস-এ আসা TrxID নিচে লিখুন।',
      en: 'Open Nagad App, choose "Merchant Pay" or dial *167# and select 4. Enter Number 01811000333, amount, and PIN. Save the TrxID received in SMS and submit below.'
    }
  },
  {
    name: 'Rocket Corporate Account',
    type: 'DBBL Rocket (Official)',
    number: '01911-000444-9',
    ussdCode: '*322#',
    iconType: 'rocket',
    instructions: {
      bn: 'রকেট অ্যাপ থেকে "Merchant Pay" বা "Send Money" নির্বাচন করুন অথবা *322# ডায়াল করুন। রকেট নম্বর 019110004449 দিন এবং লেনদেন সম্পন্ন করে প্রাপ্ত ট্রানজেকশন আইডি সংরক্ষণ করুন।',
      en: 'Open Rocket App, select "Merchant Pay" or dial *322#. Enter Rocket number 019110004449, complete transfer, and note down the TrxID.'
    }
  },
  {
    name: 'Islami Bank Bangladesh PLC',
    type: 'Corporate Current Account (A/C)',
    number: '2050 1450 2012 3456',
    branch: 'গুলশান কর্পোরেট শাখা, ঢাকা (Gulshan Corporate Branch)',
    routingNumber: '125271890',
    iconType: 'bank',
    instructions: {
      bn: 'হিসাবের নাম: Ashar Alo Humanitarian Foundation। যেকোনো ব্যাংক থেকে ইন্টারনেট ব্যাংকিং (BEFTN / NPSB / RTGS), CellFin অ্যাপ, বা ব্যাংক কাউন্টারে সরাসরি জমা দেওয়া যাবে। প্রবাসী শুভাকাঙ্ক্ষীরা সরাসরি এই হিসাবে রেমিট্যান্স পাঠাতে পারবেন।',
      en: 'Account Name: Ashar Alo Humanitarian Foundation. Transfer via any Bank App, BEFTN, NPSB, RTGS, or direct counter deposit. Foreign remittances are accepted directly into this account.'
    }
  }
];

export interface LeadershipMember {
  name: LocalizedString;
  role: LocalizedString;
  designation: LocalizedString;
  phone?: string;
  phones?: string[];
  whatsapp?: string;
  email?: string;
}

export const EXECUTIVE_LEADERSHIP: LeadershipMember[] = [
  {
    name: { bn: 'জাহাঙ্গীর হোছাইন', en: 'Jahangir Hossain' },
    role: { bn: 'প্রতিষ্ঠাতা সভাপতি ও চেয়ারম্যান', en: 'Founder President & Chairman' },
    designation: { bn: 'প্রতিষ্ঠাতা চেয়ারম্যান ও প্রধান সমন্বয়ক, আশার আলো মানবিক ফাউন্ডেশন', en: 'Founder Chairman & Chief Coordinator, Ashar Alo Humanitarian Foundation' },
    phone: '01870-717294, 01815-959409',
    phones: ['01870717294', '01815959409'],
    whatsapp: '8801870717294',
    email: 'president@asharalofoundation.org'
  },
  {
    name: { bn: 'মো: নজরুল ইসলাম', en: 'Md. Nazrul Islam' },
    role: { bn: 'সাধারণ সম্পাদক', en: 'General Secretary' },
    designation: { bn: 'সমাজকল্যাণ গবেষক ও প্রধান ফিল্ড সমন্বয়ক', en: 'Social Worker & Chief Field Coordinator' },
    phone: '+880 1819-345678',
    phones: ['01819345678'],
    email: 'secretary@asharalofoundation.org'
  },
  {
    name: { bn: 'ফারহানা শারমিন', en: 'Farhana Sharmin' },
    role: { bn: 'কোষাধ্যক্ষ ও অর্থ সচিব', en: 'Treasurer & Finance Secretary' },
    designation: { bn: 'ফাইন্যান্সিয়াল অ্যানালিস্ট ও চার্টার্ড অডিটর', en: 'Financial Analyst & Chartered Auditor' },
    email: 'finance@asharalofoundation.org'
  },
  {
    name: { bn: 'ডা: নাজমুন নাহার', en: 'Dr. Nazmun Nahar' },
    role: { bn: 'প্রধান স্বাস্থ্য উপদেষ্টা', en: 'Chief Health Advisor' },
    designation: { bn: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), সহকারী অধ্যাপক', en: 'MBBS, BCS (Health), Assistant Professor' },
    email: 'health@asharalofoundation.org'
  }
];

export const FOUNDATION_INFO = {
  regNo: 'DSW/7892/2024',
  rjscNo: 'IV-108/2024',
  tinNo: '418290192341',
  auditFirm: 'এ. কাসেম অ্যান্ড কোং চার্টার্ড অ্যাকাউন্ট্যান্টস (নিরীক্ষক)',
  taxExemption: 'আয়কর অধ্যাদেশ অনুসারে অনুদান শতভাগ আয়কর রেয়াতযোগ্য',
  tagline: {
    bn: 'মানবতার তরে, আশার হাত ধরে',
    en: 'In the Service of Humanity, Holding the Hand of Hope'
  },
  emergencyHotline: '+880 1870-717294',
  secondaryHotline: '+880 1815-959409',
  whatsappNumber: '8801870717294',
  officePhone: '+880 2 9884567',
  email: 'contact@asharalofoundation.org',
  address: {
    bn: 'খুরুশকুল ইউনিয়ন, কক্সবাজার সদর, কক্সবাজার জেলা, বাংলাদেশ',
    en: "Khurushkul Union, Cox's Bazar Sadar, Cox's Bazar District, Bangladesh"
  }
};
