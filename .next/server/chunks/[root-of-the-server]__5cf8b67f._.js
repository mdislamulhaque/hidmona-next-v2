module.exports = [
"[project]/.next-internal/server/app/api/rates/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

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
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/data/currencies.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/app/api/rates/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/currencies.ts [app-route] (ecmascript)");
;
;
const revalidate = 600;
function fallbackRates(base) {
    const baseCurrency = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SUPPORTED_CURRENCIES"].find((currency)=>currency.code === base);
    const baseToUSD = baseCurrency?.defaultRateToUSD ?? 1;
    return Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$currencies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SUPPORTED_CURRENCIES"].map((currency)=>[
            currency.code,
            currency.defaultRateToUSD > 0 ? baseToUSD / currency.defaultRateToUSD : 1
        ]));
}
async function GET(request) {
    const base = (request.nextUrl.searchParams.get('base') || 'USD').toUpperCase();
    if (!/^[A-Z]{3}$/.test(base)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Invalid base currency.'
        }, {
            status: 400
        });
    }
    try {
        const response = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
            next: {
                revalidate: 600
            }
        });
        if (!response.ok) throw new Error(`Exchange API returned ${response.status}`);
        const data = await response.json();
        if (!data?.rates) throw new Error('Invalid exchange API response');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            base,
            rates: data.rates,
            source: 'open.er-api.com'
        }, {
            headers: {
                'Cache-Control': 's-maxage=600, stale-while-revalidate=3600'
            }
        });
    } catch (error) {
        console.warn(`[Rates API] Falling back for ${base}`, error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            base,
            rates: fallbackRates(base),
            source: 'fallback'
        }, {
            headers: {
                'Cache-Control': 's-maxage=600, stale-while-revalidate=3600'
            }
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5cf8b67f._.js.map