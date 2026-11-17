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
                <a href="https://instagram.com" target="_blank" class="nav-icon-btn" aria-label="Instagram"><i data-lucide="instagram" class="w-4 h-4"></i></a>
                <a href="https://youtube.com" target="_blank" class="nav-icon-btn" aria-label="YouTube"><i data-lucide="youtube" class="w-4 h-4"></i></a>
                <a href="https://linkedin.com" target="_blank" class="nav-icon-btn" aria-label="LinkedIn"><i data-lucide="linkedin" class="w-4 h-4"></i></a>
                <a href="https://x.com" target="_blank" class="nav-icon-btn" aria-label="X / Twitter"><i data-lucide="twitter" class="w-4 h-4"></i></a>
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

    if (compareList.length > 0) {
      const itemsHtml = compareList.map(id => {
        const v = PORSCHE_DATA.vehicles.find(item => item.id === id);
        if (!v) return "";
        return `
          <div class="d-flex align-items-center gap-2 bg-secondary px-3 py-1 rounded">
            <span class="small font-mono fw-bold">${v.name}</span>
            <button class="btn btn-sm text-muted p-0 remove-compare-btn" data-id="${v.id}">&times;</button>
          </div>
        `;
      }).join("");

      bar.innerHTML = `
        <div class="d-flex align-items-center gap-3">
          <span class="font-mono text-uppercase small text-red fw-bold">Compare (${compareList.length}/3):</span>
          <div class="d-flex gap-2 flex-wrap">${itemsHtml}</div>
        </div>
        <div class="d-flex gap-2">
          <button class="btn-porsche btn-porsche-primary btn-sm-porsche" id="launchCompareModalBtn">
            <i data-lucide="sliders-horizontal" class="w-4 h-4"></i> Compare Now
          </button>
          <button class="btn-porsche btn-porsche-outline btn-sm-porsche" id="clearCompareBtn">Clear</button>
        </div>
      `;
      bar.classList.add("active");
      lucide.createIcons();

      // Launch modal listener
      const launchBtn = document.getElementById("launchCompareModalBtn");
      if (launchBtn) launchBtn.addEventListener("click", showComparisonModal);

      // Clear compare listener
      const clearBtn = document.getElementById("clearCompareBtn");
      if (clearBtn) clearBtn.addEventListener("click", () => {
        localStorage.removeItem("porsche_comparison");
        window.dispatchEvent(new CustomEvent("porsche:comparison-updated", { detail: [] }));
        bar.classList.remove("active");
        showToast("Comparison cleared", "info");
      });

      // Individual remove
      bar.querySelectorAll(".remove-compare-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          PorscheState.toggleComparison(btn.dataset.id);
        });
      });
    } else {
      bar.classList.remove("active");
    }
  };

  updateCompareUI();
  window.addEventListener("porsche:comparison-updated", updateCompareUI);

  const openBtn = document.getElementById("openCompareBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      const list = PorscheState.getComparison();
      if (list.length === 0) {
        showToast("Add vehicles to compare by clicking Compare on model cards", "info");
      } else {
        showComparisonModal();
      }
    });
  }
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
