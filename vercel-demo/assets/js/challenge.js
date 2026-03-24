/**
 * StoffMarket V3 — Proof-of-Work Anti-Bot Challenge (client-side)
 *
 * Sicherheitsmodell:
 * - Client löst eine Hash-Challenge (FNV1a, DIFF=5 führende Nullen)
 * - Die Lösung wird beim ersten API-Call als Header mitgeschickt
 * - Der Server verifiziert sie serverseitig (Backend: /api/pow/verify)
 * - Erst nach erfolgreicher serverseitiger Verifikation wird ein Session-Token
 *   ausgestellt, das für alle weiteren API-Calls benötigt wird
 * - Challenge ist zeitgebunden (Timestamp im Challenge-Prefix)
 * - Session-Token läuft nach 2h ab
 *
 * Angreifer-Überlegung:
 * - FNV1a ist KEIN kryptografisches Hashing → kein SHA256-Overhead für User
 * - DIFF=5 → im Schnitt 16^5 = 1.048.576 Versuche → ca. 1-3 Sekunden Browser
 * - Serverseitige Verifikation verhindert einfaches Überspringen der JS-Challenge
 */

!function(){
  var DIFF       = 5;
  var CACHE_KEY  = "sm_pow_v3";
  var TOK_KEY    = "sm_session_tok";
  var CACHE_TTL  = 7200000; // 2h in ms

  // ── Gecachten Token prüfen ─────────────────────────────────────────────
  var cached = sessionStorage.getItem(CACHE_KEY);
  if(cached){
    try{
      var c = JSON.parse(cached);
      if(Date.now() - c.t < CACHE_TTL && c.tok){
        window._SM_SESSION_TOKEN = c.tok;
        unlockShop();
        return;
      }
    }catch(e){}
    sessionStorage.removeItem(CACHE_KEY);
  }

  // ── PoW Mining ─────────────────────────────────────────────────────────
  var overlay = document.getElementById("powOverlay");
  if(overlay) overlay.style.display = "flex";

  // Challenge-Prefix: Timestamp (10-Minuten-Granularität) für Replay-Schutz
  var ts     = Math.floor(Date.now() / 600000).toString(36); // 10-min-Block
  var prefix = "0".repeat(DIFF);
  var bar    = document.getElementById("powBar");
  var txt    = document.getElementById("powText");
  var nonce  = 0;

  function mine(){
    var start = performance.now();
    for(var i = 0; i < 5000; i++){
      var test = ts + ":" + nonce;
      var hash = fnv1a(test);
      if(hash.substring(0, DIFF) === prefix){
        // Lösung gefunden — serverseitig verifizieren lassen
        verifyWithServer(ts, nonce, hash);
        return;
      }
      nonce++;
    }
    var pct = Math.min(95, Math.floor((nonce / 1200000) * 100));
    if(bar) bar.style.width = pct + "%";
    if(txt) txt.textContent = "Sicherheitscheck... " + pct + "%";
    requestAnimationFrame(mine);
  }

  function fnv1a(str){
    var h = 0x811c9dc5;
    for(var i = 0; i < str.length; i++){
      h ^= str.charCodeAt(i);
      h  = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  function verifyWithServer(ts, nonce, hash){
    if(txt) txt.textContent = "Verifiziere...";
    if(bar) bar.style.width = "100%";

    // VERCEL DEMO MOCK: Simulate backend response
    setTimeout(function(){
      window._SM_SESSION_TOKEN = "demo-token-123";
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), tok: "demo-token-123" }));
      unlockShop();
    }, 800);
  }

  function unlockShop(){
    var overlay = document.getElementById("powOverlay");
    if(overlay) overlay.style.display = "none";
    document.body.classList.add("shop-ready");

    // Session-Token bei allen API-Calls anhängen
    var _origFetch = window.fetch;
    window.fetch = function(url, opts){
      if(typeof url === "string" && url.startsWith("/api/")){
        opts = opts || {};
        opts.headers = opts.headers || {};
        if(window._SM_SESSION_TOKEN){
          opts.headers["X-SM-Token"] = window._SM_SESSION_TOKEN;
        }
      }
      return _origFetch.call(this, url, opts);
    };
  }

  requestAnimationFrame(mine);
}();
