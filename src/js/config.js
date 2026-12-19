window.ULM_WORKHUB_CONFIG = {
  APP_NAME: "ULM WorkHub",
  PRODUCTION_ORIGIN: window.location.origin,
  BASE_PATH: "",
  TMDB_BASE_URL: "https://api.themoviedb.org/3",
  TMDB_IMAGE_URL: "https://image.tmdb.org/t/p/w500",
  TMDB_BACKDROP_URL: "https://image.tmdb.org/t/p/original",
  USE_DEMO_DATA_WITHOUT_API_KEY: false,
  ADSENSE_PUBLISHER_ID: "",
  ADSENSE_ENABLED: false,
  ADSENSE_AUTO_ADS: false,
  ADSENSE_REQUIRE_CONSENT: true,
  ADSENSE_SLOTS: {
    GAMES_BOTTOM: "",
    GLOBAL_TOP: "",
    GLOBAL_MID: "",
    GLOBAL_BOTTOM: ""
  },
  MONETIZATION: {
    platformCommissionRate: 0.20,
    sellerShareRate: 0.80,
    premiumProfileEnabled: true,
    featuredListingsEnabled: true,
    jobBoostsEnabled: true,
    directSponsorshipsEnabled: true,
    affiliateLinksEnabled: true
  },
  GA_MEASUREMENT_ID: "",
  SUPABASE_URL: "https://vmxmkrwkwgbsvjpckeix.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_M7AmLQjVdj6-1lQ2n-MjbQ_q0WOnnfk",
  CURRENCY: "BDT",
  PLANS: {
    monthly: { id: "premium_monthly", name: "Premium Monthly", amount: 1090, interval: "month", currency: "BDT" },
    yearly: { id: "premium_yearly", name: "Premium Yearly", amount: 5490, interval: "year", currency: "BDT" }
  },
  PAYMENT: {
    defaultProvider: "manual",
    bangladesh: {
      provider: "sslcommerz",
      label: "Manual payment verification",
      checkoutEndpoint: "/api/create-sslcommerz-session"
    },
    bkash: { checkoutEndpoint: "/api/bkash-create" },
    international: { provider: "stripe", checkoutEndpoint: "/api/create-checkout-session", portalEndpoint: "/api/customer-portal" }
  },
  SEARCH: { debounceMs: 280, minChars: 2 }
};
window.ULMFLIX_CONFIG = window.ULM_WORKHUB_CONFIG;
window.ULMFlixAsset = function(path) { return `${window.ULM_WORKHUB_CONFIG.BASE_PATH || ""}/${String(path).replace(/^\//, "")}`; };
