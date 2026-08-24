module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/data/currencies.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INITIAL_RECIPIENTS",
    ()=>INITIAL_RECIPIENTS,
    "INITIAL_TRANSACTIONS",
    ()=>INITIAL_TRANSACTIONS,
    "INITIAL_USER_PROFILE",
    ()=>INITIAL_USER_PROFILE,
    "SUPPORTED_CURRENCIES",
    ()=>SUPPORTED_CURRENCIES
]);
const SUPPORTED_CURRENCIES = [
    // Sending & Receiving Currencies
    {
        code: 'SEK',
        name: 'Swedish Krona',
        symbol: 'kr',
        flag: '🇸🇪',
        country: 'Sweden',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Mobile Wallet'
        ],
        defaultRateToUSD: 0.096
    },
    {
        code: 'EUR',
        name: 'Euro',
        symbol: '€',
        flag: '🇪🇺',
        country: 'Eurozone',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Cash Pickup'
        ],
        defaultRateToUSD: 1.09
    },
    {
        code: 'GBP',
        name: 'British Pound',
        symbol: '£',
        flag: '🇬🇧',
        country: 'United Kingdom',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer'
        ],
        defaultRateToUSD: 1.28
    },
    {
        code: 'USD',
        name: 'US Dollar',
        symbol: '$',
        flag: '🇺🇸',
        country: 'United States',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Cash Pickup',
            'Mobile Wallet'
        ],
        defaultRateToUSD: 1.0
    },
    {
        code: 'CHF',
        name: 'Swiss Franc',
        symbol: 'CHF',
        flag: '🇨🇭',
        country: 'Switzerland',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer'
        ],
        defaultRateToUSD: 1.15
    },
    {
        code: 'NOK',
        name: 'Norwegian Krone',
        symbol: 'kr',
        flag: '🇳🇴',
        country: 'Norway',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer'
        ],
        defaultRateToUSD: 0.094
    },
    {
        code: 'BDT',
        name: 'Bangladeshi Taka',
        symbol: '৳',
        flag: '🇧🇩',
        country: 'Bangladesh',
        type: 'both',
        deliveryMethods: [
            'bKash / Nagad',
            'Bank Transfer',
            'Cash Pickup'
        ],
        defaultRateToUSD: 118.5
    },
    {
        code: 'ERN',
        name: 'Eritrean Nakfa',
        symbol: 'Nkf',
        flag: '🇪🇷',
        country: 'Eritrea',
        type: 'both',
        deliveryMethods: [
            'Cash Pickup',
            'Bank Transfer'
        ],
        defaultRateToUSD: 15.0
    },
    {
        code: 'ETB',
        name: 'Ethiopian Birr',
        symbol: 'Br',
        flag: '🇪🇹',
        country: 'Ethiopia',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Mobile Wallet',
            'Cash Pickup'
        ],
        defaultRateToUSD: 57.2
    },
    {
        code: 'KES',
        name: 'Kenyan Shilling',
        symbol: 'KSh',
        flag: '🇰🇪',
        country: 'Kenya',
        type: 'both',
        deliveryMethods: [
            'Mobile Wallet',
            'Bank Transfer',
            'Cash Pickup'
        ],
        defaultRateToUSD: 130.4
    },
    {
        code: 'SOS',
        name: 'Somali Shilling',
        symbol: 'Sh',
        flag: '🇸🇴',
        country: 'Somalia',
        type: 'both',
        deliveryMethods: [
            'Mobile Wallet',
            'Cash Pickup'
        ],
        defaultRateToUSD: 570.0
    },
    {
        code: 'UGX',
        name: 'Ugandan Shilling',
        symbol: 'USh',
        flag: '🇺🇬',
        country: 'Uganda',
        type: 'both',
        deliveryMethods: [
            'Mobile Wallet',
            'Bank Transfer',
            'Cash Pickup'
        ],
        defaultRateToUSD: 3720.0
    },
    {
        code: 'INR',
        name: 'Indian Rupee',
        symbol: '₹',
        flag: '🇮🇳',
        country: 'India',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Mobile Wallet'
        ],
        defaultRateToUSD: 83.4
    },
    {
        code: 'PKR',
        name: 'Pakistani Rupee',
        symbol: '₨',
        flag: '🇵🇰',
        country: 'Pakistan',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Cash Pickup',
            'Mobile Wallet'
        ],
        defaultRateToUSD: 278.2
    },
    {
        code: 'PHP',
        name: 'Philippine Peso',
        symbol: '₱',
        flag: '🇵🇭',
        country: 'Philippines',
        type: 'both',
        deliveryMethods: [
            'Bank Transfer',
            'Mobile Wallet',
            'Cash Pickup'
        ],
        defaultRateToUSD: 57.8
    }
];
const INITIAL_USER_PROFILE = {
    id: 'usr_883921',
    fullName: 'Alexander Wright',
    email: 'alexander.wright@example.com',
    phone: '+46 70 123 4567',
    dateOfBirth: '1992-05-18',
    country: 'Sweden',
    address: 'Kungsgatan 42, 111 35 Stockholm, Sweden',
    kycStatus: 'Verified',
    joinedDate: '2024-01-15'
};
const INITIAL_RECIPIENTS = [
    {
        id: 'rec_101',
        fullName: 'Tarikul Islam',
        email: 'tarikul.i@gmail.com',
        phone: '+880 1712 345678',
        country: 'Bangladesh',
        countryCode: 'BD',
        deliveryMethod: 'bKash / Nagad',
        mobileWalletNumber: '+880 1712 345678',
        city: 'Dhaka',
        createdAt: '2024-02-10'
    },
    {
        id: 'rec_102',
        fullName: 'Amaniel Gebremeskel',
        email: 'amaniel.g@yahoo.com',
        phone: '+291 7 123 456',
        country: 'Eritrea',
        countryCode: 'ER',
        deliveryMethod: 'Cash Pickup',
        city: 'Asmara',
        createdAt: '2024-03-01'
    },
    {
        id: 'rec_103',
        fullName: 'Amina Mohamed',
        email: 'amina.m@outlook.com',
        phone: '+254 712 987654',
        country: 'Kenya',
        countryCode: 'KE',
        deliveryMethod: 'Mobile Wallet',
        mobileWalletNumber: '+254 712 987654',
        city: 'Nairobi',
        createdAt: '2024-04-12'
    },
    {
        id: 'rec_104',
        fullName: 'Rahim Ullah',
        email: 'rahim.bank@isdb.bd',
        phone: '+880 1819 888999',
        country: 'Bangladesh',
        countryCode: 'BD',
        deliveryMethod: 'Bank Transfer',
        bankName: 'Dutch-Bangla Bank Ltd',
        accountNumber: '110.120.458921',
        city: 'Chittagong',
        createdAt: '2024-05-20'
    }
];
const INITIAL_TRANSACTIONS = [
    {
        id: 'tx_9011',
        trackingNumber: 'HID-88492019',
        senderName: 'Alexander Wright',
        recipientId: 'rec_101',
        recipientName: 'Tarikul Islam',
        recipientPhone: '+880 1712 345678',
        recipientCountry: 'Bangladesh',
        sendAmount: 2500,
        sendCurrency: 'SEK',
        receiveAmount: 28250,
        receiveCurrency: 'BDT',
        deliveryMethod: 'bKash / Nagad',
        exchangeRate: 11.3,
        fee: 15,
        totalPaid: 2515,
        status: 'Completed',
        date: '2024-08-01 14:32',
        paymentMethod: 'Debit Card (Visa ending 4242)',
        purpose: 'Family Support',
        mobileWalletNumber: '+880 1712 345678'
    },
    {
        id: 'tx_9012',
        trackingNumber: 'HID-88492020',
        senderName: 'Alexander Wright',
        recipientId: 'rec_102',
        recipientName: 'Amaniel Gebremeskel',
        recipientPhone: '+291 7 123 456',
        recipientCountry: 'Eritrea',
        sendAmount: 1000,
        sendCurrency: 'SEK',
        receiveAmount: 1420,
        receiveCurrency: 'ERN',
        deliveryMethod: 'Cash Pickup',
        exchangeRate: 1.42,
        fee: 20,
        totalPaid: 1020,
        status: 'Completed',
        date: '2024-07-25 09:15',
        paymentMethod: 'Instant Bank Transfer',
        purpose: 'Savings'
    },
    {
        id: 'tx_9013',
        trackingNumber: 'HID-88492021',
        senderName: 'Alexander Wright',
        recipientId: 'rec_103',
        recipientName: 'Amina Mohamed',
        recipientPhone: '+254 712 987654',
        recipientCountry: 'Kenya',
        sendAmount: 1500,
        sendCurrency: 'SEK',
        receiveAmount: 18600,
        receiveCurrency: 'KES',
        deliveryMethod: 'Mobile Wallet',
        exchangeRate: 12.4,
        fee: 10,
        totalPaid: 1510,
        status: 'Pending',
        date: '2024-08-11 18:45',
        paymentMethod: 'Mastercard ending 8812',
        purpose: 'Medical Assistance'
    }
];
}),
"[project]/src/services/exchangeRate.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateFxBreakdown",
    ()=>calculateFxBreakdown,
    "fetchLiveExchangeRates",
    ()=>fetchLiveExchangeRates
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/currencies.ts [app-ssr] (ecmascript)");
;
const cache = {};
const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes cache
async function fetchLiveExchangeRates(baseCurrency = 'USD') {
    const normalizedBase = baseCurrency.toUpperCase();
    const now = Date.now();
    if (cache[normalizedBase] && now - cache[normalizedBase].timestamp < CACHE_DURATION_MS) {
        return cache[normalizedBase].rates;
    }
    try {
        const response = await fetch(`/api/rates?base=${encodeURIComponent(normalizedBase)}`);
        if (!response.ok) throw new Error(`Rates API failed: ${response.status}`);
        const data = await response.json();
        if (!data?.rates) throw new Error('Invalid rates response');
        cache[normalizedBase] = {
            base: normalizedBase,
            rates: data.rates,
            timestamp: now
        };
        return data.rates;
    } catch (err) {
        console.warn(`[ExchangeRate] Local rates API failed for ${normalizedBase}.`, err);
        return calculateFallbackRates(normalizedBase);
    }
}
function calculateFallbackRates(base) {
    const baseCurrencyObj = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUPPORTED_CURRENCIES"].find((c)=>c.code === base);
    const baseToUSD = baseCurrencyObj ? baseCurrencyObj.defaultRateToUSD : 1;
    const result = {};
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUPPORTED_CURRENCIES"].forEach((curr)=>{
        // curr.defaultRateToUSD is value of 1 curr in USD (e.g. 1 SEK = 0.096 USD)
        // To get 1 Base in Target: (Base in USD) / (Target in USD)
        const targetToUSD = curr.defaultRateToUSD;
        if (targetToUSD > 0) {
            result[curr.code] = baseToUSD / targetToUSD;
        } else {
            result[curr.code] = 1;
        }
    });
    return result;
}
function calculateFxBreakdown(sendAmount, sendCurr, receiveCurr, liveRates) {
    let rate = liveRates[receiveCurr];
    if (!rate || rate <= 0) {
        const fallback = calculateFallbackRates(sendCurr);
        rate = fallback[receiveCurr] || 1;
    }
    // Hidmona competitive FX rate with slight margin transparency
    const ourRate = Number((rate * 0.992).toFixed(4));
    const marketFxRate = Number(rate.toFixed(4));
    // Dynamic low transaction fee structure (e.g. 0 SEK/EUR under 500, or flat 15/20)
    let fee = 0;
    if (sendAmount <= 0) {
        fee = 0;
    } else if (sendCurr === 'SEK') {
        fee = sendAmount > 5000 ? 25 : 15;
    } else if (sendCurr === 'EUR' || sendCurr === 'USD' || sendCurr === 'CHF') {
        fee = sendAmount > 500 ? 2.5 : 1.5;
    } else {
        fee = Math.round(sendAmount * 0.005 * 100) / 100;
    }
    const receiveAmount = Math.round(sendAmount * ourRate * 100) / 100;
    const totalSending = sendAmount + fee;
    const netReceiving = receiveAmount;
    return {
        exchangeRate: ourRate,
        marketFxRate,
        fee,
        receiveAmount,
        totalSending,
        netReceiving
    };
}
}),
"[project]/src/context/AppContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProvider",
    ()=>AppProvider,
    "useApp",
    ()=>useApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/currencies.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$exchangeRate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/exchangeRate.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const INITIAL_TRANSFER_STATE = {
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
    otpCode: [
        '',
        '',
        '',
        '',
        '',
        ''
    ],
    currentStep: 1
};
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const AppProvider = ({ children })=>{
    // --------------------------------------------------
    // Navigation State
    // --------------------------------------------------
    const [viewMode, setViewModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('landing');
    const [dashboardTab, setDashboardTabState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('overview');
    // --------------------------------------------------
    // Auth State
    // --------------------------------------------------
    const [authModal, setAuthModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoggedIn, setIsLoggedIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    /**
   * Important:
   * false = localStorage/auth state has not been loaded yet
   * true  = hydration is complete
   */ const [authHydrated, setAuthHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_USER_PROFILE"]);
    // --------------------------------------------------
    // Language
    // --------------------------------------------------
    const [language, setLanguageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('EN');
    // --------------------------------------------------
    // Recipients
    // --------------------------------------------------
    const [recipients, setRecipients] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_RECIPIENTS"]);
    // --------------------------------------------------
    // Transactions
    // --------------------------------------------------
    const [transactions, setTransactions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_TRANSACTIONS"]);
    // --------------------------------------------------
    // Transfer
    // --------------------------------------------------
    const [transferState, setTransferState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_TRANSFER_STATE);
    // --------------------------------------------------
    // Live Exchange Rates
    // --------------------------------------------------
    const [liveRates, setLiveRates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [ratesLoading, setRatesLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // --------------------------------------------------
    // Toasts / Modals
    // --------------------------------------------------
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isAddRecipientModalOpen, setIsAddRecipientModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedTxForDetail, setSelectedTxForDetail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // --------------------------------------------------
    // Hydrate browser state
    // --------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const savedLogin = localStorage.getItem('hidmona_logged_in');
            const savedUser = localStorage.getItem('hidmona_user');
            const savedRecipients = localStorage.getItem('hidmona_recipients');
            const savedTransactions = localStorage.getItem('hidmona_transactions');
            // Auth
            setIsLoggedIn(savedLogin === 'true');
            // User
            if (savedUser) {
                try {
                    setUser(JSON.parse(savedUser));
                } catch (error) {
                    console.error('Failed to parse saved user:', error);
                }
            }
            // Recipients
            if (savedRecipients) {
                try {
                    setRecipients(JSON.parse(savedRecipients));
                } catch (error) {
                    console.error('Failed to parse saved recipients:', error);
                }
            }
            // Transactions
            if (savedTransactions) {
                try {
                    setTransactions(JSON.parse(savedTransactions));
                } catch (error) {
                    console.error('Failed to parse saved transactions:', error);
                }
            }
        } catch (error) {
            console.error('Failed to hydrate Hidmona local state:', error);
        } finally{
            /**
       * Very important:
       * localStorage loading is complete.
       * Guards can safely check isLoggedIn now.
       */ setAuthHydrated(true);
        }
    }, []);
    // --------------------------------------------------
    // Sync Auth to LocalStorage
    // --------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        /**
     * Do NOT write default false before hydration finishes.
     * Otherwise refresh could temporarily overwrite
     * the existing logged-in state.
     */ if (!authHydrated) return;
        localStorage.setItem('hidmona_logged_in', String(isLoggedIn));
    }, [
        isLoggedIn,
        authHydrated
    ]);
    // --------------------------------------------------
    // Sync User
    // --------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!authHydrated) return;
        localStorage.setItem('hidmona_user', JSON.stringify(user));
    }, [
        user,
        authHydrated
    ]);
    // --------------------------------------------------
    // Sync Recipients
    // --------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!authHydrated) return;
        localStorage.setItem('hidmona_recipients', JSON.stringify(recipients));
    }, [
        recipients,
        authHydrated
    ]);
    // --------------------------------------------------
    // Sync Transactions
    // --------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!authHydrated) return;
        localStorage.setItem('hidmona_transactions', JSON.stringify(transactions));
    }, [
        transactions,
        authHydrated
    ]);
    // --------------------------------------------------
    // Exchange Rates
    // --------------------------------------------------
    const refreshRates = async (baseCurrency = transferState.sendCurrency)=>{
        setRatesLoading(true);
        try {
            const rates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$exchangeRate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchLiveExchangeRates"])(baseCurrency);
            setLiveRates(rates);
            const breakdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$exchangeRate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateFxBreakdown"])(transferState.sendAmount, transferState.sendCurrency, transferState.receiveCurrency, rates);
            setTransferState((prev)=>({
                    ...prev,
                    exchangeRate: breakdown.exchangeRate,
                    marketFxRate: breakdown.marketFxRate,
                    fee: breakdown.fee,
                    receiveAmount: breakdown.receiveAmount,
                    totalSending: breakdown.totalSending,
                    netReceiving: breakdown.netReceiving
                }));
        } catch (error) {
            console.error('Failed to refresh exchange rates:', error);
        } finally{
            setRatesLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        refreshRates(transferState.sendCurrency);
    }, [
        transferState.sendCurrency
    ]);
    // --------------------------------------------------
    // Navigation Helpers
    // --------------------------------------------------
    const setViewMode = (view)=>{
        setViewModeState(view);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    };
    const setDashboardTab = (tab)=>{
        setDashboardTabState(tab);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    };
    // --------------------------------------------------
    // Language
    // --------------------------------------------------
    const setLanguage = (lang)=>{
        setLanguageState(lang);
        addToast({
            title: 'Language changed',
            description: `Switched language to ${lang}`,
            type: 'info'
        });
    };
    // --------------------------------------------------
    // Toasts
    // --------------------------------------------------
    const addToast = (msg)=>{
        const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
        setToasts((prev)=>[
                ...prev,
                {
                    ...msg,
                    id
                }
            ]);
        setTimeout(()=>{
            removeToast(id);
        }, 4500);
    };
    const removeToast = (id)=>{
        setToasts((prev)=>prev.filter((toast)=>toast.id !== id));
    };
    // --------------------------------------------------
    // Auth
    // --------------------------------------------------
    const login = (email, password)=>{
        setIsLoggedIn(true);
        setAuthModal(null);
        if (email) {
            setUser((prev)=>({
                    ...prev,
                    email
                }));
        }
        addToast({
            title: 'Welcome back!',
            description: 'You have successfully signed in to Hidmona.',
            type: 'success'
        });
    };
    const signup = (details)=>{
        setIsLoggedIn(true);
        setAuthModal(null);
        setUser((prev)=>({
                ...prev,
                ...details,
                kycStatus: 'Verified'
            }));
        addToast({
            title: 'Account Created',
            description: 'Your Hidmona account is ready. SSL 256-Bit Protection Active.',
            type: 'success'
        });
    };
    const logout = ()=>{
        setIsLoggedIn(false);
        /**
     * Keep your existing navigation-state behavior
     * because other existing components may depend on it.
     */ setViewMode('landing');
        addToast({
            title: 'Signed Out',
            description: 'You have been logged out securely.',
            type: 'info'
        });
    };
    const updateUserProfile = (updated)=>{
        setUser((prev)=>({
                ...prev,
                ...updated
            }));
        addToast({
            title: 'Profile Updated',
            description: 'Your user information was saved successfully.',
            type: 'success'
        });
    };
    // --------------------------------------------------
    // Recipients
    // --------------------------------------------------
    const addRecipient = (data)=>{
        const newRec = {
            ...data,
            id: 'rec_' + Date.now(),
            createdAt: new Date().toISOString().split('T')[0]
        };
        setRecipients((prev)=>[
                newRec,
                ...prev
            ]);
        addToast({
            title: 'Recipient Saved',
            description: `${newRec.fullName} added to your saved recipients list.`,
            type: 'success'
        });
        return newRec;
    };
    const updateRecipient = (id, updated)=>{
        setRecipients((prev)=>prev.map((recipient)=>recipient.id === id ? {
                    ...recipient,
                    ...updated
                } : recipient));
        addToast({
            title: 'Recipient Updated',
            description: 'Changes saved successfully.',
            type: 'success'
        });
    };
    const deleteRecipient = (id)=>{
        const recipient = recipients.find((item)=>item.id === id);
        setRecipients((prev)=>prev.filter((item)=>item.id !== id));
        addToast({
            title: 'Recipient Deleted',
            description: recipient ? `${recipient.fullName} removed.` : 'Recipient removed.',
            type: 'info'
        });
    };
    // --------------------------------------------------
    // Transactions
    // --------------------------------------------------
    const addTransaction = (data)=>{
        const randomNum = Math.floor(10000000 + Math.random() * 90000000);
        const newTx = {
            ...data,
            id: 'tx_' + Date.now(),
            trackingNumber: `HID-${randomNum}`,
            date: new Date().toLocaleString('sv-SE', {
                dateStyle: 'short',
                timeStyle: 'short'
            })
        };
        setTransactions((prev)=>[
                newTx,
                ...prev
            ]);
        return newTx;
    };
    const deleteTransaction = (id)=>{
        setTransactions((prev)=>prev.filter((transaction)=>transaction.id !== id));
        addToast({
            title: 'Transaction Cancelled',
            description: 'The transaction was cancelled and removed.',
            type: 'info'
        });
    };
    // --------------------------------------------------
    // Transfer State
    // --------------------------------------------------
    const updateTransferState = (updates)=>{
        setTransferState((prev)=>{
            const newState = {
                ...prev,
                ...updates
            };
            if (updates.sendAmount !== undefined || updates.sendCurrency !== undefined || updates.receiveCurrency !== undefined) {
                const breakdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$exchangeRate$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateFxBreakdown"])(newState.sendAmount, newState.sendCurrency, newState.receiveCurrency, liveRates);
                newState.exchangeRate = breakdown.exchangeRate;
                newState.marketFxRate = breakdown.marketFxRate;
                newState.fee = breakdown.fee;
                newState.receiveAmount = breakdown.receiveAmount;
                newState.totalSending = breakdown.totalSending;
                newState.netReceiving = breakdown.netReceiving;
            }
            return newState;
        });
    };
    const resetTransferState = ()=>{
        setTransferState(INITIAL_TRANSFER_STATE);
    };
    const handleSendNowFromHero = (initialValues)=>{
        if (initialValues) {
            updateTransferState({
                ...initialValues,
                currentStep: 1
            });
        } else {
            updateTransferState({
                currentStep: 1
            });
        }
        /**
     * Context should NOT perform router navigation.
     * Next.js router handles navigation in components.
     */ if (!isLoggedIn) {
            setAuthModal('login');
            addToast({
                title: 'Sign In Required',
                description: 'Please sign in or create an account to proceed with your transfer.',
                type: 'info'
            });
        }
    };
    // --------------------------------------------------
    // Provider
    // --------------------------------------------------
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
        value: {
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
            setSelectedTxForDetail
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/AppContext.tsx",
        lineNumber: 747,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const useApp = ()=>{
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
}),
"[project]/src/components/ToastContainer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToastContainer",
    ()=>ToastContainer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AppContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-ssr] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const ToastContainer = ()=>{
    const { toasts, removeToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
            children: toasts.map((toast)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 20,
                        scale: 0.95
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        y: 10,
                        scale: 0.95
                    },
                    transition: {
                        duration: 0.2
                    },
                    className: "pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-2xl border bg-slate-900 text-white border-slate-700/80 backdrop-blur-md",
                    children: [
                        toast.type === 'success' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                            className: "w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ToastContainer.tsx",
                            lineNumber: 24,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        toast.type === 'error' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ToastContainer.tsx",
                            lineNumber: 27,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        toast.type === 'info' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                            className: "w-5 h-5 text-sky-400 shrink-0 mt-0.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ToastContainer.tsx",
                            lineNumber: 30,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "text-sm font-semibold text-white leading-tight",
                                    children: toast.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ToastContainer.tsx",
                                    lineNumber: 34,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                toast.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-slate-300 mt-1 leading-snug",
                                    children: toast.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ToastContainer.tsx",
                                    lineNumber: 36,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ToastContainer.tsx",
                            lineNumber: 33,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>removeToast(toast.id),
                            className: "text-slate-400 hover:text-white p-1 rounded-md transition-colors",
                            "aria-label": "Close notification",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ToastContainer.tsx",
                                lineNumber: 45,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ToastContainer.tsx",
                            lineNumber: 40,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, toast.id, true, {
                    fileName: "[project]/src/components/ToastContainer.tsx",
                    lineNumber: 15,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)))
        }, void 0, false, {
            fileName: "[project]/src/components/ToastContainer.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ToastContainer.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/src/app/providers/AppProviders.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AppContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ToastContainer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ToastContainer.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const routeToTab = {
    '/dashboard': 'overview',
    '/dashboard/send': 'send',
    '/dashboard/recipients': 'recipients',
    '/dashboard/transactions': 'transactions',
    '/dashboard/profile': 'profile'
};
function NavigationSync() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const { setViewMode, setDashboardTab } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    // The URL is the single source of truth for navigation.
    // Context only mirrors the current route for legacy UI state.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (pathname.startsWith('/dashboard')) {
            setViewMode('dashboard');
            setDashboardTab(routeToTab[pathname] ?? 'overview');
        } else {
            setViewMode('landing');
        }
    }, [
        pathname,
        setViewMode,
        setDashboardTab
    ]);
    return null;
}
function AppProviders({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AppContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AppProvider"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(NavigationSync, {}, void 0, false, {
                fileName: "[project]/src/app/providers/AppProviders.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ToastContainer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                fileName: "[project]/src/app/providers/AppProviders.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/providers/AppProviders.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7a140146._.js.map