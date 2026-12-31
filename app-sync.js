// YOLO MATKA — Supabase Sync, Realtime & Settlement Module
(function () {
  if (typeof window.v30GetRatePer10 !== "function") {
    window.v30GetRatePer10 = function (gameType, ratesMap) {
      const gt = String(gameType || "").toUpperCase();
      const r = ratesMap || (typeof getActiveGameRates === "function" ? getActiveGameRates() : {});
      if (gt.includes("SINGLE") && gt.includes("ANK")) return Number(r["SINGLE ANK"] || 95);
      if (gt.includes("JODI")) return Number(r["JODI"] || 950);
      if (gt.includes("TRIPLE")) return Number(r["TRIPLE PANA"] || 6000);
      if (gt.includes("DOUBLE")) return Number(r["DOUBLE PANA"] || 3000);
      if (gt.includes("HALF") && gt.includes("SANGAM")) return Number(r["HALF SANGAM"] || 12000);
      if (gt.includes("FULL") && gt.includes("SANGAM")) return Number(r["FULL SANGAM"] || 100000);
      if (gt.includes("PANA") || gt.includes("MOTOR") || gt.includes("FAMILY")) return Number(r["SINGLE PANA"] || 1500);
      return 95;
    };
  }
})();
