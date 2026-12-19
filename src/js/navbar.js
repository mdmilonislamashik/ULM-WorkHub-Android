(() => {
  "use strict";

  const items = [
    ["Home", "index.html", "⌂"], ["Jobs", "jobs.html", "💼"], ["Earn", "earn-hub.html", "💰"],
    ["Projects", "projects.html", "📁"], ["Marketplace", "marketplace.html", "🛒"], ["Games", "games.html", "🎮"],
    ["Wallet", "wallet.html", "💳"], ["Payment Center", "payment-center.html", "💰"], ["Dashboard", "dashboard.html", "◉"], ["Features", "features.html", "✦"],
    ["Profile", "profile.html", "◎"], ["Premium Profile", "premium-profile.html", "★"], ["Support", "support.html", "🛟"], ["Code Lab", "games.html#code-lab", "🧪"]
  ];

  const esc = (v) => String(v ?? "").replace(/[&<>\"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "'":"&#39;"}[c]));
  const page = () => {
    const p = location.pathname.split("/").pop();
    return p || "index.html";
  };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if ([...document.scripts].some(s => s.src === new URL(src, location.href).href)) return resolve();
      const s = document.createElement("script"); s.src = src; s.onload = resolve; s.onerror = reject; document.head.appendChild(s);
    });
  }

  async function ensureAuth() {
    if (window.SFAuth && window.SF_SUPABASE) return true;
    try {
      if (!window.supabase) await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2");
      if (!window.ULMFLIX_CONFIG) await loadScript("js/config.js");
      if (!window.SF_SUPABASE) await loadScript("js/supabase-client.js");
      if (!window.SFAuth) await loadScript("js/auth.js");
      return !!window.SFAuth;
    } catch (e) {
      console.warn("ULM WorkHub auth UI could not load:", e);
      return false;
    }
  }

  function build() {
    const n = document.querySelector("[data-site-nav]");
    if (!n || n.dataset.ready) return;
    n.dataset.ready = "1";
    const c = page();
    n.innerHTML = `<a class="logo" href="index.html">ULM<span>WORK</span>HUB</a>
      <div class="desktop-nav">${items.slice(0,7).map(x => `<a class="${c===x[1]?"active":""}" href="${x[1]}">${x[2]} ${x[0]}</a>`).join("")}</div>
      <div class="nav-right"><a class="nav-login" href="wallet.html">৳ Wallet</a><div id="navAuth"></div><button class="menu-trigger" id="menuTrigger" aria-label="Open menu">⋮</button></div>
      <div class="site-menu" id="siteMenu" hidden><div class="site-menu-head"><b>ULM WorkHub</b><button class="menu-close" id="menuClose">×</button></div>
      <div class="site-menu-links">${items.map(x => `<a class="${c===x[1]?"active":""}" href="${x[1]}"><span>${x[2]}</span><span>${x[0]}</span></a>`).join("")}</div></div>`;
      const m=n.querySelector("#siteMenu"), t=n.querySelector("#menuTrigger");
      t.onclick=()=>m.hidden=!m.hidden; n.querySelector("#menuClose").onclick=()=>m.hidden=true;
      n.querySelectorAll('a[href="games.html#code-lab"]').forEach(a=>{
        a.addEventListener("click", e=>{
          if (/\/games\.html$/i.test(window.location.pathname)) {
            e.preventDefault();
            m.hidden=true;
            if (typeof window.ULMWorkHubOpenCodeLab === "function") {
              window.ULMWorkHubOpenCodeLab();
            } else {
              window.location.hash = "#code-lab";
              setTimeout(() => {
                if (typeof window.ULMWorkHubOpenCodeLab === "function") {
                  window.ULMWorkHubOpenCodeLab();
                }
              }, 100);
            }
          }
        });
      });
      document.addEventListener("click", e=>{ if(!m.hidden && !m.contains(e.target) && e.target!==t) m.hidden=true; });
      updateAuthUI();
  }

  async function updateAuthUI() {
    const host = document.getElementById("navAuth"); if (!host) return;
    const loaded = await ensureAuth();
    let user = null;
    if (loaded) { try { user = await window.SFAuth.current(); } catch {} }
    if (!user) {
      try { user = JSON.parse(localStorage.getItem("ULMFlix_current_user") || localStorage.getItem("ULM WorkHub_current_user") || "null"); } catch {}
    }

    if (!user) {
      host.innerHTML = `<a class="btn btn-red" href="login.html">Login / Register</a>`;
      return;
    }

    const name = esc(user.user_metadata?.full_name || user.user_metadata?.name || user.email || user.name || "User");
    const email = esc(user.email || "");
    const avatar = esc(user.user_metadata?.avatar_url || user.user_metadata?.picture || user.avatar || "assets/images/placeholder-action.svg");
    host.innerHTML = `<div style="position:relative;display:inline-block"><button id="profileMenuBtn" aria-label="Account menu" style="background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:8px;color:inherit"><img src="${avatar}" alt="Profile" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid var(--brand,#e50914)"><span style="max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${name}</span></button>
      <div id="profileDropdownMenu" hidden style="position:absolute;right:0;top:48px;background:#181818;border:1px solid #333;border-radius:10px;width:230px;box-shadow:0 8px 24px rgba(0,0,0,.45);z-index:1000;padding:10px">
      <div style="padding:8px 10px 10px;border-bottom:1px solid #333;margin-bottom:8px"><b style="display:block;color:#fff">${name}</b><small style="color:#aaa">${email}</small></div>
      <a href="profile.html" style="display:block;padding:9px 10px;color:#fff;text-decoration:none">◎ My Profile</a>
      <a href="dashboard.html" style="display:block;padding:9px 10px;color:#fff;text-decoration:none">◉ Dashboard</a>
      <button id="logoutBtn" style="width:100%;text-align:left;border:0;background:none;padding:9px 10px;color:#ff4d5a;cursor:pointer;font:inherit">↪ Logout</button></div></div>`;

    const btn = document.getElementById("profileMenuBtn"), menu = document.getElementById("profileDropdownMenu"), logout = document.getElementById("logoutBtn");
    btn.onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
    logout.onclick = async e => {
      e.preventDefault(); logout.disabled = true; logout.textContent = "Logging out…";
      try { if (window.SFAuth?.logout) await window.SFAuth.logout(); } catch (err) { console.error(err); }
      ["ULM WorkHub_current_user","ULMFlix_current_user","ULMFlix_user"].forEach(k => localStorage.removeItem(k));
      sessionStorage.clear();
      location.replace("login.html");
    };
    document.addEventListener("click", e => { if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) menu.hidden = true; }, { once: true });
  }

  document.addEventListener("DOMContentLoaded", build);
})();
