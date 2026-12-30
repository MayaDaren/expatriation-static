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
 *   data-v="1.5"    valeur exacte, si elle differe du nombre affiche
 */
(function () {
  'use strict';
  var NB = '\u00a0', FIG = {};
  var un = function (b, s) { return b.querySelector(s); };
  var tous = function (b, s) { return Array.prototype.slice.call(b.querySelectorAll(s)); };
  /* 1294 -> « 1 294 », avec d decimales */
  function nf(x, d) {
    return x.toLocaleString('fr-FR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).replace(/[\s\u202f]/g, NB);
  }
  /* valeur d'un element : data-v, sinon le nombre affiche */
  function val(e) {
    var v = e.hasAttribute('data-v') ? e.getAttribute('data-v') : e.textContent.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace(/[^\d.+-]/g, '');
    if (v === '' || isNaN(v)) throw new Error('valeur illisible : ' + e.textContent);
    return +v;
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

  /* Budget par ville : phrase a completer, position sur une ligne */
  FIG.budget = function (b) {
    var lignes = tous(b, 'tbody tr'), zones = tous(b, 'thead [data-zone]'), ass = tous(b, 'tfoot [data-v]').map(val);
    var rep = tous(b, '.gx-ligne [data-v]').map(val), max = rep[rep.length - 1], salaire = rep[0];
    var D10 = function (x) { return Math.round(x / 10) * 10; };
    var ville = liste(b, 'ville', 'Ville', lignes.map(function (l, i) { return [i, un(l, 'th').textContent]; }), maj);
    var zone = liste(b, 'zone', 'Emplacement', zones.map(function (z) { return [z.cellIndex, z.getAttribute('data-zone')]; }), maj);
    function maj() {
      var c = lignes[ville.value].cells, vie = val(c[1]), loyer = val(c[zone.value]);
      var bas = D10(vie + loyer + ass[0]), haut = D10(vie + loyer + ass[1]), vous = un(b, '.gx-vous');
      ecrit(b, 'total', nf(bas) + ' à ' + nf(haut) + NB + '€');
      ecrit(b, 'vie', nf(vie) + NB + '€');
      ecrit(b, 'loyer', nf(loyer) + NB + '€');
      ecrit(b, 'fois', nf(bas / salaire, 1) + ' à ' + nf(haut / salaire, 1));
      vous.style.setProperty('--a', bas / max * 100 + '%');
      vous.style.setProperty('--l', (haut - bas) / max * 100 + '%');
      lignes.forEach(function (l, i) { [].forEach.call(l.cells, function (t, j) { t.classList.toggle('gx-moi', i === +ville.value && (j < 2 || j === +zone.value)); }); });
    }
    maj();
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
