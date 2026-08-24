export type Language = 'EN' | 'FR' | 'ES' | 'AR' | 'DE';

export type DeliveryMethod = 'bKash / Nagad' | 'Bank Transfer' | 'Cash Pickup' | 'Mobile Wallet';



export interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  country: string;
  type: 'send' | 'receive' | 'both';
  deliveryMethods: DeliveryMethod[];
  defaultRateToUSD: number;
}

export interface Recipient {
  id: string;
  fullName: string;
  email?: string;
  phone: string;
  country: string;
  countryCode: string;
  deliveryMethod: DeliveryMethod;
  accountNumber?: string;
  bankName?: string;
  mobileWalletNumber?: string;
  city?: string;
  createdAt: string;
}

export type TransactionStatus = 'Completed' | 'Pending' | 'Failed' | 'Processing' | 'Cancelled';

export interface Transaction {
  id: string;
  trackingNumber: string;
  senderName: string;
  recipientId: string;
  recipientName: string;
  recipientPhone: string;
  recipientCountry: string;
  sendAmount: number;
  sendCurrency: string;
  receiveAmount: number;
  receiveCurrency: string;
  deliveryMethod: DeliveryMethod;
  exchangeRate: number;
  fee: number;
  totalPaid: number;
  status: TransactionStatus;
  date: string;
  paymentMethod: string;
  purpose: string;
  accountNumber?: string;
  bankName?: string;
  mobileWalletNumber?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  country: string;
  address: string;
  kycStatus: 'Verified' | 'Pending' | 'Action Required';
  avatarUrl?: string;
  joinedDate: string;
}

export interface TransferState {
  sendCurrency: string;
  receiveCurrency: string;
  sendAmount: number;
  receiveAmount: number;
  deliveryMethod: DeliveryMethod;
  exchangeRate: number;
  marketFxRate: number;
  fee: number;
  totalSending: number;
  netReceiving: number;
  selectedRecipientId: string | null;
  purpose: string;
  isSoleOwner: boolean;
  isFirstSwissTx: boolean;
  termsAgreed: boolean;
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvc: string;
  otpCode: string[];
  currentStep: number;
}

export type ViewMode = 'landing' | 'dashboard';
export type DashboardTab = 'overview' | 'send' | 'recipients' | 'transactions' | 'profile';
export type AuthModalType = 'login' | 'signup' | null;

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info';
}
