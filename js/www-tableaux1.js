/*!
 * www-tableaux1 : tableaux des articles dans le style des graphiques (30/12/2026)
 *
 * Remplace, a l'affichage seulement, le style des tableaux des articles de blog :
 * carte blanche, bandeau bleu pale, reperes en gras, chiffres en Times, logo. Sur telephone, un tableau
 * de texte devient une liste, une ligne apres l'autre, sans defilement lateral.
 * Les graphiques (.gx) prennent le meme fond blanc et un titre en gras.
 * Le contenu du CMS ne change pas : aucun mot n'est ajoute, retire ou modifie
 * (seule exception : le bouton « Voir les N autres lignes » sur telephone).
 * Sans JavaScript, les tableaux restent comme avant.
 * A charger en tete du modele des articles de blog, sans defer.
 */
(function () {
  if (!/^\/blog\/[^/]+/.test(location.pathname) && !window.WWW_TABLEAUX_TEST) return;
  var LOGO = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNTAwIDYyNScgd2lkdGg9JzI1MDAnIGhlaWdodD0nNjI1JyB4bWxuczpjMnBhPSJodHRwOi8vYzJwYS5vcmcvbWFuaWZlc3QiPjxnIGNsYXNzPSd0cmFqLWxvZ28nIHRyYW5zZm9ybT0ndHJhbnNsYXRlKDAgMCkgc2NhbGUoMS4wMDAwMCknPjxwYXRoIGZpbGw9JyMwMDAnIGZpbGwtcnVsZT0nZXZlbm9kZCcgZD0nTTMwNiAwdjg4YTIwOCAyMDggMCAwIDEgMTk0IDEzN2wzMiAxM2EyMzQgMjM0IDAgMCAwLTE5Mi0xNzNsLTI4LTY1ek03NSAzMzBhMjM0IDIzNCAwIDAgMCAxOTYgMTk2bDM0IDc2di05OGEyMDggMjA4IDAgMCAxLTIwMS0xNjJ6TTI4MSAyOTZoOTB2MjdoLTYxdjI1aDU4djI3aC01OHYyN2g2NHYyN2gtOTN6TTQyNCAyOTZoMzZsMjkgNDZsMjctNDZoMzVsLTQyIDYzbDQ3IDcwaC0zNmwtMzItNTNsLTMyIDUzaC0zNWw0Ni03MHpNNjA4IDI5Nmg1MmMzMiAwIDQ4IDE0IDQ4IDQwYzAgMjctMTggNDEtNTEgNDFoLTIwdjUyaC0yOXptMjkgMjV2MzFoMTljMTQgMCAyMS01IDIxLTE2YzAtMTAtNy0xNS0yMi0xNXpNNzkzIDI5NmgyNWw1NyAxMzNoLTMzbC0xMi0yOGgtNTBsLTEyIDI4aC0zMnptMTIgNDBsLTE2IDQwaDMyek04OTYgMjk2aDEwNnYyNmgtMzh2MTA3aC0zMHYtMTA3aC0zOHpNMTA1NCAyOTZoNDljMzYgMCA1MiAxNCA1MiA0MGMwIDE5LTEwIDMzLTI4IDM4bDMzIDU1aC0zNWwtMjgtNTNoLTE0djUzaC0yOXptMjkgMjV2MzBoMTljMTUgMCAyMy01IDIzLTE1YzAtMTEtOC0xNS0yNC0xNXpNMTIxMiAyOTZoMzB2MTMzaC0zMHpNMTM0OSAyOTZoMjVsNTcgMTMzaC0zM2wtMTItMjhoLTUwbC0xMiAyOGgtMzJ6bTEyIDQwbC0xNiA0MGgzMnpNMTQ1MiAyOTZoMTA2djI2aC0zOHYxMDdoLTMwdi0xMDdoLTM4ek0xNjEwIDI5NmgzMHYxMzNoLTMwek0xNjk2IDM2MmE3MiA3MCAwIDEgMSAxNDQgMGE3MiA3MCAwIDEgMS0xNDQgMHptMzEgMGE0MSA0MiAwIDEgMCA4MiAwYTQxIDQyIDAgMSAwLTgyIDB6TTE4OTYgMjk2aDQwbDU3IDkydi05MmgzMHYxMzNoLTM4bC01OS05NHY5NGgtMzB6TTIxNzkgMjk2aDMwdjEzM2gtMzB6TTIyNjUgMzYyYTcyIDcwIDAgMSAxIDE0NCAwYTcyIDcwIDAgMSAxLTE0NCAwem0zMSAwYTQxIDQyIDAgMSAwIDgyIDBhNDEgNDIgMCAxIDAtODIgMHonLz48cGF0aCBmaWxsPScjYWY5NjQ2JyBkPSdNMjcxIDY1YTIzNCAyMzQgMCAwIDAtMTk2IDE5NmwtNzUgMzNoOTdhMjA4IDIwOCAwIDAgMSAxNjEtMjAwek0yMDg0IDQxMmExNyAxNyAwIDEgMCAzNCAwYTE3IDE3IDAgMSAwLTM0IDB6Jy8+PC9nPjwvc3ZnPg==';
  var CSS = '.tx{--ink:#131b2a;--txt:#59606c;--soft:#6f7681;--line:#dedad0;--card:#f8f7f3;--b4:#94abc3;--serif:"Times New Roman",Times,serif;box-sizing:border-box;margin:28px 0;padding:18px 18px 16px;border-radius:18px;background:var(--card);color:var(--ink);font:400 15px/1.5 Arial,Helvetica,sans-serif;text-align:left}.tx *{box-sizing:border-box}.tx.tx table{width:100%;min-width:0;margin:0;border:0;border-collapse:collapse;border-radius:0;box-shadow:none;background:none;font:inherit;color:inherit}.tx.tx th,.tx.tx td{padding:13px 0 13px 18px!important;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:400 15px/1.5 Arial,Helvetica,sans-serif;text-align:left;vertical-align:baseline}.tx.tx th:first-child,.tx.tx td:first-child{padding-left:0!important}.tx.tx thead th{padding-top:4px!important;border-bottom-color:var(--b4);font-size:13.5px;line-height:1.35;color:var(--txt);vertical-align:bottom}.tx.tx tbody tr:last-child td{border-bottom:0}.tx.tx tr{background:none!important}.tx{position:relative}.tx.tx th,.tx.tx td{overflow-wrap:break-word;hyphens:manual}.tx.tx .tx-n{text-align:right}.tx.tx td.tx-n{font:400 18px/1.35 var(--serif);font-variant-numeric:lining-nums tabular-nums}.tx.tx td strong,.tx.tx td b{font:inherit;color:inherit}.tx.tx td a,.tx.tx .tx-pied a{font:inherit;color:var(--ink);border:0;text-decoration:underline 1px var(--b4);text-underline-offset:4px}.tx.tx.tx-liste td:first-child{font:400 18px/1.35 var(--serif)}.tx .tx-voir{display:none}.tx .tx-pied{display:flex;gap:16px;align-items:flex-end;justify-content:space-between;padding:12px 0 0;border-top:1px solid var(--line)}.tx.tx .tx-pied p{margin:0;padding:0;font:400 12.5px/1.45 Arial,Helvetica,sans-serif;color:var(--soft)}.tx.tx .tx-pied img{flex:none;width:92px;height:23px;margin:0 0 0 auto;border-radius:0}@media(min-width:992px){.tx.tx.tx-texte:not(.tx-large) th:first-child{width:20%}.tx.tx.tx-texte:not(.tx-large) th:nth-child(2){width:40%}.tx.tx.tx-texte.tx-auto th:first-child{width:30%}.tx.tx.tx-texte.tx-auto th:nth-child(2){width:auto}}@media(max-width:767px){.tx.tx.tx-court th,.tx.tx.tx-court td{padding-left:12px!important}.tx.tx.tx-court th:first-child,.tx.tx.tx-court td:first-child{padding-left:0!important}.tx.tx.tx-liste thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.tx.tx.tx-liste table,.tx.tx.tx-liste tbody,.tx.tx.tx-liste tr{display:block}.tx.tx.tx-liste tr{padding:14px 0;border-bottom:1px solid var(--line)}.tx.tx.tx-liste tr:last-child{border-bottom:0}.tx.tx.tx-liste td{display:flex;gap:14px;justify-content:space-between;width:auto;padding:4px 0 0!important;border:0;text-align:left}.tx.tx.tx-liste td::before{content:attr(data-t);flex:0 1 auto;font:400 14px/1.45 Arial,Helvetica,sans-serif;color:var(--txt)}.tx.tx.tx-liste td.tx-n{align-items:baseline;white-space:nowrap}.tx.tx.tx-liste td.tx-n::before{white-space:normal}.tx.tx.tx-liste td:first-child{display:block;width:auto;padding:0 0 3px!important;font:400 19px/1.3 var(--serif)}.tx.tx.tx-liste td:first-child::before{content:none}.tx.tx.tx-liste .tx-suite td:first-child{position:absolute;width:1px;height:1px;padding:0!important;overflow:hidden;clip-path:inset(50%)}.tx.tx.tx-liste tr:has(+.tx-suite){border-bottom:0;padding-bottom:4px}.tx.tx.tx-texte td:not(:first-child){display:block;font-size:14px;line-height:1.5;color:var(--txt)}.tx.tx.tx-texte td:not(:first-child)::before{content:attr(data-t) "\\00a0: "}.tx.tx.tx-texte td:nth-child(2){font-size:15px;color:var(--ink)}.tx.tx.tx-texte td.tx-n{font:inherit;text-align:left;white-space:normal}.tx.tx.tx-plie .tx-plus{display:none}.tx .tx-voir{display:block;width:100%;min-height:48px;margin:0;padding:12px 0;border:0;border-top:1px solid var(--line);background:none;color:var(--ink);font:400 15px/1.4 Arial,Helvetica,sans-serif;text-align:left;text-decoration:underline 1px var(--b4);text-underline-offset:5px;cursor:pointer}.tx .tx-voir:focus-visible{outline:2px solid var(--b4);outline-offset:3px;border-radius:4px}}@media(max-width:767px){.tx .tx-long{flex-direction:column;align-items:stretch;gap:10px}.tx.tx .tx-long img{align-self:flex-end}}.tx.tx thead th{font-weight:700;font-size:13px;color:var(--ink)}.tx.tx td:first-child,.tx.tx.tx-liste td:first-child{font:700 15px/1.45 Arial,Helvetica,sans-serif;color:var(--ink)}.tx.tx td.tx-n{font-size:20px;line-height:1.25}.tx.tx.tx-texte td:nth-child(n+3){color:var(--txt);font-size:14px}@media(max-width:767px){.tx.tx.tx-liste td:first-child{font:700 16.5px/1.35 Arial,Helvetica,sans-serif}.tx.tx.tx-texte td:nth-child(n+3)::before{font-weight:400}.tx.tx.tx-liste:not(.tx-texte) td::before{font-size:14px}.tx .tx-voir{font-weight:700;text-decoration:none}.tx .tx-voir::after{content:"";display:inline-block;width:7px;height:7px;margin:0 0 3px 10px;border:solid var(--b5);border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}}.tx{--card:#fff;--line:#e3e6ea;--b1:#e8eef3;--b5:#7089a6;padding:0 0 14px;border:1px solid #d2dde8;overflow:hidden}.tx.tx th,.tx.tx td{padding:14px 12px!important}.tx.tx th:first-child,.tx.tx td:first-child{padding-left:24px!important}.tx.tx th:last-child,.tx.tx td:last-child{padding-right:24px!important}.tx.tx thead th{padding-top:13px!important;padding-bottom:13px!important;background:var(--b1);border-bottom:0;vertical-align:middle}.tx .tx-pied{margin:0 24px}@media(max-width:767px){.tx{padding:0 0 14px}.tx.tx.tx-court th,.tx.tx.tx-court td{padding-left:8px!important;padding-right:8px!important}.tx.tx.tx-court th:first-child,.tx.tx.tx-court td:first-child{padding-left:16px!important}.tx.tx.tx-court th:last-child,.tx.tx.tx-court td:last-child{padding-right:16px!important}.tx.tx.tx-liste tr{padding:0 0 14px;border-bottom:0}.tx.tx.tx-liste td,.tx.tx.tx-liste td:last-child{padding:6px 16px 0!important}.tx.tx.tx-liste td:first-child{margin:0 0 6px;padding:10px 16px!important;background:var(--b1)}.tx.tx.tx-liste .tx-suite{margin:0 16px;padding-top:8px;border-top:1px solid var(--line)}.tx.tx.tx-liste .tx-suite td,.tx.tx.tx-liste .tx-suite td:last-child{padding-left:0!important;padding-right:0!important}.tx.tx.tx-liste tr:has(+.tx-suite){padding-bottom:12px}.tx .tx-voir{padding:12px 16px}.tx .tx-pied{margin:0 16px}}@media print{.tx .tx-voir{display:none}}@media print and (max-width:767px){.tx.tx.tx-plie .tx-plus{display:block}.tx.tx.tx-plie.tx-rang tbody .tx-plus{display:flex}}@media print{.tx tr{break-inside:avoid}}@media(max-width:767px){.tx.tx.tx-liste td::before{flex-shrink:1000000;text-align:left}.tx.tx.tx-liste:not(.tx-texte) td:not(:first-child){text-align:right}.tx.tx.tx-liste td.tx-n{white-space:normal}.tx.tx.tx-liste.tx-tait td:nth-child(2)::before{content:none!important}.tx.tx.tx-liste.tx-serre td.tx-n{font-size:17.5px}.tx.tx.tx-liste td.tx-vide{display:none}.tx.tx.tx-liste:not(.tx-texte) td.tx-bloc:not(:first-child){display:block;text-align:left}.tx.tx.tx-liste td.tx-bloc:not(:first-child)::before{content:attr(data-t) "\\00a0: "}.tx.tx.tx-deux thead{position:static;display:block;width:auto;height:auto;clip-path:none}.tx.tx.tx-deux thead tr{padding:0}.tx.tx.tx-deux thead th:first-child{display:none}.tx.tx.tx-deux thead th:nth-child(2){display:block;padding:11px 16px!important;background:none;font:400 13px/1.4 Arial,Helvetica,sans-serif;color:var(--txt);text-align:left}.tx.tx.tx-liste.tx-deux td:nth-child(2){display:block;text-align:left}.tx.tx.tx-liste.tx-deux td:nth-child(2)::before{content:none}.tx.tx.tx-rang tbody tr{display:flex;flex-wrap:wrap}.tx.tx.tx-rang tbody td{flex:0 0 100%}.tx.tx.tx-rang tbody td:first-child{flex:none;padding:10px 0 10px 16px!important}.tx.tx.tx-liste.tx-rang tbody td:nth-child(2){flex:1 1 0;min-width:0;display:block;margin:0 0 6px;padding:10px 16px 10px 10px!important;background:var(--b1);font:700 16.5px/1.35 Arial,Helvetica,sans-serif;color:var(--ink);text-align:left}.tx.tx.tx-liste.tx-rang tbody td:nth-child(2)::before{content:none}.tx.tx.tx-liste.tx-nomme td:first-child::before{content:attr(data-t) "\\00a0: ";font:inherit;color:inherit}}@media(max-width:389px){.tx.tx.tx-court td.tx-n{font-size:15px}.tx.tx.tx-court th{font-size:11.5px}.tx.tx.tx-court th,.tx.tx.tx-court td{padding-left:4px!important;padding-right:4px!important}.tx.tx.tx-court th:first-child,.tx.tx.tx-court td:first-child{padding-left:10px!important}.tx.tx.tx-court th:last-child,.tx.tx.tx-court td:last-child{padding-right:10px!important}.tx.tx.tx-court td:first-child{font-size:13px}.tx .tx-pied{flex-direction:column;align-items:stretch;gap:10px}.tx.tx .tx-pied img{align-self:flex-end}}@media(min-width:768px) and (max-width:991px){.tx.tx.tx-texte th,.tx.tx.tx-texte td{padding-left:8px!important;padding-right:8px!important}.tx.tx.tx-texte td{font-size:14px}.tx.tx.tx-texte th:first-child,.tx.tx.tx-texte td:first-child{padding-left:20px!important}.tx.tx.tx-texte th:last-child,.tx.tx.tx-texte td:last-child{padding-right:20px!important}.tx.tx.tx-large th,.tx.tx.tx-large td{padding-left:5px!important;padding-right:5px!important;font-size:13px}.tx.tx.tx-large th{font-size:12px}.tx.tx.tx-large td.tx-n{font-size:17px}.tx.tx.tx-large th:first-child,.tx.tx.tx-large td:first-child{padding-left:14px!important}.tx.tx.tx-large th:last-child,.tx.tx.tx-large td:last-child{padding-right:14px!important}}.tx.tx.tx-un td:first-child{white-space:nowrap}.tx-attente .w-richtext table{visibility:hidden}.tx-attente .tx table,.tx-attente .gx table{visibility:visible}.gx.gx.gx{--card:#fff;--line:#e3e6ea;box-shadow:inset 0 0 0 1px #d2dde8}.gx.gx.gx .gx-titre{font-weight:700}@media(max-width:767px){.gx.gx.gx .gx-source.gx-long{flex-direction:column;align-items:stretch;gap:10px}.gx.gx.gx .gx-long .gx-logo{align-self:flex-end}}.tx.tx.tx-liste td.tx-cle{font:400 20px/1.25 var(--serif);font-variant-numeric:lining-nums tabular-nums;color:var(--ink)}';
  // Sur telephone, un long tableau montre d'abord ses premieres lignes : six sur neuf ou plus ; quatre sur sept ou plus a partir de quatre colonnes.

  function texte(c) { return (c.textContent || '').replace(/\s+/g, ' ').trim(); }
  function libelle(c) { return (c.textContent || '').replace(/[ \t\r\n]+/g, ' ').trim().replace(/ (?=[:;?!»%€$])/g, '\u00a0').replace(/« /g, '«\u00a0'); }

  // Un montant et rien d'autre : un nombre avec son unite, deux montants relies par « a » ou « et », une conversion entre parentheses.
  var UN = '[≈+−-]?\\s*\\d[\\d\\s.,]*(?:\\s*(?:%|€|\\$|[A-Z]{2,3}|Ar|euros?|dollars?|francs?|guaraníes|millions?|milliards?)(?:/(?:mois|an|m²))?)?';
  var MONTANT = new RegExp('^' + UN + '(?:\\s*(?:à|et)\\s*' + UN + ')?(?:\\s*\\(' + UN + '\\))?$');
  // « ≈ 353 € » ne se coupe pas apres le signe.
  function colle(c) {
    var w = document.createTreeWalker(c, 4), n;
    while ((n = w.nextNode())) if (/≈ /.test(n.data)) n.data = n.data.replace(/≈ /g, '≈\u00a0');
  }
  // Sur telephone, le titre de la deuxieme colonne precede sa valeur, sauf quand il n'apprend rien.
  var EVIDENT = /^(Réponse|Démarche|Règle|Condition|Montant|Budget mensuel.*|Ce qui (change|s.applique))$/;
  var nombre = 0;
  function tableau(t) {
    if (t.closest('.gx,.tx') || !t.rows.length) return;
    var tete = t.tHead && t.tHead.rows[0];
    if (!tete || t.querySelector('[colspan],[rowspan],table')) return;
    var titres = [].map.call(tete.cells, libelle);
    var lignes = [].filter.call(t.rows, function (r) { return r.parentNode !== t.tHead; });
    if (lignes.some(function (r) { return r.cells.length !== titres.length; })) return;

    // Styles en ligne de l'ancien modele : tableau, lignes et cellules seulement.
    [t].concat([].slice.call(t.querySelectorAll('thead,tbody,tr,th,td'))).forEach(function (e) { e.removeAttribute('style'); });

    // Colonne de chiffres : toutes ses cellules sont courtes et portent un chiffre.
    var chiffres = titres.map(function (_, i) {
      if (!i) return false;
      var x = lignes.map(function (r) { return texte(r.cells[i]); });
      if (x.some(function (v) { return v.length > 24; })) return false;
      if (i > 1 && x.every(function (v) { return /\d/.test(v); })) return true;
      // Un mot isole parmi des montants (« inchangées ») ne change pas la nature de la colonne.
      return x.filter(function (v) { return MONTANT.test(v); }).length >= x.length * 0.75 && x.every(function (v) { return !v || MONTANT.test(v) || !/\d/.test(v); });
    });
    var long = Math.max.apply(null, lignes.map(function (r) { return Math.max.apply(null, [].map.call(r.cells, function (c) { return texte(c).length; })); }));
    var large = Math.max.apply(null, lignes.map(function (r) { return Math.max.apply(null, [].map.call(r.cells, function (c, i) { return i ? texte(c).length : 0; })); }));
    var court = (titres.length <= 3 && long <= 26 && (titres.length < 3 || large <= 15)) || (titres.length === 2 && chiffres[1]); // deux colonnes dont une de chiffres : reste un tableau
    var rang = !court && titres.length > 2 && !chiffres[1] && lignes.every(function (r, i) { return texte(r.cells[0]) === String(i + 1); });
    var nomme = !court && !rang && lignes.some(function (r) { return /^[\d\s.,]+$/.test(texte(r.cells[0])); });

    // Le tableau garde son sens pour un lecteur d'ecran quand il devient une liste.
    t.setAttribute('role', 'table');
    [].forEach.call(t.querySelectorAll('thead,tbody'), function (e) { e.setAttribute('role', 'rowgroup'); });
    [].forEach.call(t.rows, function (r) { r.setAttribute('role', 'row'); });
    [].forEach.call(tete.cells, function (c, i) { c.setAttribute('role', 'columnheader'); if (chiffres[i]) c.className = 'tx-n'; });
    function estCle(r) { var x = texte(r.cells[1]); return x.length <= 24 && MONTANT.test(x); }
    var cles = lignes.filter(estCle).length * 2 >= lignes.length; // un montant seul parmi des phrases reste du texte
    var avant = null;
    lignes.forEach(function (r) {
      [].forEach.call(r.cells, function (c, i) {
        c.setAttribute('role', i ? 'cell' : 'rowheader');
        c.setAttribute('data-t', titres[i]);
        var x = texte(c);
        if (chiffres[i]) c.className = 'tx-n';
        if (i === 1 && !court && cles && estCle(r)) c.classList.add('tx-cle'); // un montant court merite d'etre vu
        if (!x && !c.querySelector('img,svg')) c.classList.add('tx-vide');
        else if (i && !chiffres[i] && (x.length > 22 || (c.childNodes.length > 1 && c.firstElementChild))) c.classList.add('tx-bloc');
        colle(c);
      });
      var x = texte(r.cells[0]);
      if (x === avant) r.classList.add('tx-suite'); // meme premiere cellule que la ligne du dessus
      avant = x;
    });

    // Carte : le tableau, sa note s'il en a une juste apres, le logo.
    var cadre = t.parentNode.childElementCount === 1 && /overflow/.test(t.parentNode.getAttribute('style') || '') ? t.parentNode : t;
    var note = cadre.nextElementSibling;
    if (!(note && note.tagName === 'P' && /font-size:\s*1[1-4]px/.test(note.getAttribute('style') || ''))) note = null;
    var carte = document.createElement('div');
    carte.className = 'tx' + (court ? ' tx-court' : ' tx-liste') + (court && lignes.every(function (r) { return texte(r.cells[0]).length <= 14; }) ? ' tx-un' : '') + (titres.length > 2 && !court && long > 60 ? ' tx-texte' : '') + (!court && titres.length === 2 ? ' tx-deux' : '') + (titres.length > 4 ? ' tx-large' : '') + (!court && lignes.some(function (r) { return texte(r.cells[0]).length > 44; }) ? ' tx-auto' : '') + (EVIDENT.test(titres[1]) ? ' tx-tait' : '') + (large > 18 && titres.length > 3 ? ' tx-serre' : '') + (rang ? ' tx-rang' : '') + (nomme ? ' tx-nomme' : '');
    cadre.parentNode.insertBefore(carte, cadre);
    carte.appendChild(t);
    if (cadre !== t) cadre.remove();

    var LIMITE = titres.length > 3 ? 4 : 6;
    if (!court && lignes.length > LIMITE + 2) {
      carte.classList.add('tx-plie');
      lignes.forEach(function (r, i) { if (i >= LIMITE) r.classList.add('tx-plus'); });
      t.id = t.id || 'tableau-' + (++nombre);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tx-voir';
      b.setAttribute('aria-expanded', 'false');
      b.setAttribute('aria-controls', t.id);
      b.textContent = 'Voir les ' + (lignes.length - LIMITE) + ' autres lignes';
      b.addEventListener('click', function () {
        carte.classList.remove('tx-plie');
        b.remove();
        var c = lignes[LIMITE].cells[0];
        c.tabIndex = -1;
        c.focus({ preventScroll: true });
      });
      carte.appendChild(b);
    }
    var pied = document.createElement('div');
    pied.className = 'tx-pied';
    if (note) { note.removeAttribute('style'); pied.appendChild(note); if (texte(note).length > 100) pied.className += ' tx-long'; }
    var l = document.createElement('img');
    l.src = LOGO; l.alt = 'EXPATRIATION.IO'; l.width = 92; l.height = 23;
    pied.appendChild(l);
    carte.appendChild(pied);
  }

  /* Le script est charge en tete de page : le style est pose avant le premier affichage, et chaque tableau est
     mis en forme des que le texte qui le suit arrive. Rien ne s'affiche dans l'ancien style. */
  // Note d'un graphique : plus de quatre lignes a cote du logo sur telephone, elle prend toute la largeur et le logo passe dessous.
  var notes = [];
  function mesure(n) {
    var d = n.closest('details'), t = n.querySelector('span');
    if (d && !d.open) return; // repliee : mesuree a l'ouverture
    n.classList.remove('gx-long');
    if (window.innerWidth < 768 && t.getBoundingClientRect().height > 4.5 * parseFloat(getComputedStyle(t).lineHeight)) n.classList.add('gx-long');
  }
  var largeur = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === largeur) return;
    largeur = window.innerWidth;
    notes.forEach(mesure);
  });
  document.addEventListener('toggle', function () { notes.forEach(mesure); }, true);

  var vus = [];
  function passe(fin) {
    [].forEach.call(document.querySelectorAll('.w-richtext .gx-source'), function (n) {
      if (vus.indexOf(n) >= 0) return;
      var g = n.closest('.gx');
      if (!g || (!fin && !g.nextSibling && !g.parentNode.nextSibling)) return;
      vus.push(n);
      if (n.classList.contains('gx-long') || !n.querySelector('span')) return; // deja decide dans l'article
      notes.push(n);
      mesure(n);
    });
    [].forEach.call(document.querySelectorAll('.w-richtext table'), function (t) {
      if (vus.indexOf(t) >= 0) return;
      var e = t;
      while (e.parentNode && !(e.parentNode.classList && e.parentNode.classList.contains('w-richtext'))) e = e.parentNode;
      if (!fin && !e.nextSibling) return; // bloc encore en cours de lecture
      vus.push(t);
      try { tableau(t); } catch (x) { /* le tableau reste tel quel */ }
    });
  }
  var s = document.createElement('style');
  s.textContent = CSS;
  document.head.appendChild(s);
  if (document.readyState === 'loading') {
    document.documentElement.classList.add('tx-attente'); // un tableau a moitie recu ne se montre pas
    var o = new MutationObserver(function () { passe(false); });
    o.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', function () { o.disconnect(); passe(true); document.documentElement.classList.remove('tx-attente'); });
  } else passe(true);
})();
