(function () {
  "use strict";

  if (!window.supabase) {
    console.error("ULM WorkHub: Supabase JS library is not loaded.");
    return;
  }

  const config = window.ULMFLIX_CONFIG;
  if (!config?.SUPABASE_URL || !config?.SUPABASE_PUBLISHABLE_KEY) {
    console.error("ULM WorkHub: Supabase configuration is missing.");
    return;
  }

  if (config.SUPABASE_PUBLISHABLE_KEY === "REPLACE_WITH_ULM_WORKHUB_PUBLISHABLE_KEY") {
    console.warn("ULM WorkHub: Add the Supabase publishable key to js/supabase-config.js before testing authentication.");
  }

  // Prefer PKCE whenever WebCrypto is available. Modern browsers treat
  // localhost as a secure context, so PKCE is safe and prevents the
  // authorization-code callback from failing because no verifier exists.
  // Fall back to implicit only for genuinely insecure/legacy environments.
  const canUsePkce = window.isSecureContext === true && Boolean(window.crypto?.subtle);

  window.SF_SUPABASE = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        flowType: canUsePkce ? "pkce" : "implicit"
      }
    }
  );
})();
