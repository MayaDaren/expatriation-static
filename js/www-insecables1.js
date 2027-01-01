/*!
 * www-insecables1 1.1.0 : espaces insecables et « er » en exposant a l'affichage (30/12/2026, 01/01/2027)
 *
 * Remplace, dans le texte affiche seulement, l'espace simple par une espace
 * insecable (U+00A0) :
 *   - avant : ; ? ! » % € $
 *   - apres «
 *   - entre les groupes de trois chiffres (1 530)
 *   - entre un nombre et millions, milliards, euros, dollars, francs,
 *     bahts, dinars, dirhams, CHF, EUR
 *
 * Depuis la version 1.1.0 : « 1er » et « 1re » s'affichent avec des lettres en
 * exposant, 1<sup class="ord">er</sup>, en minuscules meme dans un titre en
 * capitales. Le texte lu ou copie reste « 1er ».
 *   - mots entiers seulement : ni « 21er », ni une adresse (« au-1er-janvier »)
 *   - texte pose directement dans un element flex ou grid : tout le texte passe
 *     dans un seul span, sinon il serait coupe en morceaux sans espaces
 *
 * Le contenu du CMS n'est pas modifie. Aucun element n'est deplace ou supprime ;
 * seuls ces sup (et ce span) sont ajoutes. Ne touche ni aux SVG, ni aux scripts,
 * ni aux champs de formulaire.
 * L'observateur traite aussi les cartes ajoutees apres coup sur /blog.
 */
(function () {
  if (/^\/en(\/|$)/.test(location.pathname)) return;
  var NB = '\u00a0';
  var SAUF = 'script,style,noscript,svg,textarea,input,select,code,pre,[contenteditable],[lang^="en"]:not(html)';
  var ORD = /(^|[^\wà-ÿÀ-Ÿ\/.,-])1(er|re)(?![\wà-ÿÀ-Ÿ\/]|[-.][\wà-ÿ])/;
  var STYLE = 'sup.ord{font-size:.58em;line-height:0;vertical-align:baseline;position:relative;top:-.52em;text-transform:none;letter-spacing:0;margin-left:.03em}';
  function corrige(t) {
    return t
      .replace(/ (?=[:;?!»%€$])/g, NB)
      .replace(/« /g, '«' + NB)
      .replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + NB)
      .replace(/(\d) (?=(?:millions?|milliards?|euros?|dollars?|francs?|bahts?|dinars?|dirhams?|CHF|EUR)(?![a-zà-ÿ]))/g, '$1' + NB);
  }
  function noeud(n) {
    var p = n.parentElement;
    if (!p || p.closest(SAUF)) return;
    var t = corrige(n.data);
    if (t !== n.data) n.data = t;
    if (ORD.test(t)) exposant(n, p);
  }
  /* Le noeud de texte est coupe apres le « 1 » ; « er » passe dans un sup. Sans effet sur un texte deja traite : « 1 » et « er » n'y sont plus ensemble. */
  function exposant(n, p) {
    var e = p, d = getComputedStyle(e).display, m, s, b;
    while (d === 'contents' && e.parentElement) { e = e.parentElement; d = getComputedStyle(e).display; }
    if (/flex|grid/.test(d)) {
      b = document.createElement('span');
      p.insertBefore(b, n);
      b.appendChild(n);
    }
    while ((m = ORD.exec(n.data))) {
      n = n.splitText(m.index + m[1].length + 1);
      s = document.createElement('sup');
      s.className = 'ord';
      n.parentNode.insertBefore(s, n);
      s.textContent = m[2];
      n.deleteData(0, 2);
    }
  }
  function passe(r) {
    if (r.nodeType === 3) return noeud(r);
    if (r.nodeType !== 1) return;
    var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), l = [], n;
    while ((n = w.nextNode())) l.push(n);
    l.forEach(noeud);
  }
  function demarre() {
    var s = document.createElement('style');
    s.textContent = STYLE;
    document.head.appendChild(s);
    passe(document.body);
    new MutationObserver(function (l) {
      l.forEach(function (m) { m.addedNodes.forEach(passe); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
})();
