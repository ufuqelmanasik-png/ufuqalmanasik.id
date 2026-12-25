/* ================= WebMCP / Web2Agent + PWA Service Worker =================
 * Mendaftarkan alat baca-saja untuk agen AI (navigator.modelContext) memakai data
 * CMS terbaru (fallback ke SEED_CONTENT) serta mendaftarkan Service Worker PWA. */
(function () {
  "use strict";

  function ufuqPublishedContent() {
    try {
      if (window.__ufuqPublicSnapshot && typeof window.__ufuqPublicSnapshot === "object") {
        return window.__ufuqPublicSnapshot;
      }
      if (typeof SEED_CONTENT === "object" && SEED_CONTENT) return SEED_CONTENT;
    } catch (e) {}
    return null;
  }

  function ufuqToolResult(obj) {
    return { content: [{ type: "text", text: JSON.stringify(obj, null, 2) }] };
  }

  function ufuqRegisterWebMcp() {
    var mc = navigator.modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;

    try {
      mc.registerTool({
        name: "get_published_services",
        description:
          "Mengembalikan daftar layanan, paket haji/umroh, promo, jadwal, hotel, kendaraan, rute, dan kontak publik terbaru di situs Ufuq Almanasik. " +
          "Alat hanya-baca, tidak mengubah data dan tidak mengumpulkan data pribadi.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false
        },
        execute: async function () {
          var data = ufuqPublishedContent();
          if (!data) {
            return ufuqToolResult({
              site: "Ufuq Almanasik",
              url: "https://ufuqalmanasik.id/",
              note: "Konten publikasi tidak tersedia pada pemuatan ini."
            });
          }
          return ufuqToolResult({
            site: "Ufuq Almanasik",
            url: "https://ufuqalmanasik.id/",
            services: data.services || [],
            packages: {
              individu: data.individu || [],
              grup: data.grup || []
            },
            promos: data.promos || [],
            schedule: data.schedule || [],
            hotels: data.hotels || [],
            vehicles: data.vehicles || [],
            routes: data.routes || [],
            tours: data.tours || [],
            contact: data.site || null
          });
        }
      });

      mc.registerTool({
        name: "get_faq_and_education",
        description:
          "Mengembalikan daftar pertanyaan umum (FAQ) dan artikel edukasi haji/umroh yang dipublikasikan di situs Ufuq Almanasik. Alat hanya-baca.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false
        },
        execute: async function () {
          var data = ufuqPublishedContent();
          return ufuqToolResult({
            site: "Ufuq Almanasik",
            url: "https://ufuqalmanasik.id/",
            faqs: (data && data.faqs) || [],
            articles: (data && data.articles) || []
          });
        }
      });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ufuqRegisterWebMcp, { once: true });
  } else {
    ufuqRegisterWebMcp();
  }

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () {
      try { navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).then(function (r) { try { r.update(); } catch (e) {} }).catch(function () {}); } catch (e) {}
    }, { once: true });
  }
})();
