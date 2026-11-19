/**
 * PORSCHE INDIA 2026 – CORE APPLICATION JAVASCRIPT
 * Handles Navigation, Header/Footer Injection, Theme/RTL Toggles,
 * Favourites, Comparison Modal, and Toast Notifications.
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndFooter();
  initThemeAndDirControls();
  initGlobalFavourites();
  initComparisonSystem();
  initBackToTop();
  initAOSAndIcons();
  highlightActiveNav();
});

// ==========================================
// HEADER & FOOTER INJECTION
// ==========================================
function initHeaderAndFooter() {
  const headerMount = document.querySelector(".header-mount");
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="porsche-header">
        <div class="container-fluid px-lg-5 px-3 h-100">
          <div class="d-flex align-items-center justify-content-between h-100">
            <!-- Brand Logo -->
            <a href="index.html" class="porsche-brand-logo">
              <svg class="porsche-crest-svg" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0 L95 20 L80 100 L50 120 L20 100 L5 20 Z" fill="#101114" stroke="#D62835" stroke-width="4"/>
                <path d="M50 10 L85 26 L73 92 L50 108 L27 92 L15 26 Z" fill="none" stroke="#C5C7CB" stroke-width="2"/>
                <text x="50" y="58" font-family="'Syne', sans-serif" font-size="16" font-weight="900" fill="#F4F4F2" text-anchor="middle" letter-spacing="2">PORSCHE</text>
                <text x="50" y="76" font-family="'Space Grotesk', monospace" font-size="10" font-weight="700" fill="#D62835" text-anchor="middle" letter-spacing="4">INDIA</text>
              </svg>
              <div class="porsche-brand-text">
                PORSCHE
                <span>INDIA 2026</span>
              </div>
            </a>

            <!-- Desktop Navigation Menu -->
            <nav class="d-none d-xl-block">
              <ul class="desktop-nav-menu">
                <li class="dropdown">
                  <a href="#" class="nav-link-custom dropdown-toggle" id="homeDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Home
                  </a>
                  <ul class="dropdown-menu dropdown-menu-porsche" aria-labelledby="homeDropdown">
                    <li><a class="dropdown-item-porsche" href="index.html"><i data-lucide="compass" class="w-4 h-4 text-red"></i> Home 1 (Experience)</a></li>
                    <li><a class="dropdown-item-porsche" href="home-2.html"><i data-lucide="zap" class="w-4 h-4 text-red"></i> Home 2 (Future)</a></li>
                  </ul>
                </li>
                <li><a href="about.html" class="nav-link-custom" data-nav="about">About</a></li>
                <li><a href="models.html" class="nav-link-custom" data-nav="models">Models</a></li>
                <li><a href="offers.html" class="nav-link-custom" data-nav="offers">Offers</a></li>
                <li><a href="services.html" class="nav-link-custom" data-nav="services">Services</a></li>
                <li><a href="contact.html" class="nav-link-custom" data-nav="contact">Contact</a></li>
              </ul>
            </nav>

            <!-- Desktop Action Controls -->
            <div class="nav-actions-group">
              <!-- Theme Toggle -->
              <button class="nav-icon-btn" id="themeToggleBtn" title="Switch Theme (Dark / Light)" aria-label="Toggle Theme">
                <i data-lucide="sun" id="themeIconSun" class="w-4 h-4"></i>
                <i data-lucide="moon" id="themeIconMoon" class="w-4 h-4 d-none"></i>
              </button>

              <!-- RTL Toggle -->
              <button class="nav-icon-btn" id="rtlToggleBtn" title="Toggle RTL / LTR Direction" aria-label="Toggle Direction">
                <i data-lucide="arrow-left-right" class="w-4 h-4"></i>
              </button>

              <!-- Comparison Drawer Open -->
              <button class="nav-icon-btn" id="openCompareBtn" title="Compare Models" aria-label="Compare Vehicles">
                <i data-lucide="columns-3" class="w-4 h-4"></i>
                <span class="badge-count" id="compareBadgeCount">0</span>
              </button>

              <!-- Favourites (Saved Vehicles) -->
              <a href="dashboard.html#saved" class="nav-icon-btn position-relative" id="favIconNavBtn" title="Saved Vehicles (Favourites)" aria-label="Saved Vehicles">
                <i data-lucide="heart" class="w-4 h-4 text-red"></i>
                <span class="badge-count" id="favBadgeCount">0</span>
              </a>

              <!-- Login Icon -->
              <a href="login.html" class="nav-icon-btn" title="Customer Login" aria-label="Login">
                <i data-lucide="log-in" class="w-4 h-4"></i>
              </a>

              <!-- Sign Up Icon -->
              <a href="register.html" class="nav-icon-btn" title="Sign Up / Register" aria-label="Register">
                <i data-lucide="user-plus" class="w-4 h-4"></i>
              </a>

              <!-- Customer Dashboard Icon -->
              <a href="dashboard.html" class="btn-porsche btn-porsche-primary btn-sm-porsche" title="Customer Dashboard">
                <i data-lucide="gauge" class="w-4 h-4"></i>
                <span>Dashboard</span>
              </a>
            </div>

            <!-- Hamburger Button for 360px, 768px, 1024px -->
            <button class="mobile-nav-toggle" id="mobileDrawerOpenBtn" aria-label="Open Navigation Menu">
              <i data-lucide="menu" style="width: 28px; height: 28px;"></i>
            </button>
          </div>
        </div>
      </header>

      <!-- Sliding Mobile Drawer for 360px, 768px, 1024px -->
      <div class="drawer-backdrop" id="drawerBackdrop"></div>
      <aside class="mobile-drawer" id="mobileDrawer">
        <div class="d-flex align-items-center justify-content-between pb-3 border-bottom border-light mb-4">
          <div class="porsche-brand-text">
            PORSCHE <span>INDIA 2026</span>
          </div>
          <button class="btn btn-link text-white p-0" id="mobileDrawerCloseBtn" aria-label="Close Navigation Menu">
            <i data-lucide="x" class="w-6 h-6"></i>
          </button>
        </div>

        <nav class="mb-4">
          <div class="text-muted small text-uppercase mb-2 font-mono">Navigation</div>
          <ul class="list-unstyled d-flex flex-column gap-3 fs-5 font-display">
            <li><a href="index.html" class="text-white d-flex align-items-center justify-content-between"><span>Home 1 (Experience)</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="home-2.html" class="text-white d-flex align-items-center justify-content-between"><span>Home 2 (Future)</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="about.html" class="text-white d-flex align-items-center justify-content-between"><span>About Us</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="models.html" class="text-white d-flex align-items-center justify-content-between"><span>Vehicle Models</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="dashboard.html#saved" class="text-white d-flex align-items-center justify-content-between"><span>Saved Models</span> <i data-lucide="heart" class="w-4 h-4 text-red"></i></a></li>
            <li><a href="offers.html" class="text-white d-flex align-items-center justify-content-between"><span>Exclusive Offers</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="test-drive.html" class="text-white d-flex align-items-center justify-content-between"><span>Book Test Drive</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="services.html" class="text-white d-flex align-items-center justify-content-between"><span>Services & Care</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
            <li><a href="contact.html" class="text-white d-flex align-items-center justify-content-between"><span>Contact & Ateliers</span> <i data-lucide="chevron-right" class="w-4 h-4 text-red icon-flip"></i></a></li>
          </ul>
        </nav>

        <div class="mt-auto border-top border-light pt-4">
          <div class="text-muted small text-uppercase mb-3 font-mono">Preferences & Access</div>
          <div class="d-flex gap-2 mb-3">
            <button class="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center gap-2" id="mobileThemeToggle">
              <i data-lucide="sun-moon" class="w-4 h-4"></i> Theme
            </button>
            <button class="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center gap-2" id="mobileRtlToggle">
              <i data-lucide="arrow-left-right" class="w-4 h-4"></i> RTL / LTR
            </button>
          </div>
          <div class="d-flex flex-column gap-2">
            <a href="dashboard.html" class="btn-porsche btn-porsche-primary w-100"><i data-lucide="gauge" class="w-4 h-4"></i> Customer Dashboard</a>
            <div class="d-flex gap-2">
              <a href="login.html" class="btn btn-outline-light w-50 py-2 text-center">Login</a>
              <a href="register.html" class="btn btn-outline-light w-50 py-2 text-center">Register</a>
            </div>
          </div>
        </div>
      </aside>
    `;

    // Drawer handlers
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    const openBtn = document.getElementById("mobileDrawerOpenBtn");
    const closeBtn = document.getElementById("mobileDrawerCloseBtn");

    if (openBtn && drawer && backdrop) {
      openBtn.addEventListener("click", () => {
        drawer.classList.add("active");
        backdrop.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    }
    const closeDrawer = () => {
      if (drawer && backdrop) {
        drawer.classList.remove("active");
        backdrop.classList.remove("active");
        document.body.style.overflow = "";
      }
    };
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
  }

  // Footer Mount
  const footerMount = document.querySelector(".footer-mount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="porsche-footer">
        <div class="container-fluid px-lg-5 px-3">
          <div class="row g-4 mb-5">
            <div class="col-lg-4 col-md-6">
              <div class="footer-logo-text">PORSCHE</div>
              <p class="footer-subhead">
                Driven Beyond Expectations. Experience the pinnacle of automotive engineering, bespoke craftsmanship, and sustainable performance across India's premier ateliers.
              </p>
              <div class="d-flex align-items-center gap-3 mt-4">
                <a href="https://instagram.com" target="_blank" class="footer-social-btn" aria-label="Instagram" title="Follow on Instagram">
                  <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" class="footer-social-btn" aria-label="YouTube" title="Watch on YouTube">
                  <svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" class="footer-social-btn" aria-label="LinkedIn" title="Connect on LinkedIn">
                  <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="https://x.com" target="_blank" class="footer-social-btn" aria-label="X / Twitter" title="Follow on X (Twitter)">
                  <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://wa.me/919820091100" target="_blank" class="footer-social-btn" aria-label="WhatsApp" title="Chat on WhatsApp Concierge">
                  <svg viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.085-1.927-.45-1.579-.654-2.583-2.28-2.662-2.385-.078-.105-.637-.847-.637-1.616 0-.769.403-1.147.546-1.304.144-.157.313-.196.417-.196.104 0 .208.001.3.006.096.005.226-.037.353.27.13.313.444 1.082.483 1.161.039.078.065.17.013.274-.052.104-.078.17-.156.261-.078.092-.164.205-.235.275-.078.078-.16.162-.069.319.092.156.408.673.875 1.09.601.537 1.109.704 1.266.782.157.078.248.069.34-.035.092-.104.391-.456.495-.613.104-.157.208-.131.349-.078.141.052.898.423 1.052.5.154.078.257.117.295.183.039.065.039.378-.105.783zM12 2C6.486 2 2 6.486 2 12c0 1.846.502 3.578 1.378 5.073L2 22l5.068-1.332C8.508 21.488 10.201 22 12 22c5.514 0 10-4.486 10-10S17.514 2 12 2zm0 18.5c-1.605 0-3.113-.487-4.372-1.321l-.313-.209-3.238.851.865-3.16-.228-.337C3.824 14.996 3.5 13.528 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z"/></svg>
                </a>
              </div>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h5 class="font-mono text-uppercase fs-6 mb-3 text-red">Models</h5>
              <ul class="footer-link-list">
                <li><a href="model-details.html?id=911-gt3-rs">911 GT3 RS</a></li>
                <li><a href="model-details.html?id=taycan-turbo-s">Taycan Turbo S</a></li>
                <li><a href="model-details.html?id=cayenne-turbo-gt">Cayenne Turbo GT</a></li>
                <li><a href="model-details.html?id=panamera-turbo-e-hybrid">Panamera Hybrid</a></li>
                <li><a href="model-details.html?id=macan-electric-turbo">Macan EV</a></li>
                <li><a href="models.html">View All Models</a></li>
              </ul>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h5 class="font-mono text-uppercase fs-6 mb-3 text-red">Services</h5>
              <ul class="footer-link-list">
                <li><a href="test-drive.html">Book a Test Drive</a></li>
                <li><a href="services.html">Porsche Care & Service</a></li>
                <li><a href="services.html">Genuine Tequipment</a></li>
                <li><a href="offers.html">Ownership Privileges</a></li>
                <li><a href="dashboard.html">Customer Dashboard</a></li>
                <li><a href="offers.html">Trade-In & Valuation</a></li>
              </ul>
            </div>

            <div class="col-lg-4 col-md-6">
              <h5 class="font-mono text-uppercase fs-6 mb-3 text-red">Showroom Concierge</h5>
              <p class="text-secondary small mb-2"><i data-lucide="phone" class="w-4 h-4 text-red me-2"></i> National VIP Hotline: 1800 911 2026</p>
              <p class="text-secondary small mb-2"><i data-lucide="mail" class="w-4 h-4 text-red me-2"></i> concierge@porsche-india.com</p>
              <p class="text-secondary small mb-4"><i data-lucide="map-pin" class="w-4 h-4 text-red me-2"></i> Mumbai | New Delhi | Bengaluru | Hyderabad</p>
              <div class="d-flex gap-2">
                <a href="test-drive.html" class="btn-porsche btn-porsche-primary btn-sm-porsche">Book Test Drive</a>
                <a href="contact.html" class="btn-porsche btn-porsche-outline btn-sm-porsche">Find Atelier</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom-bar">
            <div>
              © 2026 Dr. Ing. h.c. F. Porsche AG / Porsche India Demonstration Portal. All demonstration prices and specs are illustrative for 2026.
            </div>
            <div class="d-flex gap-4">
              <a href="#" class="text-muted hover-red">Privacy Policy</a>
              <a href="#" class="text-muted hover-red">Legal Notice</a>
              <a href="#" class="text-muted hover-red">Cookie Settings</a>
              <a href="#" class="text-muted hover-red">Fuel & Electricity Consumption</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

// ==========================================
// THEME & RTL CONTROLS
// ==========================================
function initThemeAndDirControls() {
  const applyThemeUI = (theme) => {
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      if (theme === "light") {
        sun.classList.add("d-none");
        moon.classList.remove("d-none");
      } else {
        sun.classList.remove("d-none");
        moon.classList.add("d-none");
      }
    }
  };

  const currentTheme = PorscheState.getTheme();
  PorscheState.setTheme(currentTheme);
  applyThemeUI(currentTheme);

  const toggleTheme = () => {
    const next = PorscheState.getTheme() === "dark" ? "light" : "dark";
    PorscheState.setTheme(next);
    applyThemeUI(next);
    showToast(`Switched to ${next.toUpperCase()} theme`, "info");
  };

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  const mobileThemeBtn = document.getElementById("mobileThemeToggle");
  if (mobileThemeBtn) mobileThemeBtn.addEventListener("click", toggleTheme);

  // RTL Toggler & UI indicator
  const updateRtlUI = (dir) => {
    const rtlBtn = document.getElementById("rtlToggleBtn");
    const mobileRtlBtn = document.getElementById("mobileRtlToggle");
    if (rtlBtn) {
      if (dir === "rtl") {
        rtlBtn.classList.add("active", "border-danger");
        rtlBtn.title = "Current: RTL Mode (Click to toggle LTR)";
      } else {
        rtlBtn.classList.remove("active", "border-danger");
        rtlBtn.title = "Current: LTR Mode (Click to toggle RTL)";
      }
    }
    if (mobileRtlBtn) {
      if (dir === "rtl") {
        mobileRtlBtn.classList.add("active", "btn-danger");
        mobileRtlBtn.classList.remove("btn-outline-secondary");
      } else {
        mobileRtlBtn.classList.remove("active", "btn-danger");
        mobileRtlBtn.classList.add("btn-outline-secondary");
      }
    }
  };

  const currentDir = PorscheState.getDir();
  updateRtlUI(currentDir);

  const toggleDir = () => {
    const next = PorscheState.getDir() === "ltr" ? "rtl" : "ltr";
    PorscheState.setDir(next);
    updateRtlUI(next);
    showToast(`Layout switched to ${next.toUpperCase()}`, "info");
  };

  const rtlBtn = document.getElementById("rtlToggleBtn");
  if (rtlBtn) rtlBtn.addEventListener("click", toggleDir);

  const mobileRtlBtn = document.getElementById("mobileRtlToggle");
  if (mobileRtlBtn) mobileRtlBtn.addEventListener("click", toggleDir);
}

// ==========================================
// FAVOURITES & COMPARISON SYSTEM
// ==========================================
function initGlobalFavourites() {
  const updateBadge = () => {
    const count = PorscheState.getFavourites().length;
    const badge = document.getElementById("favBadgeCount");
    if (badge) badge.textContent = count;
  };
  updateBadge();
  window.addEventListener("porsche:favourites-updated", updateBadge);

  // Global event delegation for favourite heart buttons
  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest(".card-fav-btn");
    if (favBtn) {
      e.preventDefault();
      e.stopPropagation();
      const vehicleId = favBtn.dataset.id;
      if (vehicleId) {
        const isFav = PorscheState.toggleFavourite(vehicleId);
        favBtn.classList.toggle("active", isFav);
        const icon = favBtn.querySelector("i");
        if (icon) {
          icon.setAttribute("data-lucide", isFav ? "heart" : "heart");
          if (isFav) {
            favBtn.innerHTML = '<i data-lucide="heart" class="w-4 h-4 fill-current"></i>';
          } else {
            favBtn.innerHTML = '<i data-lucide="heart" class="w-4 h-4"></i>';
          }
          lucide.createIcons();
        }
        showToast(isFav ? "Saved to Favourites" : "Removed from Favourites", isFav ? "success" : "info");
      }
    }
  });
}

function initComparisonSystem() {
  const updateCompareUI = () => {
    const compareList = PorscheState.getComparison();
    const badge = document.getElementById("compareBadgeCount");
    if (badge) badge.textContent = compareList.length;

    let bar = document.getElementById("floatingCompareBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "floatingCompareBar";
      bar.className = "comparison-bar";
      document.body.appendChild(bar);
    }

    const isDismissed = sessionStorage.getItem("porsche_compare_dismissed") === "true";

    if (compareList.length > 0 && !isDismissed) {
      const itemsHtml = compareList.map(id => {
        const v = PORSCHE_DATA.vehicles.find(item => item.id === id);
        if (!v) return "";
        return `
          <div class="compare-chip">
            <span class="compare-chip-text" title="${v.name}">${v.name}</span>
            <button class="btn btn-sm text-muted p-0 remove-compare-btn" data-id="${v.id}" title="Remove">&times;</button>
          </div>
        `;
      }).join("");

      bar.innerHTML = `
        <div class="compare-info-col">
          <div class="d-flex align-items-center gap-2">
            <span class="font-mono text-uppercase small text-red fw-bold text-nowrap">Compare (${compareList.length}/3):</span>
            <div class="compare-items-row">${itemsHtml}</div>
          </div>
          <button class="compare-dismiss-btn" id="dismissCompareBarBtn" title="Dismiss Comparison Bar" aria-label="Dismiss">&times;</button>
        </div>
        <div class="compare-actions-col">
          <button class="btn-porsche btn-porsche-primary btn-sm-porsche" id="launchCompareModalBtn">
            <i data-lucide="sliders-horizontal" class="w-4 h-4"></i> Compare Now
          </button>
          <button class="btn-porsche btn-porsche-outline btn-sm-porsche" id="clearCompareBtn">Clear</button>
        </div>
      `;
      bar.classList.add("active");
      if (typeof lucide !== "undefined") lucide.createIcons();

      // Launch modal listener
      const launchBtn = document.getElementById("launchCompareModalBtn");
      if (launchBtn) launchBtn.addEventListener("click", showComparisonModal);

      // Dismiss bar listener
      const dismissBtn = document.getElementById("dismissCompareBarBtn");
      if (dismissBtn) dismissBtn.addEventListener("click", () => {
        bar.classList.remove("active");
        sessionStorage.setItem("porsche_compare_dismissed", "true");
        showToast("Comparison bar dismissed. Click Compare icon in header to view.", "info");
      });

      // Clear compare listener
      const clearBtn = document.getElementById("clearCompareBtn");
      if (clearBtn) clearBtn.addEventListener("click", () => {
        localStorage.removeItem("porsche_comparison");
        sessionStorage.removeItem("porsche_compare_dismissed");
        window.dispatchEvent(new CustomEvent("porsche:comparison-updated", { detail: [] }));
        bar.classList.remove("active");
        showToast("Comparison cleared", "info");
      });

      // Individual remove
      bar.querySelectorAll(".remove-compare-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          sessionStorage.removeItem("porsche_compare_dismissed");
          PorscheState.toggleComparison(btn.dataset.id);
        });
      });
    } else {
      bar.classList.remove("active");
    }
  };

  updateCompareUI();
  window.addEventListener("porsche:comparison-updated", () => {
    sessionStorage.removeItem("porsche_compare_dismissed");
    updateCompareUI();
  });

  const openBtn = document.getElementById("openCompareBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const list = PorscheState.getComparison();
      if (list.length === 0) {
        showToast("Add vehicles to compare by clicking Compare on model cards", "info");
      } else {
        sessionStorage.removeItem("porsche_compare_dismissed");
        showComparisonModal();
      }
    });
  }
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================
function initBackToTop() {
  let btn = document.getElementById("backToTopBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "backToTopBtn";
    btn.className = "back-to-top-btn";
    btn.setAttribute("aria-label", "Back to top");
    btn.setAttribute("title", "Back to top");
    btn.innerHTML = '<i data-lucide="arrow-up" class="w-5 h-5"></i>';
    document.body.appendChild(btn);
    if (typeof lucide !== "undefined") lucide.createIcons();
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function showComparisonModal() {
  const compareList = PorscheState.getComparison();
  if (compareList.length === 0) return;

  const vehicles = compareList.map(id => PORSCHE_DATA.vehicles.find(v => v.id === id)).filter(Boolean);

  let modalEl = document.getElementById("comparisonModal");
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.id = "comparisonModal";
    modalEl.className = "modal fade";
    modalEl.setAttribute("tabindex", "-1");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.appendChild(modalEl);
  }

  const cols = vehicles.map(v => `
    <th class="text-center" style="min-width: 200px;">
      <img src="${v.heroImage}" alt="${v.name}" class="rounded mb-2" style="height: 110px; width: 100%; object-fit: cover;">
      <h6 class="font-display mb-1">${v.name}</h6>
      <span class="text-red font-mono small">${v.priceDemo}</span>
      <div class="mt-2">
        <a href="test-drive.html?vehicle=${v.id}" class="btn-porsche btn-porsche-primary btn-sm-porsche py-1 px-2 w-100" style="font-size: 0.72rem;">Book Drive</a>
      </div>
    </th>
  `).join("");

  const row = (label, getter) => `
    <tr>
      <td class="fw-bold font-mono text-muted text-uppercase small" style="width: 180px;">${label}</td>
      ${vehicles.map(v => `<td class="text-center font-mono">${getter(v)}</td>`).join("")}
    </tr>
  `;

  modalEl.innerHTML = `
    <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content bg-surface border border-secondary text-white">
        <div class="modal-header border-bottom border-light">
          <h5 class="modal-title font-display"><i data-lucide="columns-3" class="w-5 h-5 text-red me-2"></i> Side-by-Side Model Comparison</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body p-4">
          <div class="table-responsive">
            <table class="table table-dark table-bordered mb-0 align-middle">
              <thead>
                <tr>
                  <th style="width: 180px;">Specification</th>
                  ${cols}
                </tr>
              </thead>
              <tbody>
                ${row("Category", v => v.category)}
                ${row("Acceleration (0-100)", v => v.acceleration)}
                ${row("Top Speed", v => v.topSpeed)}
                ${row("System Power", v => v.power)}
                ${row("Max Torque", v => v.torque)}
                ${row("Transmission", v => v.transmission)}
                ${row("Powertrain / Engine", v => v.engine)}
                ${row("Efficiency / Range", v => v.efficiency)}
                ${row("Drivetrain", v => v.drivetrain)}
                ${row("Estimated EMI", v => v.financeEstimate.emi)}
              </tbody>
            </table>
          </div>
        </div>
        <div class="modal-footer border-top border-light">
          <button type="button" class="btn-porsche btn-porsche-outline btn-sm-porsche" data-bs-dismiss="modal">Close</button>
        </div>
      </div>
    </div>
  `;

  lucide.createIcons();
  const bsModal = new bootstrap.Modal(modalEl);
  bsModal.show();
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = "success") {
  let container = document.querySelector(".porsche-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "porsche-toast-container";
    document.body.appendChild(container);
  }

  const iconName = type === "success" ? "check-circle" : (type === "error" ? "alert-circle" : "info");
  const toast = document.createElement("div");
  toast.className = `porsche-toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 text-red flex-shrink-0"></i>
    <span class="small font-mono">${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==========================================
// INITIALIZATIONS & HELPERS
// ==========================================
function initAOSAndIcons() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
      offset: 60
    });
  }
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Header scroll class
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".porsche-header");
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });
}

function highlightActiveNav() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link-custom").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
    }
  });
}
