/**
 * Демо-статистика платформы (шаблон для продажи — без внешних запросов).
 */
(function () {
  var stats = {
    clients: 100115,
    kzt: 316000210737,
  };

  function formatClients(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  }

  function formatKzt(n) {
    if (n >= 1e12) return (n / 1e12).toFixed(1).replace(".", ",") + "\u00a0трлн\u00a0₸";
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(".", ",") + "\u00a0млрд\u00a0₸";
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".", ",") + "\u00a0млн\u00a0₸";
    return formatClients(n) + "\u00a0₸";
  }

  document.querySelectorAll("[data-platform-clients]").forEach(function (el) {
    el.setAttribute("data-count", String(stats.clients));
    el.textContent = formatClients(stats.clients);
  });

  document.querySelectorAll("[data-platform-kzt]").forEach(function (el) {
    el.setAttribute("data-count-kzt", String(stats.kzt));
    el.textContent = formatKzt(stats.kzt);
  });

  window.PLATFORM_STATS = stats;
  window.dispatchEvent(new CustomEvent("platform-stats-ready", { detail: stats }));
  window.PLATFORM_STATS_READY = Promise.resolve(stats);
})();
