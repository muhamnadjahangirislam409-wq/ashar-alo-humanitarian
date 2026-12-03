import { AccountInfo, LocalizedString } from '../types';

export const FOUNDATION_ACCOUNTS: AccountInfo[] = [
  {
    name: 'bKash Account (বিকাশ)',
    type: 'bKash (নম্বর যুক্ত করা হয়নি)',
    number: 'ABC-XXXX-XXXX',
    ussdCode: '*247#',
    iconType: 'bkash',
    instructions: {
      bn: 'অফিসিয়াল বিকাশ নম্বর এখনো যুক্ত করা হয়নি (নমুনা অক্ষর: ABC-XXXX-XXXX)। সঠিক নম্বর আপডেট না হওয়া পর্যন্ত অনুগ্রহ করে কোনো নম্বরে টাকা পাঠাবেন না; প্রয়োজনে চেয়ারম্যান হটলাইনে যোগাযোগ করুন।',
      en: 'Official bKash number has not been added yet (Placeholder: ABC-XXXX-XXXX). Please do not send money until the verified number is published.'
    }
  },
  {
    name: 'Nagad Account (নগদ)',
    type: 'Nagad (নম্বর যুক্ত করা হয়নি)',
    number: 'ABC-XXXX-XXXX',
    ussdCode: '*167#',
    iconType: 'nagad',
    instructions: {
      bn: 'অফিসিয়াল নগদ নম্বর এখনো যুক্ত করা হয়নি (নমুনা অক্ষর: ABC-XXXX-XXXX)। সঠিক নম্বর আপডেট না হওয়া পর্যন্ত অনুগ্রহ করে কোনো নম্বরে টাকা পাঠাবেন না।',
      en: 'Official Nagad number has not been added yet (Placeholder: ABC-XXXX-XXXX). Please do not transfer funds until the verified number is published.'
    }
  },
  {
    name: 'Rocket Account (রকেট)',
    type: 'DBBL Rocket (নম্বর যুক্ত করা হয়নি)',
    number: 'ABC-XXXX-XXXX-X',
    ussdCode: '*322#',
    iconType: 'rocket',
    instructions: {
      bn: 'অফিসিয়াল রকেট নম্বর এখনো যুক্ত করা হয়নি (নমুনা অক্ষর: ABC-XXXX-XXXX-X)। সঠিক নম্বর আপডেট না হওয়া পর্যন্ত কোনো নম্বরে টাকা পাঠাবেন না।',
      en: 'Official Rocket number has not been added yet (Placeholder: ABC-XXXX-XXXX-X). Please wait for the verified number before sending funds.'
    }
  },
  {
    name: 'Bank Account (ব্যাংক হিসাব)',
    type: 'Bank Account (নম্বর যুক্ত করা হয়নি)',
    number: 'ABCD-EFGH-IJKL-MNOP',
    branch: 'শাখা যুক্ত করা হয়নি (ABC শাখা)',
    routingNumber: 'ABC-XXXXXX',
    iconType: 'bank',
    instructions: {
      bn: 'ব্যাংক হিসাব নম্বর এখনো যুক্ত করা হয়নি (নমুনা অক্ষর: ABCD-EFGH-IJKL-MNOP)। সঠিক হিসাব ও শাখার তথ্য আপডেট না হওয়া পর্যন্ত টাকা পাঠাবেন না।',
      en: 'Bank account details have not been added yet (Placeholder: ABCD-EFGH-IJKL-MNOP). Please verify with foundation leadership before transferring funds.'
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
