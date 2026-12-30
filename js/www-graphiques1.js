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
  /* 1294 -> « 1 294 » ; d decimales, aucune si le nombre arrondi est entier (3, pas 3,0) */
  function nf(x, d) {
    if (d && Number.isInteger(+x.toFixed(d))) d = 0;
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
  /* mots -> boutons ; f(numéro) */
  function onglets(b, f) {
    var z = un(b, '.gx-onglets'), q = un(b, '.gx-q'), B;
    q.id = q.id || 'gxq-' + b.getAttribute('data-gx');
    z.setAttribute('role', 'group'); z.setAttribute('aria-labelledby', q.id);
    B = tous(z, 'span').map(function (s, i) {
      var t = document.createElement('button');
      t.type = 'button'; t.textContent = s.textContent; t.className = s.className;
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

  function demarre() {
    tous(document, '.gx[data-gx]').forEach(function (b) {
      var f = FIG[b.getAttribute('data-gx')];
      if (!f || b.gxPret) return;
      b.gxPret = 1;
      /* une erreur laisse le graphique fixe en place */
      try { f(b); } catch (e) { if (window.console) console.warn('graphique', b.getAttribute('data-gx'), e); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
})();
