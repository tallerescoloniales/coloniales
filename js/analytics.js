(function () {
  var measurementId = "G-CJFPZ59BQW";
  var tagManagerId = "GTM-TZ6M2Q27";
  var consentKey = "coloniales-analytics-consent";
  var consent = null;
  var loaded = false;

  try {
    consent = localStorage.getItem(consentKey);
  } catch (error) {
    console.error("No se pudo leer la preferencia de analítica.", error);
  }

  function loadTags() {
    if (loaded) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", measurementId);
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

    var googleTag = document.createElement("script");
    googleTag.async = true;
    googleTag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(googleTag);

    var managerTag = document.createElement("script");
    managerTag.async = true;
    managerTag.src = "https://www.googletagmanager.com/gtm.js?id=" + tagManagerId;
    document.head.appendChild(managerTag);
  }

  function storeConsent(value) {
    consent = value;
    try {
      localStorage.setItem(consentKey, value);
    } catch (error) {
      console.error("No se pudo guardar la preferencia de analítica.", error);
    }

    if (value === "accepted") loadTags();
    else if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
    renderPreferences();
  }

  function renderPreferences() {
    var existing = document.getElementById("coloniales-analytics-preferences");
    if (existing) existing.remove();

    var style = document.getElementById("coloniales-analytics-style");
    if (!style) {
      style = document.createElement("style");
      style.id = "coloniales-analytics-style";
      style.textContent =
        "#coloniales-analytics-preferences{position:fixed;z-index:10000;right:16px;bottom:16px;max-width:min(560px,calc(100vw - 32px));padding:18px 20px;background:#fff;color:#222;border:1px solid #ddd;border-radius:12px;box-shadow:0 6px 28px rgba(0,0,0,.2);font:14px/1.5 Arial,sans-serif}" +
        "#coloniales-analytics-preferences p{margin:0 0 12px}" +
        "#coloniales-analytics-preferences strong{display:block;margin-bottom:6px}" +
        "#coloniales-analytics-preferences button{margin:0 8px 0 0;padding:9px 14px;border:1px solid #222;border-radius:6px;background:#fff;color:#222;font:700 13px Arial,sans-serif;cursor:pointer}" +
        "#coloniales-analytics-preferences button:first-of-type{background:#222;color:#fff}" +
        "#coloniales-analytics-preferences button:focus-visible{outline:3px solid #d81b60;outline-offset:2px}";
      document.head.appendChild(style);
    }

    var preferences = document.createElement("section");
    preferences.id = "coloniales-analytics-preferences";
    preferences.setAttribute("aria-label", "Preferencias de analítica");

    if (consent === "accepted" || consent === "rejected") {
      var manageButton = document.createElement("button");
      manageButton.type = "button";
      manageButton.textContent = "Cookies";
      manageButton.setAttribute("aria-label", "Cambiar preferencias de analítica");
      manageButton.addEventListener("click", function () {
        consent = null;
        try {
          localStorage.removeItem(consentKey);
        } catch (error) {
          console.error("No se pudo borrar la preferencia de analítica.", error);
        }
        if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
        renderPreferences();
      });
      preferences.appendChild(manageButton);
    } else {
      var title = document.createElement("strong");
      title.textContent = "Analítica de visitas";

      var description = document.createElement("p");
      description.textContent =
        "Google Analytics nos ayuda a conocer las visitas. Solo se activa si aceptas; puedes cambiar tu elección desde «Cookies».";

      var acceptButton = document.createElement("button");
      acceptButton.type = "button";
      acceptButton.textContent = "Aceptar analítica";
      acceptButton.addEventListener("click", function () {
        storeConsent("accepted");
      });

      var rejectButton = document.createElement("button");
      rejectButton.type = "button";
      rejectButton.textContent = "Rechazar";
      rejectButton.addEventListener("click", function () {
        storeConsent("rejected");
      });

      preferences.appendChild(title);
      preferences.appendChild(description);
      preferences.appendChild(acceptButton);
      preferences.appendChild(rejectButton);
    }

    document.body.appendChild(preferences);
  }

  if (consent === "accepted") loadTags();
  renderPreferences();
})();
