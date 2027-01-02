// YOLO MATKA — Notifications, Popups & Final UI Helpers
(function () {
  const NOTIF_PREF_KEY = "yolo_push_notif_enabled_v53";

  function isPushNotificationsEnabled() {
    try {
      const raw = localStorage.getItem(NOTIF_PREF_KEY);
      return raw === null ? true : raw === "true";
    } catch (_) {
      return true;
    }
  }
  window.isPushNotificationsEnabled = isPushNotificationsEnabled;

  function playNotificationTune() {
    if (!isPushNotificationsEnabled()) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [659.25, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.11;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.26);
      });
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 900);
    } catch (_) {}
  }
  window.playNotificationTune = playNotificationTune;

  window.togglePushNotificationsEnabled = function () {
    try {
      const next = !isPushNotificationsEnabled();
      localStorage.setItem(NOTIF_PREF_KEY, String(next));
      if (typeof renderDrawer === "function") renderDrawer();
      if (typeof showToast === "function") {
        showToast(next ? "Notifications ON" : "Notifications OFF");
      }
    } catch (_) {}
  };

  window.showBetSubmittedPopup = function (market, game, totalPts, count) {
    if (typeof openModal !== "function") return;
    openModal(`
      <div class="v59-pop-wrap">
        <div class="v59-pop-icon-circle">✓</div>
        <div class="v59-pop-title">Bet Submitted</div>
        <div class="v59-pop-sub">Bid placed &amp; wallet updated</div>
        <div class="v59-pop-detail-box">
          <div class="v59-pop-row"><span>Market</span><b>${escapeHtml(market || "YOLO MATKA")}</b></div>
          <div class="v59-pop-row"><span>Game</span><b>${escapeHtml(game || "-")}</b></div>
          <div class="v59-pop-row"><span>Total Bids</span><b>${Number(count || 0)}</b></div>
          <div class="v59-pop-row"><span>Total Amount</span><b>₹${Number(totalPts || 0).toFixed(2)}</b></div>
        </div>
        <button type="button" class="v59-pop-btn is-green" onclick="closeModal()">OK</button>
      </div>
    `);
  };
})();
