/**
 * Central Data Models for Ashar Alo Humanitarian Foundation
 * আশার আলো মানবিক ফাউন্ডেশন
 */

export type Language = 'bn' | 'en';

export type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'bank';

export type PaymentStatus = 'pending' | 'approved' | 'rejected';

export interface LocalizedString {
  bn: string;
  en: string;
}

export type AdminRole = 'SUPER_ADMIN' | 'ACCOUNTS_OFFICER' | 'AUDITOR';

export interface Donation {
  id: string;
  donorName: string;
  isAnonymous: boolean;
  donorPhone: string;
  donorEmail?: string;
  campaignId: string;
  campaignTitle: LocalizedString;
  amount: number;
  paymentMethod: PaymentMethod;
  targetAccount: string;
  senderNumber: string;
  transactionId: string;
  receiptSlipUrl?: string;
  status: PaymentStatus;
  createdAt: string;
  verifiedAt?: string;
  verifiedBy?: string;
  verificationNote?: string;
  receiptNumber?: string;
  bankStatementRef?: string;
  verificationHash?: string;
  donorMessage?: string;
}

export interface ReconciliationReport {
  auditStatus: 'VERIFIED_BALANCED' | 'RECONCILIATION_MISMATCH';
  generatedAt: string;
  totalVerifiedDonations: number;
  approvedTransactionsCount: number;
  pendingAuditCount: number;
  totalExpenses: number;
  expenseVouchersCount: number;
  availableReserve: number;
  channelBreakdown: {
    bkash: number;
    nagad: number;
    rocket: number;
    bank: number;
  };
  auditedBy: string;
}

export type CampaignCategory = 
  | 'emergency' 
  | 'education' 
  | 'medical' 
  | 'rehab' 
  | 'winter' 
  | 'food';

export interface Campaign {
  id: string;
  title: LocalizedString;
  category: CampaignCategory;
  description: LocalizedString;
  goalAmount: number;
  raisedAmount: number;
  donorCount: number;
  imageUrl: string;
  startDate: string;
  status: 'active' | 'completed' | 'urgent';
  urgencyLevel: 'high' | 'normal';
  beneficiariesImpacted: number;
}

export type ExpenseCategory = 
  | 'relief_goods' 
  | 'medical_supplies' 
  | 'education_materials' 
  | 'logistics_transport' 
  | 'emergency_aid' 
  | 'operations';

export interface Expense {
  id: string;
  voucherNumber: string;
  category: ExpenseCategory;
  title: LocalizedString;
  amount: number;
  campaignId?: string;
  paidTo: string;
  date: string;
  approvedBy: string;
  memoUrl?: string;
  notes: string;
}

export type AidRequestType = 'medical' | 'food' | 'education' | 'shelter' | 'rehab';
export type AidRequestStatus = 'under_review' | 'verified_approved' | 'disbursed' | 'rejected';

export interface AidRequest {
  id: string;
  applicantName: string;
  phone: string;
  district: string;
  nidOrBirthCert: string;
  aidType: AidRequestType;
  description: string;
  requestedAmount: number;
  familyMembers: number;
  monthlyIncome: number;
  status: AidRequestStatus;
  submittedAt: string;
  fieldVerificationNote?: string;
}

export interface Volunteer {
  id: string;
  name: string;
  phone: string;
  email: string;
  bloodGroup: string;
  district: string;
  profession: string;
  skills: string[];
  status: 'active' | 'pending';
  joinedAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details: string;
}

export interface AccountInfo {
  name: string;
  type: string;
  number: string;
  branch?: string;
  routingNumber?: string;
  instructions: LocalizedString;
  ussdCode?: string;
  iconType: PaymentMethod;
}

export interface CentralDatabaseState {
  version: string;
  lastUpdated: string;
  donations: Donation[];
  campaigns: Campaign[];
  expenses: Expense[];
  aidRequests: AidRequest[];
  volunteers: Volunteer[];
  auditLogs: AuditLog[];
}
