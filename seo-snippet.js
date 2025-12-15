// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.bestmindtherapy.com",
    googleSiteVerification: "IQ9Ny8caC65upp3qI6SOZQMb-MBSzfAePR7ox0H2ZZo"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.bestmindtherapy.com/","title_tag":"Tinton Falls therapist | BestMind Therapy","meta_description":"Licensed Tinton Falls therapist offering anxiety counseling NJ, depression therapy New Jersey, trauma recovery in Toms River, and mental health services across Monmouth County. Book now."},{"page_url":"https://www.bestmindtherapy.com/coaching","title_tag":"Life coaching New Jersey | BestMind Therapy","meta_description":"8-week life coaching program in New Jersey focused on mindset mastery, goal setting, time management and stress. Life coaching New Jersey to boost confidence, productivity and lasting change."},{"page_url":"https://www.bestmindtherapy.com/more-about-me","title_tag":"Tinton Falls therapist & LCSW | BestMind Therapy","meta_description":"Experienced Tinton Falls therapist (LCSW) specializing in women's mental health NJ, trauma recovery, depression therapy New Jersey, and CBT therapy in Monmouth County. Learn about Greg."},{"page_url":"https://www.bestmindtherapy.com/services","title_tag":"CBT therapy Monmouth County | BestMind Therapy","meta_description":"Comprehensive services: one-on-one therapy, family therapy Tinton Falls, couples and adolescent care, CBT therapy Monmouth County, and anxiety counseling NJ. Sessions in Tinton Falls & Toms River."},{"page_url":"https://www.bestmindtherapy.com/blog","title_tag":"Mental health services Monmouth County | BestMind Therapy","meta_description":"Insights on mental health, stress management Toms River, dopamine detox, social media impact, and practical tips supporting anxiety counseling NJ. Read our blog for actionable strategies."}],"keywords":["Tinton Falls therapist","Anxiety counseling NJ","Depression therapy New Jersey","Trauma recovery Toms River","Mental health services Monmouth County","Women's mental health NJ","Family therapy Tinton Falls","Life coaching New Jersey","Stress management Toms River","CBT therapy Monmouth County"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "BestMind Therapy",
  "description": "Monmouth County, NJ therapist specializing in anxiety, depression, and trauma. Licensed Clinical Social Worker (LCSW) based in Tinton Falls, NJ offering one-on-one therapy, adolescent therapy, couples therapy, coaching, and teletherapy.",
  "url": "https://www.bestmindtherapy.com/",
  "telephone": "(347) 578 1910",
  "email": "greg@bestmindtherapy.com",
  "image": [
    "https://www.bestmindtherapy.com/quality_auto/86cebe_f61bfc8c6fa54ae79e64c5dfaca063b0~mv2.jpeg",
    "https://www.bestmindtherapy.com/quality_auto/031-1JCGMoWq9e4.jpeg"
  ],
  "logo": "https://www.bestmindtherapy.com/quality_auto/86cebe_f61bfc8c6fa54ae79e64c5dfaca063b0~mv2.jpeg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Tinton Falls",
    "addressRegion": "NJ",
    "postalCode": "07724",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "Place",
      "name": "Tinton Falls, NJ"
    },
    {
      "@type": "Place",
      "name": "Toms River, NJ"
    },
    {
      "@type": "Place",
      "name": "Monmouth County, NJ"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Greg Caiafa"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://www.bestmindtherapy.com/"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Therapy & Coaching Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "One on One Therapy Intake",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "One on One Therapy Intake",
            "description": "Initial therapy session. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "One on One Therapy Session",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "One on One Therapy Session",
            "description": "Standard session for established clients. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "Couple's Therapy Intake",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Couple's Therapy Intake",
            "description": "Initial couples therapy session to identify challenges and goals. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "Couple's Therapy Session",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Couple's Therapy Session",
            "description": "Therapy session for couples. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "Adolescent Therapy Intake",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "One on One Therapy Intake (adolescent)",
            "description": "Initial adolescent therapy session. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "Adolescent Therapy Session",
        "itemListElement": {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "One on One Therapy Session (adolescent)",
            "description": "Adolescent therapy session. 55 min."
          },
          "price": "175.00",
          "priceCurrency": "USD",
          "eligibleRegion": "NJ",
          "url": "https://www.bestmindtherapy.com/services"
        }
      },
      {
        "@type": "OfferCatalog",
        "name": "Anxiety Support Group",
        "itemListElement": {
          "@type": "Service",
          "name": "Anxiety Support Group",
          "description": "Monthly anxiety support group held every 2nd Thursday of the month. Reach out via email for more information and to join."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
