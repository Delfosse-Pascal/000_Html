/* Menus de Pascal : insère en haut de la page le menu principal, le menu des réseaux et la barre d'outils
   (Musique, Police, Accueil, Clair/Sombre). Inclure ce script juste après <body>, avec menus-pascal.css.
   Les chemins locaux partent du dossier de ce script (base du site) : index.html, musique/index.html. */
(function () {
  "use strict";
  var root = document.documentElement;
  var base = document.currentScript.src.replace(/[^/]*$/, "");
  var home = base + "index.html", music = base + "musique/index.html";
  var F = "https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/";
  var MAIN = [
    ["Menu Rapide", F + "index.html"], ["Aleatoire", F + "sitealeatoire/index.html"],
    ["Mes Bannieres", F + "Les_Bannieres_De_Pascal/index.html"], ["Musique Pascal", F + "La_Musique_Libre/index.html"],
    ["Menu Sociaux", F + "menusociaux/index.html"], ["Mon Arts", F + "Les_Toiles_De_Pascal/index.html"],
    ["Video en ligne", F + "Video_En_Ligne/index.html"], ["Clips Video", F + "clipenligne/index.html"],
    ["Folie De Pascal", F + "De_Folie_De_Pascal/index.html"], ["Illution Optique", F + "300_illusions_Optiques/index.html"]
  ];
  var ICON = {  // icônes de P:\Public Folder\Site_Web\script.js, en local (aucun appel externe)
    Pinterest: '<path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.17-.1-.95-.2-2.4.04-3.44.22-.94 1.4-5.96 1.4-5.96s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 4-.28 1.2.6 2.18 1.79 2.18 2.15 0 3.8-2.27 3.8-5.54 0-2.9-2.08-4.92-5.05-4.92-3.44 0-5.46 2.58-5.46 5.25 0 1.04.4 2.16.9 2.77.1.12.11.22.08.34-.09.37-.29 1.2-.33 1.37-.05.22-.17.27-.4.16-1.5-.7-2.43-2.88-2.43-4.64 0-3.78 2.75-7.25 7.92-7.25 4.16 0 7.39 2.96 7.39 6.92 0 4.13-2.6 7.46-6.22 7.46-1.22 0-2.36-.63-2.75-1.38l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15C9.57 23.8 10.76 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z"/>',
    Flickr: '<circle cx="6.5" cy="12" r="5.5"/><circle cx="17.5" cy="12" r="5.5" opacity=".85"/>',
    Tumblr: '<path d="M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.819v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.156 1.404h-.168z"/>',
    X: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    YouTube: '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>'
  };
  var SOCIAL = [
    ["Pinterest", "https://fr.pinterest.com/pascal509/mes-tableaux-tous-genre/"], ["Flickr", "https://www.flickr.com/photos/delfossepascal"],
    ["Tumblr", "https://www.tumblr.com/lestoilesdepascal"], ["X", "https://x.com/PascalDelfossee"], ["YouTube", "https://www.youtube.com/c/DelfossePascal"]
  ];
  var FONTS = [["Elegante", "'Special Elite',Georgia,serif"], ["Courier", "'Courier New',Courier,monospace"],
    ["Georgia", "Georgia,'Times New Roman',serif"], ["Trebuchet", "'Trebuchet MS',Verdana,sans-serif"], ["Verdana", "Verdana,Geneva,sans-serif"]];

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function ext(label, url, inner) { return '<li><a href="' + url + '" target="_blank" rel="noopener">' + (inner || "") + label + "</a></li>"; }

  if ((get("csstools-theme") || get("theme")) === "light") root.classList.add("light");

  var box = document.createElement("div");
  box.id = "pascal-menus";
  box.innerHTML =
    '<div class="pm-bar pm-main" role="navigation" aria-label="Sites de Pascal"><ul><li><a class="pm-active" href="' + home + '">Accueil</a></li>' +
    MAIN.map(function (m) { return ext(m[0], m[1]); }).join("") + "</ul></div>" +
    '<div class="pm-bar pm-social" role="navigation" aria-label="Réseaux sociaux"><ul>' +
    SOCIAL.map(function (s) { return ext(s[0], s[1], '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[s[0]] + "</svg>"); }).join("") + "</ul></div>" +
    '<div class="pm-bar pm-tools" role="toolbar" aria-label="Outils">' +
    '<button type="button" class="pm-music" data-pm="music">♫ Musique</button>' +
    '<button type="button" data-pm="font">Police</button>' +
    '<a href="' + home + '">⌂ Accueil</a>' +
    '<button type="button" data-pm="theme">☀ Clair</button></div>';
  document.body.prepend(box);

  var fontBtn = box.querySelector('[data-pm="font"]'), themeBtn = box.querySelector('[data-pm="theme"]');
  var fi = parseInt(get("font-idx"), 10) || 0;
  function applyFont(i) {
    fi = ((i % FONTS.length) + FONTS.length) % FONTS.length;
    box.style.setProperty("--pm-font", FONTS[fi][1]);  // police des 3 menus seulement : la page garde la sienne
    fontBtn.textContent = "Police : " + FONTS[fi][0];
  }
  function themeLabel() { themeBtn.textContent = root.classList.contains("light") ? "☾ Sombre" : "☀ Clair"; }
  applyFont(fi);
  themeLabel();
  new MutationObserver(themeLabel).observe(root, { attributes: true, attributeFilter: ["class"] });  // bouton thème du site

  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pm]");
    if (!b) return;
    var a = b.getAttribute("data-pm");
    if (a === "music") window.open(music, "lecteurMusique", "width=480,height=380,scrollbars=yes,resizable=yes");
    if (a === "font") { applyFont(fi + 1); set("font-idx", String(fi)); }
    if (a === "theme") {
      var light = root.classList.toggle("light");
      set("csstools-theme", light ? "light" : "dark");
      set("theme", light ? "light" : "dark");
    }
  });
})();
