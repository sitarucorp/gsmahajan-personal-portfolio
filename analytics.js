(() => {
  // Add the GA4 web stream Measurement ID (format: G-XXXXXXXXXX).
  // Analytics stays off until a visitor explicitly accepts it.
  const MEASUREMENT_ID = "__GA4_MEASUREMENT_ID__";
  if (!/^G-[A-Z0-9]+$/i.test(MEASUREMENT_ID)) return;

  const consentKey = `portfolio-analytics-consent:${MEASUREMENT_ID}`;
  let loaded = false;

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const tag = document.createElement("script");
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
    document.head.appendChild(tag);
  }

  function readConsent() {
    try { return localStorage.getItem(consentKey); }
    catch { return null; }
  }

  function saveConsent(value) {
    try { localStorage.setItem(consentKey, value); }
    catch { /* Keep the current-page choice if storage is unavailable. */ }
  }

  function showPrompt() {
    let banner = document.getElementById("analytics-consent");
    if (!banner) {
      banner = document.createElement("section");
      banner.id = "analytics-consent";
      banner.className = "analytics-consent";
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-labelledby", "analytics-consent-title");
      banner.setAttribute("aria-describedby", "analytics-consent-copy");
      banner.innerHTML = `
        <div class="analytics-consent-copy">
          <strong id="analytics-consent-title">Help me understand portfolio visits</strong>
          <p id="analytics-consent-copy">Optional Google Analytics can count visits and pages viewed, and estimate a visitor’s country, region, or city. Location is approximate; it won’t tell me your name. Analytics stays off unless you accept.</p>
        </div>
        <div class="analytics-consent-actions">
          <button type="button" data-consent="reject">Reject</button>
          <button type="button" data-consent="accept">Accept analytics</button>
        </div>`;
      document.body.appendChild(banner);
      banner.querySelector('[data-consent="accept"]').addEventListener("click", () => {
        saveConsent("accepted");
        banner.remove();
        loadAnalytics();
      });
      banner.querySelector('[data-consent="reject"]').addEventListener("click", () => {
        saveConsent("rejected");
        banner.remove();
      });
    }
    banner.hidden = false;
  }

  const preferences = document.createElement("button");
  preferences.className = "analytics-preferences";
  preferences.type = "button";
  preferences.textContent = "Tracking preferences";
  preferences.addEventListener("click", showPrompt);
  const footer = document.querySelector(".cover-footer .wrap, .footer-bottom");
  const buildTime = footer?.querySelector(".build-time");
  if (buildTime) footer.insertBefore(preferences, buildTime);
  else if (footer) footer.appendChild(preferences);
  else {
    preferences.classList.add("analytics-preferences-floating");
    document.body.appendChild(preferences);
  }

  const consent = readConsent();
  if (consent === "accepted") loadAnalytics();
  else if (consent !== "rejected") showPrompt();
})();
