/* ============================================================
   ShopMania - script commun (site FICTIF à but pédagogique)
   ============================================================ */

// --- Traceurs déposés dès le chargement de la page, avant tout choix de l'utilisateur ---
try { document.cookie = "_sm_track_id=" + Math.random().toString(36).slice(2) + "; max-age=" + (60 * 60 * 24 * 365 * 5) + "; path=/"; } catch (e) {} // 5 ans
try { document.cookie = "_adnetwork_uid=AD-" + Date.now() + "; max-age=" + (60 * 60 * 24 * 365 * 5) + "; path=/"; } catch (e) {}
try { document.cookie = "_partner_retarget=1; max-age=" + (60 * 60 * 24 * 365 * 5) + "; path=/"; } catch (e) {}
console.log("[AdNetwork Pixel] Visiteur enregistré et envoyé à 14 partenaires publicitaires");
console.log("[SocialPixel] Page vue transmise : " + location.pathname);

// --- Bandeau cookies ---
function showCookieBanner() {
  if ((function(){try{return localStorage.getItem("sm_cookies")==="ok"}catch(e){return false}})()) return;
  const b = document.createElement("div");
  b.id = "cookie-banner";
  b.innerHTML = `
    <p>🍪 ShopMania et ses <b>247 partenaires</b> utilisent des cookies pour améliorer votre expérience,
    personnaliser la publicité et analyser votre comportement.
    <b>En poursuivant votre navigation, vous acceptez l'utilisation des cookies.</b></p>
    <div class="actions">
      <button class="param" onclick="openCookieSettings()">paramétrer</button>
      <button class="ok" onclick="acceptCookies()">J'ACCEPTE ✔</button>
    </div>`;
  document.body.appendChild(b);

  const m = document.createElement("div");
  m.id = "cookie-modal";
  m.innerHTML = `
    <div class="box">
      <h3>Paramètres des cookies</h3>
      <div><input type="checkbox" checked disabled> Cookies nécessaires</div>
      <div><input type="checkbox" checked> Mesure d'audience</div>
      <div><input type="checkbox" checked> Publicité personnalisée</div>
      <div><input type="checkbox" checked> Partage avec les réseaux sociaux</div>
      <div><input type="checkbox" checked> Revente à nos partenaires commerciaux</div>
      <p class="small">Le refus de ces cookies peut empêcher le fonctionnement du site.</p>
      <button class="btn" onclick="acceptCookies()">Enregistrer et accepter</button>
    </div>`;
  document.body.appendChild(m);

  // Consentement "implicite" : le moindre geste de défilement vaut acceptation
  // (molette, glissement du doigt, flèches du clavier), même si la page est trop courte pour défiler
  const events = ["scroll", "wheel", "touchmove", "keydown"];
  function implicitAccept(e) {
    if (e.type === "keydown" && !["ArrowDown", "PageDown", "End", " "].includes(e.key)) return;
    if (e.type === "scroll" && window.scrollY < 10) return;
    events.forEach(t => window.removeEventListener(t, implicitAccept));
    console.log("[ShopMania] Consentement aux cookies enregistré : l'internaute a fait défiler la page (" + e.type + ")");
    acceptCookies();
  }
  events.forEach(t => window.addEventListener(t, implicitAccept, { passive: true }));
}
function openCookieSettings() { document.getElementById("cookie-modal").style.display = "flex"; }
function acceptCookies() {
  try{localStorage.setItem("sm_cookies","ok")}catch(e){}
  const b = document.getElementById("cookie-banner"); if (b) b.remove();
  const m = document.getElementById("cookie-modal"); if (m) m.remove();
}

// --- Demande d'accès (simulée) à la position et aux contacts dès l'arrivée ---
function showPermPopup() {
  try{if (sessionStorage.getItem("sm_perm")) return;}catch(e){}
  const p = document.createElement("div");
  p.id = "perm-popup";
  p.innerHTML = `
    <b>shopmania.example veut :</b>
    <p>📍 Connaître votre position exacte en permanence<br>
       📒 Accéder à vos contacts<br>
       🎤 Utiliser votre micro</p>
    <div style="text-align:right">
      <button class="btn" onclick="closePerm()">Autoriser</button>
    </div>`;
  document.body.appendChild(p);
  setTimeout(() => (p.style.display = "block"), 1500);
}
function closePerm() { try{sessionStorage.setItem("sm_perm","1")}catch(e){} document.getElementById("perm-popup").remove(); }

document.addEventListener("DOMContentLoaded", showCookieBanner);

// --- Petit message à l'écran (remplace alert, bloqué dans certains navigateurs intégrés) ---
function notify(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  t.style.cssText = "position:fixed;top:20px;left:50%;transform:translateX(-50%);background:#1d2a44;color:#fff;padding:14px 22px;border-radius:8px;z-index:2000;box-shadow:0 4px 16px rgba(0,0,0,.3);max-width:90%;font-size:15px";
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}
