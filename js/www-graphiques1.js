/*!
 * www-graphiques1 : graphiques interactifs du blog (30/12/2026)
 *
 * Chaque bloc <div class="gx" data-gx="nom"> contient deja le graphique complet.
 * Le script remplace des mots par des commandes et met a jour la reponse.
 * AUCUNE VALEUR ICI : un chiffre se change dans le HTML de l'article, une seule fois.
 *
 *   data-gx="nom"   figure, voir FIG plus bas
 *   data-c="nom"    mot du texte remplace par une commande
 *   data-s="nom"    mot du texte recalcule par le script
 *   data-villes="Bangkok|649|326|645;..."   valeurs de la figure, une ligne par choix, sur le bloc
 *   data-v="1.5"    valeur exacte, si elle differe du nombre affiche
 */
(function () {
  'use strict';
  var NB = '\u00a0', FIG = {};
  var un = function (b, s) { return b.querySelector(s); };
  var tous = function (b, s) { return Array.prototype.slice.call(b.querySelectorAll(s)); };
  /* 1294 -> « 1 294 » ; d decimales, aucune si le nombre arrondi est entier (3, pas 3,0), sauf fixe : chiffre d'une colonne */
  function nf(x, d, fixe) {
    if (d && !fixe && Number.isInteger(+x.toFixed(d))) d = 0;
    return x.toLocaleString('fr-FR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).replace(/[\s\u202f]/g, NB);
  }
  /* valeur d'un element : data-v, sinon le nombre affiche */
  function val(e) {
    var v = e.hasAttribute('data-v') ? e.getAttribute('data-v') : e.textContent.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace(/[^\d.+-]/g, '');
    if (v === '' || isNaN(v)) throw new Error('valeur illisible : ' + e.textContent);
    return +v;
  }
  /* data-nom="a|1|2;b|3|4" -> [['a','1','2'],['b','3','4']] */
  function table(b, nom) {
    return b.getAttribute('data-' + nom).split(';').map(function (l) { return l.split('|'); });
  }
  function ecrit(b, nom, t) {
    tous(b, '[data-s="' + nom + '"]').forEach(function (e) { if (e.textContent !== t) e.textContent = t; });
  }
  /* une mesure par figure et par page vue, sans le choix du lecteur */
  function mesure(b) {
    if (b.gxVu) return;
    b.gxVu = 1;
    if (typeof window.gtag === 'function') window.gtag('event', 'graphique_utilise', { article: location.pathname.split('/').filter(Boolean).pop(), graphique: b.getAttribute('data-gx') });
  }
  /* mot du texte -> liste de choix ; options = [[valeur, libelle]] */
  function liste(b, nom, titre, options, f) {
    var mot = un(b, '[data-c="' + nom + '"]'), s = document.createElement('select'), large = window.CSS && CSS.supports('field-sizing', 'content');
    s.className = 'gx-choix';
    s.setAttribute('aria-label', titre);
    options.forEach(function (o) {
      s.add(new Option(o[1], o[0], false, o[1] === mot.textContent));
    });
    function taille() {
      if (large) return;
      var t = document.createElement('span');
      t.className = 'gx-choix'; t.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
      t.textContent = s.options[s.selectedIndex].text;
      s.parentNode.appendChild(t); s.style.width = Math.ceil(t.getBoundingClientRect().width) + 'px'; t.remove();
    }
    s.addEventListener('change', function () { taille(); f(); mesure(b); });
    mot.replaceWith(s);
    taille();
    return s;
  }

  /* Budget par ville : phrase a completer, position sur une ligne
     data-villes = ville|vie courante|loyer de la zone 1|loyer de la zone 2 ; data-zones ; data-assurance = basse|haute */
  FIG.budget = function (b) {
    var villes = table(b, 'villes'), zones = table(b, 'zones')[0], ass = table(b, 'assurance')[0].map(Number);
    var rep = tous(b, '.gx-ligne [data-v]').map(val), max = rep[rep.length - 1], salaire = rep[0], vous = un(b, '.gx-vous');
    var D10 = function (x) { return Math.round(x / 10) * 10; };
    var ville = liste(b, 'ville', 'Ville', villes.map(function (v, i) { return [i, v[0]]; }), maj);
    var zone = liste(b, 'zone', 'Emplacement', zones.map(function (z, i) { return [i, z]; }), maj);
    function maj() {
      var v = villes[ville.value], vie = +v[1], loyer = +v[2 + +zone.value];
      var bas = D10(vie + loyer + ass[0]), haut = D10(vie + loyer + ass[1]);
      if (isNaN(bas + haut)) throw new Error('valeur illisible');
      ecrit(b, 'total', nf(bas) + ' à ' + nf(haut) + NB + '€');
      ecrit(b, 'vie', nf(vie) + NB + '€');
      ecrit(b, 'loyer', nf(loyer) + NB + '€');
      ecrit(b, 'fois', nf(bas / salaire, 1) + ' à ' + nf(haut / salaire, 1));
      vous.style.setProperty('--a', bas / max * 100 + '%');
      vous.style.setProperty('--l', (haut - bas) / max * 100 + '%');
    }
    maj();
  };

  /* ---- lot C : frontaliers, retours de Suisse et du Royaume-Uni, installation en Suisse, Liechtenstein ---- */
  var MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
  function premier(n) { return n === 1 ? '1er' : String(n); }
  function jour(d) { return premier(d.getDate()) + NB + MOIS[d.getMonth()] + NB + d.getFullYear(); }
  /* « -15j », « 1m » : le jour de départ n'est pas compté ; un 31 devient le dernier jour du mois */
  function plus(d, r) {
    var n = parseInt(r, 10), a = d.getFullYear(), m = d.getMonth();
    if (/j$/.test(r)) return new Date(a, m, d.getDate() + n);
    return new Date(a, m + n, Math.min(d.getDate(), new Date(a, m + n + 1, 0).getDate()));
  }
  /* mots -> boutons ; f(numéro) ; z : autre groupe que le premier de la figure. Libellé : .gx-q juste avant le groupe, sinon .gx-q, sinon le titre */
  function onglets(b, f, z) {
    z = z || un(b, '.gx-onglets');
    var q = z.previousElementSibling, B;
    if (!q || !q.classList.contains('gx-q')) q = un(b, '.gx-q') || un(b, '.gx-titre');
    q.id = q.id || 'gxq-' + b.getAttribute('data-gx');
    z.setAttribute('role', 'group'); z.setAttribute('aria-labelledby', q.id);
    B = tous(z, 'span').map(function (s, i) {
      var t = document.createElement('button');
      t.type = 'button'; t.innerHTML = s.innerHTML; t.className = s.className;
      t.setAttribute('aria-pressed', s.className === 'on');
      t.addEventListener('click', function () {
        B.forEach(function (x) { x.className = x === t ? 'on' : ''; x.setAttribute('aria-pressed', x === t); });
        f(i); mesure(b);
      });
      s.replaceWith(t); return t;
    });
  }
  /* jour et mois : 24 mois à partir d'aujourd'hui ; l'exemple de l'article (data-exemple) sert de départ s'il n'est pas passé */
  function choixDate(b, f) {
    var a = new Date(), e = b.getAttribute('data-exemple').split('-'), d = new Date(e[0], e[1] - 1, e[2]), L = [], J = [], i, m, j;
    if (d < a) d = new Date(a.getFullYear(), a.getMonth() + 1, 1);
    for (i = 0; i < 24; i++) { m = new Date(a.getFullYear(), a.getMonth() + i, 1); L.push([m.getFullYear() + '-' + m.getMonth(), MOIS[m.getMonth()] + NB + m.getFullYear()]); }
    for (i = 1; i < 32; i++) J.push([i, premier(i)]);
    function lit() {
      var p = m.value.split('-'), max = new Date(p[0], +p[1] + 1, 0).getDate();
      [].forEach.call(j.options, function (o) { o.hidden = o.disabled = +o.value > max; });
      if (+j.value > max) j.value = max;
      return new Date(p[0], p[1], j.value);
    }
    j = liste(b, 'jour', 'Jour', J, f); m = liste(b, 'mois', 'Mois', L, f);
    m.value = d.getFullYear() + '-' + d.getMonth(); j.value = d.getDate();
    return lit;
  }
  function dates(b, d) { tous(b, '[data-d]').forEach(function (e) { e.textContent = jour(plus(d, e.getAttribute('data-d'))); }); }

  /* place gardée : e prend la hauteur de la plus longue des n réponses, la page ne bouge pas */
  function garde(e, n, maj, ici) {
    function place() {
      var h = 0, k = ici(), i;
      e.style.minHeight = '';
      for (i = 0; i < n; i++) { maj(i); h = Math.max(h, e.getBoundingClientRect().height); }
      e.style.minHeight = h + 'px'; maj(k);
    }
    place(); window.addEventListener('resize', place);
  }

  /* Frontaliers : les dates du canton. data-liens = texte|adresse par canton */
  FIG.dates = function (b) {
    var C = ['ge', 'vd', 'ac'], ol = un(b, 'ol'), lien = un(b, '.gx-lien a'), liens = table(b, 'liens'), k = 0, ou = function () { return k; };
    function maj(i) {
      var cle = un(b, '[data-cle="' + C[k = i] + '"]');
      tous(b, '[data-pour]').forEach(function (e) { e.hidden = e.getAttribute('data-pour') !== C[i]; e.classList.remove('gx-tard'); });
      tous(ol, 'li').forEach(function (l) { l.classList.toggle('gx-ici', l === cle); });
      ecrit(b, 'date', un(cle, 'b').textContent + NB + b.getAttribute('data-an'));
      ecrit(b, 'quoi', cle.getAttribute('data-quoi'));
      lien.textContent = liens[i][0]; lien.href = liens[i][1];
    }
    /* le canton choisi n'est pas répété en tête de ligne */
    tous(ol, '.gx-lieu').forEach(function (e) { var t = e.nextSibling; t.data = t.data.charAt(0).toUpperCase() + t.data.slice(1); e.remove(); });
    onglets(b, maj); garde(ol, 3, maj, ou); garde(un(b, '.gx-leg'), 3, maj, ou);
  };
  /* Retour de Suisse : des délais aux dates */
  FIG.retour = function (b) {
    /* « date passée » : les délais seulement, pas le départ ni « à partir du ». « avant le 8 » est passé le 8 */
    function passe(d) {
      var a = new Date(), auj = new Date(a.getFullYear(), a.getMonth(), a.getDate());
      D.forEach(function (e) {
        var pre = un(e.parentNode, 'small').textContent, fin = plus(d, e.getAttribute('data-d')), p = un(e.parentNode, '.gx-passe');
        var oui = pre === 'au plus tard le' ? fin < auj : pre === 'avant le' && fin <= auj;
        e.closest('li').classList.toggle('gx-fini', oui);
        if (oui && !p) { p = document.createElement('small'); p.className = 'gx-passe'; p.textContent = ' date passée'; e.parentNode.appendChild(p); }
        if (!oui && p) p.remove();
      });
    }
    var pr = un(b, '[data-printemps]'), an = un(b, '[data-d="12m"]').closest('li'), D = tous(b, '[data-d]');
    function maj() {
      var d = lit(); dates(b, d); passe(d);
      un(pr, 'b').textContent = 'Printemps' + NB + (d.getFullYear() + 1);
      an.parentNode.insertBefore(pr, d.getMonth() < 3 ? an.nextSibling : an);
      ecrit(b, 'de', D[0].textContent); ecrit(b, 'a', D[D.length - 1].textContent);
    }
    var lit = choixDate(b, maj); maj();
  };
  /* Retour du Royaume-Uni : le pays qui impose. data-cas = réponse|pays|règle */
  FIG.impose = function (b) {
    var cas = table(b, 'cas'), k = 0;
    function maj(i) {
      var p = cas[k = i][1].split(' ');
      ecrit(b, 'pays', cas[i][0]); ecrit(b, 'regle', cas[i][2]);
      tous(b, '.gx-deux span').forEach(function (s) { s.classList.toggle('on', p.indexOf(s.getAttribute('data-pays')) > -1); });
    }
    onglets(b, maj); garde(un(b, '.gx-leg'), cas.length, maj, function () { return k; });
  };
  /* Installation en Suisse : permis et trois délais. data-permis = contrat|permis|règle */
  FIG.permis = function (b) {
    var P = table(b, 'permis');
    function dit(i) { ecrit(b, 'permis', P[i][1]); ecrit(b, 'valable', P[i][2]); }
    function maj() { dit(+c.value); dates(b, lit()); }
    var c = liste(b, 'contrat', 'Durée du contrat', P.map(function (p, i) { return [i, p[0]]; }), maj), lit = choixDate(b, maj);
    maj(); garde(un(b, '.gx-leg'), P.length, dit, function () { return +c.value; });
  };
  /* Liechtenstein : la branche sur la ligne des salaires. data-branches = nom|médian ; data-axe = début|fin */
  FIG.branche = function (b) {
    var B = table(b, 'branches'), med = val(tous(b, '.gx-ligne li')[1]), axe = table(b, 'axe')[0], v = un(b, '.gx-vous'), lien = un(b, '.gx-lien a');
    function dit(i) {
      var g = +B[i][1], t = (g - axe[0]) / (axe[1] - axe[0]) * 100;
      if (isNaN(t)) throw new Error('valeur illisible');
      v.style.setProperty('--a', t + '%'); un(v, 'i').style.marginLeft = t < 15 ? '26px' : t > 85 ? '-26px' : '';
      ecrit(b, 'brut', nf(g) + NB + 'CHF'); ecrit(b, 'ecart', nf(Math.abs(g - med)) + NB + 'CHF de ' + (g > med ? 'plus' : 'moins'));
      lien.href = lien.href.replace(/salary=\d+/, 'salary=' + g * 12);
    }
    var s = liste(b, 'branche', 'Branche', B.map(function (x, i) { return [i, x[0]]; }), function () { dit(+s.value); });
    dit(+s.value); garde(un(b, '.gx-leg'), B.length, dit, function () { return +s.value; });
  };

  /* ---- lot A : pays, cent euros, 13e rente, classements, cantons ---- */
  /* curseur avec son libellé ; dit(valeur) donne le texte affiché et lu */
  function curseur(z, titre, min, max, pas, v, dit, f) {
    var l = document.createElement('label'), t = document.createElement('span'), r = document.createElement('b'), c = document.createElement('input');
    l.className = 'gx-curseur'; t.textContent = titre; c.type = 'range';
    c.min = min; c.max = max; c.step = pas; c.value = v;
    function montre() {
      r.textContent = dit(+c.value); c.setAttribute('aria-valuetext', r.textContent);
      c.style.setProperty('--p', (c.value - min) / (max - min) * 100 + '%');
    }
    c.setAttribute('aria-label', titre);
    c.addEventListener('input', function () { montre(); f(); mesure(z.closest('.gx')); });
    l.appendChild(t); l.appendChild(r); l.appendChild(c); z.appendChild(l); montre();
    return c;
  }
  /* le mot « vous » reste dans la figure aux deux bouts de la ligne */
  function situe(v, t) {
    v.style.setProperty('--a', t + '%');
    un(v, 'i').style.marginLeft = t < 8 ? '14px' : t > 92 ? '-14px' : '';
  }

  /* Où vivent les Français : une liste, deux vues. data-g sur chaque ligne ; data-dit = une phrase par vue */
  FIG.pays = function (b) {
    var L = tous(b, '[data-g]'), P = table(b, 'dit')[0], k = 0, c = un(b, '.gx-clair');
    function maj(i) {
      k = i;
      L.forEach(function (l) { l.hidden = l.getAttribute('data-g').indexOf(i + 1) < 0; });
      c.textContent = P[i];
    }
    un(b, '.gx-suite').hidden = true; b.classList.add('gx-pret');
    onglets(b, maj); garde(c, P.length, maj, function () { return k; });
  };

  /* Cent euros : niveau des prix du pays rapporté à celui de la France (data-france). data-ou = pays avec sa préposition */
  FIG.cent = function (b) {
    var fr = +b.getAttribute('data-france'), S = tous(b, '.gx-onglets>span'), a = un(b, '.gx-lien a'), base = b.getAttribute('data-lien');
    var C = S.map(function (s) { return { v: val(un(s, 'b')), ou: s.getAttribute('data-ou'), id: s.getAttribute('data-id'), nom: s.getAttribute('data-nom') }; });
    function points(de, a) {
      var d = '', y, n;
      for (y = Math.floor(de / 20); y * 20 < a; y++) { n = Math.min(20, a - y * 20); d += 'M.5 ' + (y + .5) + 'h' + (n - .99).toFixed(2); }
      return d;
    }
    function maj(i) {
      var c = C[i], x = Math.round(c.v / fr * 100);
      if (isNaN(x)) throw new Error('valeur illisible');
      ecrit(b, 'prix', nf(x) + NB + '€'); ecrit(b, 'ou', c.ou);
      ecrit(b, 'ecart', nf(Math.abs(x - 100)) + NB + '€ de ' + (x > 100 ? 'plus' : 'moins'));
      un(b, '.gx-pris').setAttribute('d', points(0, Math.min(x, 100)));
      un(b, '.gx-sus').setAttribute('d', x > 100 ? points(100, x) : '');
      ecrit(b, 'ville', c.nom); a.href = base + c.id;
    }
    onglets(b, maj);
  };

  /* 13e rente : un douzième des rentes reçues dans l'année. data-rente = la plus basse|la plus haute|pas ; data-an */
  FIG.rente = function (b) {
    var R = table(b, 'rente')[0].map(Number), an = b.getAttribute('data-an'), B = tous(b, '.gx-annee li'), z = un(b, '.gx-reglages');
    var dit = function (n) { return n === 12 ? 'une rente mensuelle entière' : n + ' douzième' + (n > 1 ? 's' : '') + ' d’une rente mensuelle'; };
    z.textContent = '';
    var r = curseur(z, 'Rente mensuelle', R[0], R[1], R[2], R[1], function (v) { return nf(v) + NB + 'francs'; }, maj);
    var m = curseur(z, 'Première rente reçue en', 1, 12, 1, 1, function (v) { return MOIS[v - 1] + NB + an; }, maj);
    function maj() {
      var n = 13 - m.value, x = Math.round(r.value * n / 12);
      if (isNaN(x)) throw new Error('valeur illisible');
      ecrit(b, 'treize', nf(x)); ecrit(b, 'part', dit(n));
      B.forEach(function (l, i) {
        l.style.setProperty('--h', (i < 12 ? r.value : x) / R[1] * 100 + '%');
        l.classList.toggle('gx-vide', i < 12 && i < m.value - 1);
      });
    }
    maj(); garde(un(b, '.gx-leg'), 12, function (i) { ecrit(b, 'part', dit(i + 1)); }, function () { return 12 - m.value; });
  };

  /* Classements : data-r sur chaque ligne = rang par classement, vide hors des dix premiers ; data-dit = phrase|classement comparé */
  FIG.rang = function (b) {
    var ol = un(b, 'ol'), D = table(b, 'dit'), k = 0, leg = un(b, '.gx-leg'), calme = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var L = tous(ol, '[data-r]').map(function (e) { return { e: e, r: e.getAttribute('data-r').split('|').map(Number), n: un(e, 'b'), d: un(e, 'small') }; });
    var mot = function (r) { return r ? (r === 1 ? '1er' : r + 'e') : 'hors top 10'; };
    function phrase(i) { leg.textContent = D[i][0]; }
    function maj(i) {
      var avant = L.map(function (l) { return l.e.hidden ? null : l.e.getBoundingClientRect().top; });
      k = i; phrase(i);
      L.slice().sort(function (x, y) { return (x.r[i] || 99) - (y.r[i] || 99); }).forEach(function (l) {
        l.e.hidden = !l.r[i]; l.n.textContent = l.r[i] || ''; l.d.textContent = mot(l.r[+D[i][1]]);
        ol.appendChild(l.e);
      });
      if (calme || !ol.animate) return;
      L.forEach(function (l, j) {
        if (l.e.hidden) return;
        var y = avant[j] === null ? null : avant[j] - l.e.getBoundingClientRect().top;
        if (y === null) l.e.animate([{ opacity: 0 }, { opacity: 1 }], 450);
        else if (y) l.e.animate([{ transform: 'translateY(' + y + 'px)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,.7,.2,1)' });
      });
    }
    un(ol, '.gx-suite').hidden = true; b.classList.add('gx-pret');
    onglets(b, maj); garde(leg, D.length, phrase, function () { return k; }); maj(0);
  };

  /* Cantons : carte, liste et ligne. Les primes sont lues dans la liste ; data-paliers = seuils des teintes */
  FIG.cantons = function (b) {
    var C = {}, N = [], svg = un(b, '.gx-cantons'), v = un(b, '.gx-vous'), S = b.getAttribute('data-paliers').split('|').map(Number), moy = +b.getAttribute('data-moyenne');
    tous(b, '.gx-liste li').forEach(function (l) {
      var n = un(l, 'span').textContent;
      N.push(n); C[n] = { v: val(un(l, 'b')), a: val(un(l, 'small')), p: un(svg, '[data-n="' + n + '"]') };
      C[n].p.setAttribute('class', 'gx-p' + S.filter(function (s) { return C[n].v >= s; }).length);
    });
    var T = N.map(function (n) { return C[n].v; }), bas = Math.min.apply(0, T), haut = Math.max.apply(0, T);
    var s = liste(b, 'canton', 'Canton', N.map(function (n) { return [n, n]; }), maj);
    function dit(c) {
      var e = Math.round(c.v - moy);
      ecrit(b, 'prime', nf(c.v, 2, true)); ecrit(b, 'ecart', nf(Math.abs(e)) + NB + 'francs de ' + (e > 0 ? 'plus' : 'moins')); ecrit(b, 'avant', nf(c.a, 2) + NB + 'francs');
    }
    function maj() {
      var c = C[s.value], on = un(svg, '.on');
      if (on) on.classList.remove('on');
      c.p.classList.add('on'); svg.appendChild(c.p);
      dit(c); situe(v, (c.v - bas) / (haut - bas) * 100);
    }
    svg.addEventListener('click', function (e) {
      var p = e.target.closest('[data-n]');
      if (p) { s.value = p.getAttribute('data-n'); s.dispatchEvent(new Event('change')); }
    });
    maj(); garde(un(b, '.gx-leg'), N.length, function (i) { dit(C[N[i]]); }, function () { return N.indexOf(s.value); });
  };

  /* ---- lot B : papiers, prestation, visa, achat, population ---- */
  /* Une ou deux questions, une réponse. Toutes les réponses sont dans l'article ; data-k = les choix qui y mènent (« 0-1 1-1 ») */
  function reponses(b) {
    var G = tous(b, '.gx-onglets'), R = tous(b, '.gx-reponses>li'), dit = un(b, '.gx-dit');
    var C = G.map(function (g) { return tous(g, 'span').findIndex(function (s) { return s.className === 'on'; }); });
    function cherche() {
      var k = C.join('-');
      return R.filter(function (r) { return r.getAttribute('data-k').split(' ').indexOf(k) >= 0; })[0];
    }
    if (!cherche()) throw new Error('réponse absente');
    G.forEach(function (g, n) {
      g.previousElementSibling.id = 'gxq-' + b.getAttribute('data-gx') + '-' + n;
      onglets(b, function (i) {
        C[n] = i;
        var r = cherche();
        R.forEach(function (x) { x.classList.toggle('on', x === r); });
        dit.textContent = tous(r, '.gx-rep,dt,dd').map(function (e) { return e.textContent; }).join('. ');
      }, g);
    });
  }
  FIG.papiers = FIG.prestation = FIG.visa = reponses;

  /* Achat : des parts du prix. data-prix = le plus bas|le plus haut|pas|départ ; data-cours = dinars pour un euro ; data-part sur chaque ligne */
  FIG.achat = function (b) {
    var P = table(b, 'prix')[0].map(Number), cours = +b.getAttribute('data-cours'), L = tous(b, '[data-part]'), z = un(b, '.gx-reglages');
    var euros = function (d) { return nf(+(d / cours).toPrecision(3)) + NB + '€'; };
    if (!cours || P.some(isNaN)) throw new Error('valeur illisible');
    z.textContent = '';
    var c = curseur(z, 'Prix du logement', P[0], P[1], P[2], P[3], function (v) { return nf(v) + NB + 'dinars'; }, maj);
    function maj() {
      ecrit(b, 'euros', euros(+c.value));
      L.forEach(function (l) {
        var d = c.value * l.getAttribute('data-part') / 100;
        un(l, 'b').textContent = nf(d) + NB + 'DA'; un(l, 'small').textContent = euros(d);
      });
    }
    maj();
  };

  /* Population par année. data-annees = année|nés ici|nés ailleurs|total, en milliers, parts vides si elles ne sont pas publiées ; data-haut = haut de l'axe.
     Le curseur va d'une année connue à l'autre : la plus proche du doigt, la suivante au clavier */
  FIG.population = function (b) {
    var A = table(b, 'annees'), haut = +b.getAttribute('data-haut'), z = un(b, '.gx-reglages'), P = un(b, '.gx-nes'), an = un(b, '.gx-an');
    var N = A.map(function (l) { return +l[0]; }), bas = N[0], fin = N[N.length - 1], k = N.indexOf(+un(z, 'b').textContent), doigt = false;
    if (k < 0 || !haut || A.some(function (l) { return !+l[3]; })) throw new Error('valeur illisible');
    function unite(m) { return NB + 'million' + (m < 2000 ? '' : 's'); }
    z.textContent = '';
    z.addEventListener('pointerdown', function () { doigt = true; });
    z.addEventListener('change', function () { doigt = false; });
    /* avant l'écouteur du curseur */
    z.addEventListener('input', function (e) {
      var v = +e.target.value, i = N.indexOf(v), d = v - N[k];
      if (i < 0) i = !doigt && Math.abs(d) < 6 ? k + (d > 0 ? 1 : -1) : N.reduce(function (p, n, j) { return Math.abs(n - v) < Math.abs(N[p] - v) ? j : p; }, 0);
      k = Math.max(0, Math.min(N.length - 1, i)); e.target.value = N[k];
    }, true);
    curseur(z, 'Année', bas, fin, 1, N[k], String, maj);
    function maj() {
      var l = A[k], seul = !l[1];
      ecrit(b, 'total', nf(l[3] / 1000, 1, true)); ecrit(b, 'unite', unite(l[3]).slice(1));
      ecrit(b, 'an', 'en ' + l[0] + (seul ? ', total seul' : ''));
      P.style.visibility = seul ? 'hidden' : '';
      if (!seul) { ecrit(b, 'ici', nf(l[1] / 1000, 1, true) + unite(l[1])); ecrit(b, 'hors', nf(l[2] / 1000, 1, true) + unite(l[2])); }
      an.style.setProperty('--a', (l[0] - bas) / (fin - bas) * 100 + '%'); an.style.setProperty('--h', l[3] / haut * 100 + '%');
    }
    maj();
  };

  /* ---- lot D : retours de Belgique, du Canada et du Maroc, États-Unis, Prague ---- */
  /* curseur et situe viennent du lot A, déjà dans main */
  /* réglages d'une figure : data-xxx = libellé|début|fin|pas|départ|unité */
  function reglage(b, nom, f) {
    var R = table(b, nom)[0], n = R.slice(1, 5).map(Number);
    if (n.some(isNaN)) throw new Error('valeur illisible');
    return curseur(un(b, '.gx-reglages'), R[0], n[0], n[1], n[2], n[3], function (v) { return nf(v) + NB + R[5]; }, f);
  }
  /* place gardée pour un curseur : L = valeurs qui donnent les réponses les plus longues ; dit() sans valeur lit le curseur */
  function gardeCurseur(e, L, dit) { garde(e, L.length, function (i) { if (i < 0) dit(); else dit(L[i]); }, function () { return -1; }); }

  /* Belgique : le jour du versement. data-cas = pays|règle|place sur la ligne */
  FIG.capital = function (b) {
    var cas = table(b, 'cas'), v = un(b, '.gx-vous'), k = 0;
    function maj(i) { k = i; ecrit(b, 'pays', cas[i][0]); ecrit(b, 'regle', cas[i][1]); v.style.setProperty('--a', cas[i][2] + '%'); }
    onglets(b, maj); garde(un(b, '.gx-leg'), cas.length, maj, function () { return k; });
  };
  /* États-Unis : la circonscription du lecteur. data-parts = libellé|part, dans l'ordre des barres */
  FIG.district = function (b) {
    var P = table(b, 'parts'), B = tous(b, '.gx-barres li');
    var s = liste(b, 'district', 'Circonscription consulaire', P.map(function (p, i) { return [i, p[0]]; }), maj);
    function maj() {
      B.forEach(function (l, i) { l.classList.toggle('on', i === +s.value); });
      ecrit(b, 'nombre', un(B[s.value], 'b').textContent); ecrit(b, 'part', P[s.value][1]);
    }
    maj();
  };
  /* Prague : net = data-net (part du brut|crédit), jusqu'au seuil ; reste après data-budget ; data-cours ; repères sur la ligne */
  FIG.prague = function (b) {
    var N = table(b, 'net')[0].map(Number), budget = +b.getAttribute('data-budget'), cours = +b.getAttribute('data-cours'), axe = table(b, 'axe')[0].map(Number);
    var Q = tous(b, '.gx-ligne [data-v]').map(val), Z = table(b, 'zones')[0], v = un(b, '.gx-vous'), lien = un(b, '.gx-lien a');
    b.querySelector('.gx-reglages').textContent = '';
    var c = reglage(b, 'brut', function () { dit(); });
    function dit(x) {
      var g = x || +c.value, net = Math.round(g * N[0] / 100 + N[1]), r = net - budget, z = Q.filter(function (q) { return g > q; }).length;
      if (isNaN(net + r)) throw new Error('valeur illisible');
      ecrit(b, 'net', nf(net) + NB + 'CZK'); ecrit(b, 'euros', nf(net / cours) + NB + '€');
      ecrit(b, 'reste', (r < 0 ? 'Il manque ' : 'Il reste ') + nf(Math.abs(r)) + NB + 'CZK ' + (r < 0 ? 'pour' : 'après')); ecrit(b, 'zone', Z[z]);
      situe(v, (g - axe[0]) / (axe[1] - axe[0]) * 100);
      lien.href = lien.href.replace(/salary=\d+/, 'salary=' + g * 12);
    }
    dit(); gardeCurseur(un(b, '.gx-leg'), [35000, 50000, 65000, 100000, 140000], dit);
  };
  /* Canada : la SV suit à partir de data-seuil années. data-reponses = titre|phrase, sous le seuil puis au seuil */
  FIG.sv = function (b) {
    var seuil = +b.getAttribute('data-seuil'), R = table(b, 'reponses'), axe = table(b, 'annees')[0].map(Number), v = un(b, '.gx-vous');
    un(b, '.gx-reglages').textContent = '';
    var c = reglage(b, 'annees', function () { dit(); });
    function dit(x) {
      var a = x || +c.value, r = R[a < seuil ? 0 : 1], m = seuil - a;
      ecrit(b, 'suit', r[0]); ecrit(b, 'regle', r[1].replace('{a}', a).replace('{m}', m + NB + (m > 1 ? 'ans' : 'an')));
      situe(v, (a - axe[1]) / (axe[2] - axe[1]) * 100);
    }
    dit(); gardeCurseur(un(b, '.gx-leg'), [+axe[1], seuil - 1, seuil, +axe[2]], dit);
  };
  /* Maroc : le plus élevé de deux montants. data-taux = % du profit|% du prix ; data-dit = phrase si le profit, le prix l'emporte */
  FIG.vente = function (b) {
    var T = table(b, 'taux')[0].map(Number), D = table(b, 'dit')[0], B = tous(b, '.gx-barres li');
    un(b, '.gx-reglages').textContent = '';
    var x = reglage(b, 'prix', maj), p = reglage(b, 'profit', maj);
    function maj() {
      /* le profit ne dépasse pas le prix */
      if (+p.value > +x.value) { p.value = x.value; p.dispatchEvent(new Event('input')); return; }
      var m = [p.value * T[0] / 100, x.value * T[1] / 100], h = Math.max(m[0], m[1]);
      if (isNaN(h)) throw new Error('valeur illisible');
      B.forEach(function (l, i) { l.style.setProperty('--v', m[i] / h * 100 + '%'); un(l, 'b').textContent = nf(m[i]); l.classList.toggle('on', m[i] === h); });
      ecrit(b, 'impot', nf(h)); ecrit(b, 'regle', D[m[0] === m[1] ? 2 : m[0] > m[1] ? 0 : 1]);
    }
    maj();
  };

  function demarre() {
    tous(document, '.gx[data-gx]').forEach(function (b) {
      var f = FIG[b.getAttribute('data-gx')];
      if (!f || b.gxPret) return;
      b.gxPret = 1;
      /* une erreur laisse le graphique fixe en place */
      try { f(b); } catch (e) { b.classList.add('gx-pret'); if (window.console) console.warn('graphique', b.getAttribute('data-gx'), e); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
})();
