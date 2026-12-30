/*!
 * www-insecables1 : espaces insecables a l'affichage (30/12/2026)
 *
 * Remplace, dans le texte affiche seulement, l'espace simple par une espace
 * insecable (U+00A0) :
 *   - avant : ; ? ! » % € $
 *   - apres «
 *   - entre les groupes de trois chiffres (1 530)
 *   - entre un nombre et millions, milliards, euros, dollars, francs,
 *     bahts, dinars, dirhams, CHF, EUR
 *
 * Le contenu du CMS n'est pas modifie. Aucun element n'est cree, deplace ou
 * supprime. Ne touche ni aux SVG, ni aux scripts, ni aux champs de formulaire.
 * L'observateur traite aussi les cartes ajoutees apres coup sur /blog.
 */
(function () {
  if (/^\/en(\/|$)/.test(location.pathname)) return;
  var NB = '\u00a0';
  var SAUF = 'script,style,noscript,svg,textarea,input,select,code,pre,[contenteditable],[lang^="en"]:not(html)';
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
  }
  function passe(r) {
    if (r.nodeType === 3) return noeud(r);
    if (r.nodeType !== 1) return;
    var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) noeud(n);
  }
  function demarre() {
    passe(document.body);
    new MutationObserver(function (l) {
      l.forEach(function (m) { m.addedNodes.forEach(passe); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
})();
