'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AuthModalType,
  DashboardTab,
  Language,
  Recipient,
  ToastMessage,
  Transaction,
  TransferState,
  UserProfile,
  ViewMode,
} from '../types';
import {
  INITIAL_RECIPIENTS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER_PROFILE,
} from '../data/currencies';
import {
  fetchLiveExchangeRates,
  calculateFxBreakdown,
} from '../services/exchangeRate';

interface AppContextType {
  // View & Nav State
  viewMode: ViewMode;
  setViewMode: (view: ViewMode) => void;
  dashboardTab: DashboardTab;
  setDashboardTab: (tab: DashboardTab) => void;

  // Auth State
  authModal: AuthModalType;
  setAuthModal: (modal: AuthModalType) => void;
  isLoggedIn: boolean;
  authHydrated: boolean;
  user: UserProfile;
  login: (email?: string, password?: string) => void;
  signup: (details: Partial<UserProfile>) => void;
  logout: () => void;
  updateUserProfile: (updated: Partial<UserProfile>) => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // Recipients
  recipients: Recipient[];
  addRecipient: (
    recipient: Omit<Recipient, 'id' | 'createdAt'>
  ) => Recipient;
  updateRecipient: (
    id: string,
    updated: Partial<Recipient>
  ) => void;
  deleteRecipient: (id: string) => void;

  // Transactions
  transactions: Transaction[];
  addTransaction: (
    tx: Omit<Transaction, 'id' | 'trackingNumber' | 'date'>
  ) => Transaction;
  deleteTransaction: (id: string) => void;

  // Live Exchange Rates
  liveRates: Record<string, number>;
  ratesLoading: boolean;
  refreshRates: (baseCurrency?: string) => Promise<void>;

  // Multi-step Transfer Form
  transferState: TransferState;
  updateTransferState: (updates: Partial<TransferState>) => void;
  resetTransferState: () => void;
  handleSendNowFromHero: (
    initialValues?: Partial<TransferState>
  ) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (msg: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Modals
  isAddRecipientModalOpen: boolean;
  setIsAddRecipientModalOpen: (open: boolean) => void;
  selectedTxForDetail: Transaction | null;
  setSelectedTxForDetail: (tx: Transaction | null) => void;
}

const INITIAL_TRANSFER_STATE: TransferState = {
  sendCurrency: 'SEK',
  receiveCurrency: 'BDT',
  sendAmount: 1000,
  receiveAmount: 11300,
  deliveryMethod: 'bKash / Nagad',
  exchangeRate: 11.3,
  marketFxRate: 11.39,
  fee: 15,
  totalSending: 1015,
  netReceiving: 11300,
  selectedRecipientId: null,
  purpose: 'Family Support',
  isSoleOwner: true,
  isFirstSwissTx: false,
  termsAgreed: true,
  cardName: 'Alexander Wright',
  cardNumber: '4242 4242 4242 4242',
  expiryDate: '12/28',
  cvc: '888',
  otpCode: ['', '', '', '', '', ''],
  currentStep: 1,
};

const AppContext = createContext<AppContextType | undefined>(
  undefined
);

export const AppProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  // --------------------------------------------------
  // Navigation State
  // --------------------------------------------------

  const [viewMode, setViewModeState] =
    useState<ViewMode>('landing');

  const [dashboardTab, setDashboardTabState] =
    useState<DashboardTab>('overview');

  // --------------------------------------------------
  // Auth State
  // --------------------------------------------------

  const [authModal, setAuthModal] =
    useState<AuthModalType>(null);

  const [isLoggedIn, setIsLoggedIn] =
    useState<boolean>(false);

  /**
   * Important:
   * false = localStorage/auth state has not been loaded yet
   * true  = hydration is complete
   */
  const [authHydrated, setAuthHydrated] =
    useState<boolean>(false);

  const [user, setUser] =
    useState<UserProfile>(INITIAL_USER_PROFILE);

  // --------------------------------------------------
  // Language
  // --------------------------------------------------

  const [language, setLanguageState] =
    useState<Language>('EN');

  // --------------------------------------------------
  // Recipients
  // --------------------------------------------------

  const [recipients, setRecipients] =
    useState<Recipient[]>(INITIAL_RECIPIENTS);

  // --------------------------------------------------
  // Transactions
  // --------------------------------------------------

  const [transactions, setTransactions] =
    useState<Transaction[]>(INITIAL_TRANSACTIONS);

  // --------------------------------------------------
  // Transfer
  // --------------------------------------------------

  const [transferState, setTransferState] =
    useState<TransferState>(INITIAL_TRANSFER_STATE);

  // --------------------------------------------------
  // Live Exchange Rates
  // --------------------------------------------------

  const [liveRates, setLiveRates] =
    useState<Record<string, number>>({});

  const [ratesLoading, setRatesLoading] =
    useState<boolean>(false);

  // --------------------------------------------------
  // Toasts / Modals
  // --------------------------------------------------

  const [toasts, setToasts] =
    useState<ToastMessage[]>([]);

  const [isAddRecipientModalOpen, setIsAddRecipientModalOpen] =
    useState<boolean>(false);

  const [selectedTxForDetail, setSelectedTxForDetail] =
    useState<Transaction | null>(null);

  // --------------------------------------------------
  // Hydrate browser state
  // --------------------------------------------------

  useEffect(() => {
    try {
      const savedLogin =
        localStorage.getItem('hidmona_logged_in');

      const savedUser =
        localStorage.getItem('hidmona_user');

      const savedRecipients =
        localStorage.getItem('hidmona_recipients');

      const savedTransactions =
        localStorage.getItem('hidmona_transactions');

      // Auth
      setIsLoggedIn(savedLogin === 'true');

      // User
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (error) {
          console.error(
            'Failed to parse saved user:',
            error
          );
        }
      }

      // Recipients
      if (savedRecipients) {
        try {
          setRecipients(JSON.parse(savedRecipients));
        } catch (error) {
          console.error(
            'Failed to parse saved recipients:',
            error
          );
        }
      }

      // Transactions
      if (savedTransactions) {
        try {
          setTransactions(JSON.parse(savedTransactions));
        } catch (error) {
          console.error(
            'Failed to parse saved transactions:',
            error
          );
        }
      }
    } catch (error) {
      console.error(
        'Failed to hydrate Hidmona local state:',
        error
      );
    } finally {
      /**
       * Very important:
       * localStorage loading is complete.
       * Guards can safely check isLoggedIn now.
       */
      setAuthHydrated(true);
    }
  }, []);

  // --------------------------------------------------
  // Sync Auth to LocalStorage
  // --------------------------------------------------

  useEffect(() => {
    /**
     * Do NOT write default false before hydration finishes.
     * Otherwise refresh could temporarily overwrite
     * the existing logged-in state.
     */
    if (!authHydrated) return;

    localStorage.setItem(
      'hidmona_logged_in',
      String(isLoggedIn)
    );
  }, [isLoggedIn, authHydrated]);

  // --------------------------------------------------
  // Sync User
  // --------------------------------------------------

  useEffect(() => {
    if (!authHydrated) return;

    localStorage.setItem(
      'hidmona_user',
      JSON.stringify(user)
    );
  }, [user, authHydrated]);

  // --------------------------------------------------
  // Sync Recipients
  // --------------------------------------------------

  useEffect(() => {
    if (!authHydrated) return;

    localStorage.setItem(
      'hidmona_recipients',
      JSON.stringify(recipients)
    );
  }, [recipients, authHydrated]);

  // --------------------------------------------------
  // Sync Transactions
  // --------------------------------------------------

  useEffect(() => {
    if (!authHydrated) return;

    localStorage.setItem(
      'hidmona_transactions',
      JSON.stringify(transactions)
    );
  }, [transactions, authHydrated]);

  // --------------------------------------------------
  // Exchange Rates
  // --------------------------------------------------

  const refreshRates = async (
    baseCurrency: string = transferState.sendCurrency
  ) => {
    setRatesLoading(true);

    try {
      const rates =
        await fetchLiveExchangeRates(baseCurrency);

      setLiveRates(rates);

      const breakdown = calculateFxBreakdown(
        transferState.sendAmount,
        transferState.sendCurrency,
        transferState.receiveCurrency,
        rates
      );

      setTransferState((prev) => ({
        ...prev,
        exchangeRate: breakdown.exchangeRate,
        marketFxRate: breakdown.marketFxRate,
        fee: breakdown.fee,
        receiveAmount: breakdown.receiveAmount,
        totalSending: breakdown.totalSending,
        netReceiving: breakdown.netReceiving,
      }));
    } catch (error) {
      console.error(
        'Failed to refresh exchange rates:',
        error
      );
    } finally {
      setRatesLoading(false);
    }
  };

  useEffect(() => {
    refreshRates(transferState.sendCurrency);
  }, [transferState.sendCurrency]);

  // --------------------------------------------------
  // Navigation Helpers
  // --------------------------------------------------

  const setViewMode = (view: ViewMode) => {
    setViewModeState(view);

    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  const setDashboardTab = (tab: DashboardTab) => {
    setDashboardTabState(tab);

    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // --------------------------------------------------
  // Language
  // --------------------------------------------------

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);

    addToast({
      title: 'Language changed',
      description: `Switched language to ${lang}`,
      type: 'info',
    });
  };

  // --------------------------------------------------
  // Toasts
  // --------------------------------------------------

  const addToast = (
    msg: Omit<ToastMessage, 'id'>
  ) => {
    const id =
      'toast_' +
      Date.now() +
      '_' +
      Math.random()
        .toString(36)
        .substring(2, 6);

    setToasts((prev) => [
      ...prev,
      {
        ...msg,
        id,
      },
    ]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) =>
      prev.filter((toast) => toast.id !== id)
    );
  };

  // --------------------------------------------------
  // Auth
  // --------------------------------------------------

  const login = (
    email?: string,
    password?: string
  ) => {
    setIsLoggedIn(true);
    setAuthModal(null);

    if (email) {
      setUser((prev) => ({
        ...prev,
        email,
      }));
    }

    addToast({
      title: 'Welcome back!',
      description:
        'You have successfully signed in to Hidmona.',
      type: 'success',
    });
  };

  const signup = (
    details: Partial<UserProfile>
  ) => {
    setIsLoggedIn(true);
    setAuthModal(null);

    setUser((prev) => ({
      ...prev,
      ...details,
      kycStatus: 'Verified',
    }));

    addToast({
      title: 'Account Created',
      description:
        'Your Hidmona account is ready. SSL 256-Bit Protection Active.',
      type: 'success',
    });
  };

  const logout = () => {
    setIsLoggedIn(false);

    /**
     * Keep your existing navigation-state behavior
     * because other existing components may depend on it.
     */
    setViewMode('landing');

    addToast({
      title: 'Signed Out',
      description:
        'You have been logged out securely.',
      type: 'info',
    });
  };

  const updateUserProfile = (
    updated: Partial<UserProfile>
  ) => {
    setUser((prev) => ({
      ...prev,
      ...updated,
    }));

    addToast({
      title: 'Profile Updated',
      description:
        'Your user information was saved successfully.',
      type: 'success',
    });
  };

  // --------------------------------------------------
  // Recipients
  // --------------------------------------------------

  const addRecipient = (
    data: Omit<Recipient, 'id' | 'createdAt'>
  ): Recipient => {
    const newRec: Recipient = {
      ...data,
      id: 'rec_' + Date.now(),
      createdAt: new Date()
        .toISOString()
        .split('T')[0],
    };

    setRecipients((prev) => [
      newRec,
      ...prev,
    ]);

    addToast({
      title: 'Recipient Saved',
      description:
        `${newRec.fullName} added to your saved recipients list.`,
      type: 'success',
    });

    return newRec;
  };

  const updateRecipient = (
    id: string,
    updated: Partial<Recipient>
  ) => {
    setRecipients((prev) =>
      prev.map((recipient) =>
        recipient.id === id
          ? {
              ...recipient,
              ...updated,
            }
          : recipient
      )
    );

    addToast({
      title: 'Recipient Updated',
      description:
        'Changes saved successfully.',
      type: 'success',
    });
  };

  const deleteRecipient = (id: string) => {
    const recipient =
      recipients.find(
        (item) => item.id === id
      );

    setRecipients((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );

    addToast({
      title: 'Recipient Deleted',
      description: recipient
        ? `${recipient.fullName} removed.`
        : 'Recipient removed.',
      type: 'info',
    });
  };

  // --------------------------------------------------
  // Transactions
  // --------------------------------------------------

  const addTransaction = (
    data: Omit<
      Transaction,
      'id' | 'trackingNumber' | 'date'
    >
  ): Transaction => {
    const randomNum = Math.floor(
      10000000 +
        Math.random() * 90000000
    );

    const newTx: Transaction = {
      ...data,
      id: 'tx_' + Date.now(),
      trackingNumber: `HID-${randomNum}`,
      date: new Date().toLocaleString(
        'sv-SE',
        {
          dateStyle: 'short',
          timeStyle: 'short',
        }
      ),
    };

    setTransactions((prev) => [
      newTx,
      ...prev,
    ]);

    return newTx;
  };

  const deleteTransaction = (
    id: string
  ) => {
    setTransactions((prev) =>
      prev.filter(
        (transaction) =>
          transaction.id !== id
      )
    );

    addToast({
      title: 'Transaction Cancelled',
      description:
        'The transaction was cancelled and removed.',
      type: 'info',
    });
  };

  // --------------------------------------------------
  // Transfer State
  // --------------------------------------------------

  const updateTransferState = (
    updates: Partial<TransferState>
  ) => {
    setTransferState((prev) => {
      const newState = {
        ...prev,
        ...updates,
      };

      if (
        updates.sendAmount !== undefined ||
        updates.sendCurrency !== undefined ||
        updates.receiveCurrency !== undefined
      ) {
        const breakdown =
          calculateFxBreakdown(
            newState.sendAmount,
            newState.sendCurrency,
            newState.receiveCurrency,
            liveRates
          );

        newState.exchangeRate =
          breakdown.exchangeRate;

        newState.marketFxRate =
          breakdown.marketFxRate;

        newState.fee =
          breakdown.fee;

        newState.receiveAmount =
          breakdown.receiveAmount;

        newState.totalSending =
          breakdown.totalSending;

        newState.netReceiving =
          breakdown.netReceiving;
      }

      return newState;
    });
  };

  const resetTransferState = () => {
    setTransferState(
      INITIAL_TRANSFER_STATE
    );
  };

  const handleSendNowFromHero = (
    initialValues?: Partial<TransferState>
  ) => {
    if (initialValues) {
      updateTransferState({
        ...initialValues,
        currentStep: 1,
      });
    } else {
      updateTransferState({
        currentStep: 1,
      });
    }

    /**
     * Context should NOT perform router navigation.
     * Next.js router handles navigation in components.
     */
    if (!isLoggedIn) {
      setAuthModal('login');

      addToast({
        title: 'Sign In Required',
        description:
          'Please sign in or create an account to proceed with your transfer.',
        type: 'info',
      });
    }
  };

  // --------------------------------------------------
  // Provider
  // --------------------------------------------------

  return (
    <AppContext.Provider
      value={{
        // Navigation
        viewMode,
        setViewMode,
        dashboardTab,
        setDashboardTab,

        // Auth
        authModal,
        setAuthModal,
        isLoggedIn,
        authHydrated,
        user,
        login,
        signup,
        logout,
        updateUserProfile,

        // Language
        language,
        setLanguage,

        // Recipients
        recipients,
        addRecipient,
        updateRecipient,
        deleteRecipient,

        // Transactions
        transactions,
        addTransaction,
        deleteTransaction,

        // Rates
        liveRates,
        ratesLoading,
        refreshRates,

        // Transfer
        transferState,
        updateTransferState,
        resetTransferState,
        handleSendNowFromHero,

        // Toast
        toasts,
        addToast,
        removeToast,

        // Modals
        isAddRecipientModalOpen,
        setIsAddRecipientModalOpen,
        selectedTxForDetail,
        setSelectedTxForDetail,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context =
    useContext(AppContext);

  if (!context) {
    throw new Error(
      'useApp must be used within an AppProvider'
    );
  }

  return context;
};