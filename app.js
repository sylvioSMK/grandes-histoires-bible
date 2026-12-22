/* =========================================================
   Les Grandes Histoires de la Bible — logique de l’application
   Lecture → méditation → quiz → validation → histoire suivante
   ========================================================= */
(function () {
  "use strict";

  var CLE_STOCKAGE = "grandes-histoires-bible-v1";
  var SEUIL_REUSSITE = 3; // 3 bonnes réponses sur 4

  /* ---------- Icônes SVG ---------- */
  var ICONES = {
    livre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5A2.5 2.5 0 0 1 22 22V5.5Z"/></svg>',
    livreOuvert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 4.8 7.5 4.2 4 4.5v14c3.5-.3 6 .3 8 2 2-1.7 4.5-2.3 8-2v-14c-3.5-.3-6 .3-8 2Z"/><path d="M12 6.5v14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    cadenas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    flecheGauche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    flecheDroite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    etoile: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.6 2.7 5.9 6.4.7-4.8 4.3 1.3 6.3L12 16.6l-5.6 3.2 1.3-6.3L2.9 9.2l6.4-.7L12 2.6Z"/></svg>',
    coeur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.3 11c-1.8 4.4-9.3 9-9.3 9Z"/></svg>',
    plume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-6 .5-11 4-14 11l-2 5 5-2c7-3 10.5-8 11-14Z"/><path d="M5 19 14 10"/></svg>',
    ampoule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4A6.5 6.5 0 0 0 12 3Z"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9a3 3 0 1 1 4.6 2.5c-.9.6-1.6 1.2-1.6 2.5"/><circle cx="12" cy="18" r="0.6" fill="currentColor"/><rect x="3" y="3" width="18" height="18" rx="5"/></svg>',
    rejouer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12a8.5 8.5 0 0 1 14.7-5.8L21 9"/><path d="M21 3.5V9h-5.5"/><path d="M20.5 12a8.5 8.5 0 0 1-14.7 5.8L3 15"/><path d="M3 20.5V15h5.5"/></svg>',
    croix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    corbeille: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="m6.5 7 .9 12.5h9.2L17.5 7"/></svg>',
    soleil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>',
    croixBible: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M7 8h10"/></svg>',
    drapeau: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 5c4-2.2 6.5 1.6 10-.2v8.4c-3.5 1.8-6-2-10 .2"/></svg>'
  };

  function icone(nom) { return ICONES[nom] || ""; }

  /* ---------- Données ---------- */
  var SECTIONS_AT = [
    { min: 1, max: 10, titre: "Les origines" },
    { min: 11, max: 32, titre: "Les débuts d’Israël, les rois et les prophètes" }
  ];
  var SECTIONS_NT = [
    { min: 1, max: 12, titre: "La vie et l’enseignement de Jésus" },
    { min: 13, max: 24, titre: "La Passion, l’Église et l’espérance" }
  ];

  function construireHistoires() {
    var liste = [];
    (window.AT || []).forEach(function (h) {
      liste.push({
        id: "at-" + h.n, part: "at", partNom: "Ancien Testament", numPartie: h.n,
        titre: h.t, refs: h.r, resume: h.s, quiz: h.q
      });
    });
    (window.NT || []).forEach(function (h) {
      liste.push({
        id: "nt-" + h.n, part: "nt", partNom: "Nouveau Testament", numPartie: h.n,
        titre: h.t, refs: h.r, resume: h.s, quiz: h.q
      });
    });
    liste.forEach(function (h, i) { h.index = i; h.numero = i + 1; });
    return liste;
  }

  var HISTOIRES = construireHistoires();
  var TOTAL = HISTOIRES.length;

  function groupesDe(part) {
    var sections = part === "at" ? SECTIONS_AT : SECTIONS_NT;
    var specifiques = HISTOIRES.filter(function (h) { return h.part === part; });
    return sections.map(function (s) {
      return {
        titre: s.titre,
        histoires: specifiques.filter(function (h) { return h.numPartie >= s.min && h.numPartie <= s.max; })
      };
    }).filter(function (g) { return g.histoires.length > 0; });
  }

  /* ---------- État local ---------- */
  var etat = chargerEtat();

  function etatVide() { return { histoires: {} }; }

  function chargerEtat() {
    try {
      var brut = localStorage.getItem(CLE_STOCKAGE);
      if (!brut) return etatVide();
      var lu = JSON.parse(brut);
      if (!lu || typeof lu !== "object" || typeof lu.histoires !== "object") return etatVide();
      return lu;
    } catch (e) {
      return etatVide();
    }
  }

  function sauvegarder() {
    try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(etat)); } catch (e) { /* stockage indisponible */ }
  }

  function donneesHistoire(id) {
    if (!etat.histoires[id]) etat.histoires[id] = {};
    return etat.histoires[id];
  }

  function lireHistoire(id) { return etat.histoires[id] || {}; }
  function lue(id) { return !!lireHistoire(id).lu; }
  function validee(id) { return !!lireHistoire(id).validee; }

  function nbValidees(part) {
    return HISTOIRES.filter(function (h) { return (!part || h.part === part) && validee(h.id); }).length;
  }

  function totalPart(part) {
    return HISTOIRES.filter(function (h) { return h.part === part; }).length;
  }

  function estDebloquee(h) {
    if (h.index === 0) return true;
    return validee(HISTOIRES[h.index - 1].id);
  }

  function histoireCourante() {
    for (var i = 0; i < HISTOIRES.length; i++) {
      if (!validee(HISTOIRES[i].id)) return HISTOIRES[i];
    }
    return null;
  }

  /* ---------- Utilitaires ---------- */
  function esc(texte) {
    return String(texte == null ? "" : texte)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  var app = document.getElementById("app");
  var toastEl = document.getElementById("toast");
  var confettisEl = document.getElementById("confettis");
  var minuteurToast = null;

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    clearTimeout(minuteurToast);
    minuteurToast = setTimeout(function () { toastEl.classList.remove("visible"); }, 2800);
  }

  function confettis() {
    var couleurs = ["#2563eb", "#5b9bf8", "#1d4ed8", "#22c55e", "#fbbf24", "#818cf8", "#38bdf8"];
    for (var i = 0; i < 70; i++) {
      var c = document.createElement("span");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = couleurs[i % couleurs.length];
      c.style.setProperty("--derive", (Math.random() * 240 - 120) + "px");
      c.style.setProperty("--rotation", (Math.random() * 900 - 450) + "deg");
      c.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
      c.style.animationDelay = (Math.random() * 0.5) + "s";
      c.style.width = (6 + Math.random() * 6) + "px";
      c.style.height = (10 + Math.random() * 8) + "px";
      confettisEl.appendChild(c);
      (function (el) { setTimeout(function () { el.remove(); }, 5000); })(c);
    }
  }

  /* ---------- Navigation ---------- */
  var vue = { nom: "accueil", histoireId: null };
  var quiz = null;
  var dernierDefilement = 0;

  function allerAccueil(versHistoire) {
    vue = { nom: "accueil", histoireId: null };
    quiz = null;
    rendre();
    if (versHistoire) {
      var carte = document.querySelector('[data-histoire="' + versHistoire + '"]');
      if (carte) {
        setTimeout(function () { carte.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function ouvrirHistoire(id) {
    var h = HISTOIRES.find(function (x) { return x.id === id; });
    if (!h) return;
    if (!estDebloquee(h)) {
      var precedente = HISTOIRES[h.index - 1];
      toast("Terminez d’abord l’histoire " + precedente.numero + " : " + precedente.titre + ".");
      var carte = document.querySelector('[data-histoire="' + id + '"]');
      if (carte) {
        carte.classList.remove("secousse");
        void carte.offsetWidth;
        carte.classList.add("secousse");
      }
      return;
    }
    dernierDefilement = window.scrollY;
    vue = { nom: "histoire", histoireId: id };
    quiz = null;
    rendre();
    window.scrollTo(0, 0);
  }

  function lancerQuiz(id) {
    var h = HISTOIRES.find(function (x) { return x.id === id; });
    if (!h) return;
    vue = { nom: "quiz", histoireId: id };
    quiz = { index: 0, choix: null, valide: false, reponses: [], termine: false, reussi: false, score: 0 };
    rendre();
    window.scrollTo(0, 0);
  }

  /* ---------- Rendu : accueil ---------- */
  function rendreAccueil() {
    var faits = nbValidees();
    var pourcentage = TOTAL ? Math.round((faits / TOTAL) * 100) : 0;
    var courante = histoireCourante();
    var termine = !courante;

    var r = 54;
    var circonference = 2 * Math.PI * r;
    var decalage = circonference * (1 - pourcentage / 100);

    var html = "";
    html += '<header class="entete">';
    html += '  <div class="logo" aria-hidden="true">' + icone("livreOuvert") + '</div>';
    html += '  <div class="entete-texte"><h1>Les Grandes Histoires de la Bible</h1><p>Un parcours simple à travers l’Ancien et le Nouveau Testament</p></div>';
    html += '  <span class="puce-version">' + TOTAL + ' récits</span>';
    html += '</header>';

    html += '<section class="carte hero apparait" aria-label="Votre progression">';
    html += '  <div class="anneau" role="img" aria-label="' + pourcentage + '% du parcours validé">';
    html += '    <svg viewBox="0 0 130 130"><defs><linearGradient id="degradeAnneau" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5b9bf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>';
    html += '      <circle class="anneau-fond" cx="65" cy="65" r="' + r + '"/>';
    html += '      <circle class="anneau-valeur" cx="65" cy="65" r="' + r + '" stroke-dasharray="' + circonference.toFixed(2) + '" stroke-dashoffset="' + decalage.toFixed(2) + '"/>';
    html += '    </svg>';
    html += '    <div class="anneau-texte"><strong>' + pourcentage + '%</strong><span>parcouru</span></div>';
    html += '  </div>';
    html += '  <div class="hero-corps">';
    if (termine) {
      html += '    <span class="badge-parcours termine">' + icone("drapeau") + ' Parcours terminé</span>';
      html += '    <h2>Vous avez validé les ' + TOTAL + ' histoires !</h2>';
      html += '    <p>Prenez le temps de relire vos notes et de revenir sur les récits qui vous ont le plus marqué.</p>';
      html += '    <div class="hero-actions"><button class="btn btn-primaire" data-action="revoir-histoire" data-id="' + HISTOIRES[0].id + '">Revoir les histoires</button></div>';
    } else {
      html += '    <span class="badge-parcours">' + icone("etoile") + ' ' + faits + ' histoire' + (faits > 1 ? "s" : "") + ' validée' + (faits > 1 ? "s" : "") + ' sur ' + TOTAL + '</span>';
      html += '    <h2>Prochaine étape : ' + esc(courante.titre) + '</h2>';
      html += '    <p>Lisez le passage, méditez-le, puis validez le quiz pour débloquer l’histoire suivante.</p>';
      html += '    <div class="hero-actions"><button class="btn btn-primaire" data-action="ouvrir-histoire" data-id="' + courante.id + '">' + icone("livreOuvert") + ' Continuer l’histoire ' + courante.numero + '</button></div>';
    }
    html += '  </div>';
    html += '</section>';

    // Progression par partie
    html += '<section class="parties" aria-label="Progression par partie">';
    html += cartePartie("at", "Ancien Testament", "icone-at", icone("livre"));
    html += cartePartie("nt", "Nouveau Testament", "icone-nt", icone("croixBible"));
    html += '</section>';

    // Listes
    ["at", "nt"].forEach(function (part) {
      var groupes = groupesDe(part);
      html += '<div class="groupe">';
      html += '  <h2 class="groupe-titre">' + (part === "at" ? "Partie I — Ancien Testament" : "Partie II — Nouveau Testament") + '</h2>';
      groupes.forEach(function (g) {
        html += '  <div class="sous-groupe" style="margin-bottom:20px">';
        html += '    <h3 class="groupe-titre">' + esc(g.titre) + '</h3>';
        html += '    <div class="liste">';
        g.histoires.forEach(function (h) { html += carteHistoire(h); });
        html += '    </div>';
        html += '  </div>';
      });
      html += '</div>';
    });

    // Pied de page
    html += '<footer class="pied-page">';
    html += '  <span class="citation">« Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Psaume 119:105</span>';
    if (faits > 0) {
      html += '  <button class="btn btn-petit btn-danger" data-action="reinitialiser">' + icone("corbeille") + ' Réinitialiser ma progression</button>';
    }
    html += '</footer>';

    app.innerHTML = html;
  }

  function cartePartie(part, titre, classeIcone, svg) {
    var faits = nbValidees(part);
    var total = totalPart(part);
    var pct = total ? Math.round((faits / total) * 100) : 0;
    var html = '<div class="carte carte-partie">';
    html += '  <div class="haut"><span class="icone-partie ' + classeIcone + '">' + svg + '</span><h3>' + titre + '</h3><span class="compte">' + faits + '/' + total + '</span></div>';
    html += '  <div class="barre" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + titre + '"><span style="width:' + pct + '%"></span></div>';
    html += '  <p class="sous">' + (pct === 100 ? "Partie terminée, bravo !" : pct + "% de cette partie validée") + '</p>';
    html += '</div>';
    return html;
  }

  function carteHistoire(h) {
    var ok = validee(h.id);
    var ouverte = estDebloquee(h);
    var courante = !ok && ouverte;
    var donnees = lireHistoire(h.id);
    var classes = "carte-histoire";
    if (ok) classes += " etat-validee";
    else if (courante) classes += " etat-courante";
    else if (!ouverte) classes += " etat-verrouillee";

    var html = '<button class="' + classes + '" data-histoire="' + h.id + '" data-action="ouvrir-histoire" data-id="' + h.id + '" aria-label="Histoire ' + h.numero + ' : ' + esc(h.titre) + (ok ? " (validée)" : (!ouverte ? " (verrouillée)" : " (à faire)")) + '">';
    html += '  <span class="num" aria-hidden="true">' + (ok ? icone("check") : (ouverte ? String(h.numPartie).padStart(2, "0") : icone("cadenas"))) + '</span>';
    html += '  <span class="infos">';
    html += '    <span class="titre">' + esc(h.titre) + '</span>';
    html += '    <span class="pied">';
    html += '      <span class="refs">' + icone("livre") + esc(h.refs) + '</span>';
    if (ok) {
      html += '      <span class="pastille pastille-validee">' + icone("check") + ' Validée' + (typeof donnees.meilleurScore === "number" ? " · " + donnees.meilleurScore + "/" + h.quiz.length : "") + '</span>';
    } else if (courante) {
      html += '      <span class="pastille pastille-en-cours">' + icone("etoile") + ' À faire maintenant</span>';
    } else if (!ouverte) {
      html += '      <span class="pastille pastille-verrou">' + icone("cadenas") + ' Verrouillée</span>';
    }
    if (donnees.note && donnees.note.trim()) {
      html += '      <span class="pastille pastille-note">' + icone("plume") + ' Note</span>';
    }
    html += '    </span>';
    html += '  </span>';
    html += '  <span class="marque" aria-hidden="true">' + (ok ? icone("check") : (!ouverte ? icone("cadenas") : icone("chevron"))) + '</span>';
    html += '</button>';
    return html;
  }

  /* ---------- Rendu : histoire ---------- */
  function rendreHistoire() {
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    if (!h) { allerAccueil(); return; }
    if (!estDebloquee(h)) { allerAccueil(); return; }

    var donnees = lireHistoire(h.id);
    var ok = validee(h.id);
    var lu = lue(h.id);
    var suivante = HISTOIRES[h.index + 1] || null;
    var refsListe = h.refs.split(";").map(function (x) { return x.trim(); }).filter(Boolean);

    var html = "";
    html += '<button class="lien-retour" data-action="retour-accueil">' + icone("flecheGauche") + ' Toutes les histoires</button>';

    html += '<section class="histoire-entete apparait">';
    html += '  <p class="surtitre">' + h.partNom + ' · Histoire ' + h.numPartie + ' · Parcours ' + h.numero + '/' + TOTAL + '</p>';
    html += '  <h2>' + esc(h.titre) + '</h2>';
    html += '  <div class="refs-liste" aria-label="Références bibliques">';
    refsListe.forEach(function (ref) { html += '<span class="ref-puce">' + icone("livre") + esc(ref) + '</span>'; });
    html += '  </div>';
    html += '</section>';

    if (ok) {
      html += '<div class="encart-validee apparait" role="status">' + icone("check") + '<div><strong>Histoire validée' + (typeof donnees.meilleurScore === "number" ? " · meilleur score : " + donnees.meilleurScore + "/" + h.quiz.length : "") + '</strong><br>Vous pouvez relire ce récit ou refaire le quiz pour consolider vos acquis.</div></div>';
    }

    html += '<section class="carte-blanche bloc apparait">';
    html += '  <h3 class="bloc-titre">' + icone("livreOuvert") + ' L’essentiel du récit</h3>';
    html += '  <p class="resume">' + esc(h.resume) + '</p>';
    html += '</section>';

    html += '<section class="carte-blanche bloc apparait">';
    html += '  <h3 class="bloc-titre">' + icone("ampoule") + ' Pour méditer</h3>';
    html += '  <div class="meditation-liste">';
    html += '    <div class="meditation-item"><span class="pastille-num">1</span><span>Que se passe-t-il dans cette histoire ?</span></div>';
    html += '    <div class="meditation-item"><span class="pastille-num">2</span><span>Que révèle-t-elle sur Dieu et sur les êtres humains ?</span></div>';
    html += '    <div class="meditation-item"><span class="pastille-num">3</span><span>Quelle leçon puis-je en tirer aujourd’hui ?</span></div>';
    html += '  </div>';
    html += '</section>';

    html += '<section class="carte-blanche bloc apparait">';
    html += '  <h3 class="bloc-titre">' + icone("plume") + ' Ma note personnelle</h3>';
    html += '  <textarea class="note" id="note-histoire" maxlength="2000" placeholder="Écrivez ici ce que cette histoire vous inspire, une prière, une question…" aria-label="Note personnelle">' + esc(donnees.note || "") + '</textarea>';
    html += '  <p class="aide-note">Votre note est enregistrée automatiquement sur cet appareil.</p>';
    html += '</section>';

    if (!ok) {
      html += '<button class="case-lecture' + (lu ? " cochee" : "") + '" data-action="basculer-lecture" aria-pressed="' + (lu ? "true" : "false") + '">';
      html += '  <span class="case">' + icone("check") + '</span>';
      html += '  <span class="texte-case"><strong>J’ai lu le passage biblique</strong><span>' + (lu ? "Lecture terminée — le quiz est débloqué" : "Cochez cette case après votre lecture") + '</span></span>';
      html += '</button>';

      html += '<div class="histoire-actions">';
      html += '  <button class="btn btn-primaire" data-action="ouvrir-quiz" data-id="' + h.id + '"' + (lu ? "" : " disabled") + '>' + icone("quiz") + ' Passer le quiz de validation</button>';
      if (!lu) html += '  <p class="hint-action">Cochez « J’ai lu le passage biblique » pour débloquer le quiz.</p>';
      html += '</div>';
    } else {
      html += '<div class="histoire-actions">';
      html += '  <button class="btn btn-primaire" data-action="ouvrir-quiz" data-id="' + h.id + '">' + icone("rejouer") + ' Refaire le quiz</button>';
      if (suivante) {
        html += '  <button class="btn" data-action="ouvrir-histoire" data-id="' + suivante.id + '">Histoire suivante ' + icone("flecheDroite") + '</button>';
      }
      html += '</div>';
    }

    app.innerHTML = html;

    var zoneNote = document.getElementById("note-histoire");
    if (zoneNote) {
      zoneNote.addEventListener("input", function () {
        donneesHistoire(h.id).note = zoneNote.value;
        sauvegarder();
      });
    }
  }

  /* ---------- Rendu : quiz ---------- */
  function rendreQuiz() {
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    if (!h || !quiz) { allerAccueil(); return; }
    if (!lue(h.id)) { ouvrirHistoire(h.id); return; }

    if (quiz.termine) { rendreResultatQuiz(h); return; }

    var totalQ = h.quiz.length;
    var question = h.quiz[quiz.index];
    var pct = Math.round((quiz.index / totalQ) * 100);
    var lettres = ["A", "B", "C", "D", "E", "F"];

    var html = "";
    html += '<button class="lien-retour" data-action="retour-histoire">' + icone("flecheGauche") + ' Revenir à l’histoire</button>';
    html += '<div class="quiz-entete apparait"><h2>Quiz · ' + esc(h.titre) + '</h2><span class="quiz-compteur">Question ' + (quiz.index + 1) + ' / ' + totalQ + '</span></div>';
    html += '<div class="barre barre-quiz" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progression du quiz"><span style="width:' + pct + '%"></span></div>';

    html += '<section class="carte-blanche question-carte apparait">';
    html += '  <h3 class="intitule">' + esc(question.q) + '</h3>';
    html += '  <div class="options" role="group" aria-label="Réponses possibles">';
    question.o.forEach(function (texte, i) {
      var classes = "option";
      var marque = "";
      if (quiz.valide) {
        if (i === question.a) { classes += " correcte"; marque = icone("check"); }
        else if (i === quiz.choix) { classes += " incorrecte"; marque = icone("croix"); }
        else { classes += " atténuée"; }
      } else if (i === quiz.choix) {
        classes += " selectionnee";
      }
      html += '    <button class="' + classes + '" data-action="choisir-option" data-index="' + i + '"' + (quiz.valide ? " disabled" : "") + ' aria-pressed="' + (i === quiz.choix ? "true" : "false") + '">';
      html += '      <span class="lettre">' + lettres[i] + '</span>';
      html += '      <span class="contenu">' + esc(texte) + '</span>';
      html += '      <span class="marque-reponse">' + marque + '</span>';
      html += '    </button>';
    });
    html += '  </div>';

    if (quiz.valide) {
      var bonne = quiz.choix === question.a;
      html += '  <div class="explication ' + (bonne ? "bonne" : "fausse") + '" role="status">' + (bonne ? icone("check") : icone("ampoule")) + '<div><strong>' + (bonne ? "Bonne réponse !" : "Ce n’est pas la bonne réponse.") + '</strong>' + esc(question.e) + '</div></div>';
    }
    html += '</section>';

    html += '<div class="quiz-pied">';
    if (!quiz.valide) {
      html += '  <button class="btn btn-primaire" data-action="valider-reponse"' + (quiz.choix === null ? " disabled" : "") + '>Valider ma réponse</button>';
      html += '  <span class="hint-action">' + (quiz.choix === null ? "Choisissez une réponse." : "Une seule réponse est attendue.") + '</span>';
    } else {
      var derniere = quiz.index === totalQ - 1;
      html += '  <button class="btn btn-primaire" data-action="question-suivante">' + (derniere ? "Voir mon résultat" : "Question suivante") + ' ' + icone("flecheDroite") + '</button>';
    }
    html += '</div>';

    app.innerHTML = html;
  }

  function rendreResultatQuiz(h) {
    var totalQ = h.quiz.length;
    var score = quiz.score;
    var reussi = quiz.reussi;
    var html = "";

    html += '<section class="carte-blanche resultat apparait">';
    html += '  <div class="resultat-icone ' + (reussi ? "reussi" : "echoue") + '">' + (reussi ? icone("check") : icone("ampoule")) + '</div>';
    if (reussi) {
      html += '  <h2>Histoire validée, bravo !</h2>';
      html += '  <p class="score-ligne">Score : <strong>' + score + '/' + totalQ + '</strong></p>';
      var suivante = HISTOIRES[h.index + 1] || null;
      html += '  <p class="message">' + (suivante ? "L’histoire « " + esc(suivante.titre) + " » est maintenant débloquée." : "Vous avez terminé toutes les histoires de ce parcours. Bravo pour votre persévérance !") + '</p>';
      html += '  <div class="actions">';
      if (suivante) {
        html += '    <button class="btn btn-primaire" data-action="histoire-suivante">Histoire suivante ' + icone("flecheDroite") + '</button>';
      } else {
        html += '    <button class="btn btn-primaire" data-action="retour-accueil">Voir mon parcours</button>';
      }
      html += '    <button class="btn" data-action="retour-histoire">Relire l’histoire</button>';
      html += '  </div>';
    } else {
      html += '  <h2>Presque ! Il faut ' + SEUIL_REUSSITE + ' bonnes réponses sur ' + totalQ + '.</h2>';
      html += '  <p class="score-ligne">Votre score : <strong>' + score + '/' + totalQ + '</strong></p>';
      html += '  <p class="message">Relisez le passage biblique et sa méditation, puis retentez le quiz. L’histoire suivante reste verrouillée tant que ce quiz n’est pas réussi.</p>';
    }

    html += '  <div class="recap-reponses">';
    h.quiz.forEach(function (question, i) {
      var choix = quiz.reponses[i];
      var bon = choix === question.a;
      html += '    <div class="recap-item ' + (bon ? "bon" : "mauvais") + '">' + (bon ? icone("check") : icone("croix")) + '<div><span>Question ' + (i + 1) + ' : ' + esc(question.q) + '</span><small>' + (bon ? "Bonne réponse." : "Bonne réponse : " + esc(question.o[question.a])) + '</small></div></div>';
    });
    html += '  </div>';

    if (!reussi) {
      html += '  <div class="actions">';
      html += '    <button class="btn btn-primaire" data-action="recommencer-quiz">' + icone("rejouer") + ' Réessayer le quiz</button>';
      html += '    <button class="btn" data-action="retour-histoire">Relire l’histoire</button>';
      html += '  </div>';
    }
    html += '</section>';

    app.innerHTML = html;
  }

  /* ---------- Rendu principal ---------- */
  function rendre() {
    if (vue.nom === "accueil") rendreAccueil();
    else if (vue.nom === "histoire") rendreHistoire();
    else if (vue.nom === "quiz") rendreQuiz();
  }

  /* ---------- Actions ---------- */
  function basculerLecture() {
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    if (!h) return;
    var donnees = donneesHistoire(h.id);
    donnees.lu = !donnees.lu;
    sauvegarder();
    rendre();
    if (donnees.lu) toast("Lecture cochée. Vous pouvez passer au quiz.");
  }

  function choisirOption(index) {
    if (!quiz || quiz.valide) return;
    quiz.choix = index;
    rendreQuiz();
  }

  function validerReponse() {
    if (!quiz || quiz.valide || quiz.choix === null) return;
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    var question = h.quiz[quiz.index];
    quiz.valide = true;
    quiz.reponses[quiz.index] = quiz.choix;
    rendreQuiz();
    var expl = document.querySelector(".explication");
    if (expl) setTimeout(function () { expl.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 50);
  }

  function questionSuivante() {
    if (!quiz || !quiz.valide) return;
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    if (quiz.index < h.quiz.length - 1) {
      quiz.index += 1;
      quiz.choix = null;
      quiz.valide = false;
      rendreQuiz();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Fin du quiz : calcul du score
    var score = 0;
    h.quiz.forEach(function (question, i) { if (quiz.reponses[i] === question.a) score += 1; });
    quiz.score = score;
    quiz.reussi = score >= SEUIL_REUSSITE;
    quiz.termine = true;

    var donnees = donneesHistoire(h.id);
    if (quiz.reussi) {
      donnees.lu = true;
      donnees.validee = true;
      donnees.meilleurScore = Math.max(donnees.meilleurScore || 0, score);
      if (!donnees.dateValidation) donnees.dateValidation = new Date().toISOString();
      sauvegarder();
      confettis();
    }
    rendreQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function recommencerQuiz() {
    if (!quiz) return;
    quiz = { index: 0, choix: null, valide: false, reponses: [], termine: false, reussi: false, score: 0 };
    rendreQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reinitialiser() {
    if (!window.confirm("Effacer toute votre progression (histoires validées, notes, scores) ? Cette action est définitive.")) return;
    etat = etatVide();
    sauvegarder();
    quiz = null;
    vue = { nom: "accueil", histoireId: null };
    rendre();
    window.scrollTo(0, 0);
    toast("Progression réinitialisée. Bon nouveau parcours !");
  }

  /* ---------- Écoute des clics ---------- */
  app.addEventListener("click", function (evenement) {
    var cible = evenement.target.closest("[data-action]");
    if (!cible || !app.contains(cible)) return;
    if (cible.disabled) return;
    var action = cible.getAttribute("data-action");

    switch (action) {
      case "ouvrir-histoire":
        ouvrirHistoire(cible.getAttribute("data-id"));
        break;
      case "revoir-histoire":
        ouvrirHistoire(cible.getAttribute("data-id"));
        break;
      case "retour-accueil":
        allerAccueil(vue.histoireId || null);
        break;
      case "retour-histoire":
        if (vue.histoireId) {
          vue = { nom: "histoire", histoireId: vue.histoireId };
          quiz = null;
          rendre();
          window.scrollTo(0, 0);
        } else {
          allerAccueil();
        }
        break;
      case "basculer-lecture":
        basculerLecture();
        break;
      case "ouvrir-quiz":
        lancerQuiz(cible.getAttribute("data-id"));
        break;
      case "choisir-option":
        choisirOption(parseInt(cible.getAttribute("data-index"), 10));
        break;
      case "valider-reponse":
        validerReponse();
        break;
      case "question-suivante":
        questionSuivante();
        break;
      case "recommencer-quiz":
        recommencerQuiz();
        break;
      case "histoire-suivante": {
        var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
        var suivante = h ? HISTOIRES[h.index + 1] : null;
        if (suivante && estDebloquee(suivante)) ouvrirHistoire(suivante.id);
        else allerAccueil();
        break;
      }
      case "reinitialiser":
        reinitialiser();
        break;
    }
  });

  // Accessibilité : touches 1-4 / A-D pour choisir une option dans le quiz
  document.addEventListener("keydown", function (evenement) {
    if (vue.nom !== "quiz" || !quiz || quiz.termine || quiz.valide) return;
    var h = HISTOIRES.find(function (x) { return x.id === vue.histoireId; });
    if (!h) return;
    var question = h.quiz[quiz.index];
    var nombre = question.o.length;
    var touche = evenement.key.toUpperCase();
    var index = -1;
    if (/^[1-9]$/.test(touche)) index = parseInt(touche, 10) - 1;
    else if (/^[A-F]$/.test(touche)) index = touche.charCodeAt(0) - 65;
    if (index >= 0 && index < nombre) {
      evenement.preventDefault();
      choisirOption(index);
    } else if (evenement.key === "Enter" && quiz.choix !== null) {
      evenement.preventDefault();
      validerReponse();
    }
  });

  /* ---------- Démarrage ---------- */
  if (HISTOIRES.length === 0) {
    app.innerHTML = '<p style="padding:24px;text-align:center">Impossible de charger les histoires.</p>';
    return;
  }
  rendre();
})();
