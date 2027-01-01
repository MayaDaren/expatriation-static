# expatriation-static

Scripts chargés par www.expatriation.io et www.expat-ukraine.com (`ukr/`), servis par jsDelivr, **épinglés par SHA de commit** (immuable, même si un tag ou une règle venait à changer) :

    https://cdn.jsdelivr.net/gh/MayaDaren/expatriation-static@<sha du commit>/<chemin>

En service (08/11/2026) : v1.0.0 = `2917a3768b9a6515d6c44b3f00084ad81a9783b8` (www), v1.1.0 = `1c981f3c8ff0ef07bc1a43ec1006e555567f7a2f` (expat-ukraine).

Depuis le 08/11/2026 vers 13:10 (Paris), `js/www-cross-eco-cta.js` est servi en v1.2.0 = `619301615a0ceb8e5a506bf655de76921ca067ed` (script Webflow `wwwcrossecocta` 1.3.0, Blog Template) : la carte Guide France-Suisse annonce un guide offert. Les autres scripts www restent en v1.0.0.

Depuis le 16/11/2026 (production www vers 03:30, Paris), `js/www-cross-eco-cta.js` est servi en v1.3.0 = `8f49cd69685408a88f88ef5a63aaa383913188c0` (script Webflow `wwwcrossecocta` 1.4.0, Blog Template, `sha384-TQLHJhz0thkCzlX6n+NLoV0n0Z9tpRTDgXRd2Nrr6A1prVPFs45t91PkFMb9ny6p`) : la carte Guide France-Suisse dit « le bon réflexe à adopter dans chacune ».

Depuis le 18/11/2026 (production expat-ukraine vers 20:15, Paris) :

- `ukr/ukrbilanband6.js` est servi en v1.4.0 = `2c78e88efabcf7e2c33f98b596bba7668e83f028` (script Webflow `ukrbilanband6` 1.3.0, `sha384-adc/OC0IoDO3zbLY4dl7GtOLgUqhjYtcUI2fZY+5IycCVBLaMgFAsuyILqZP6yn2`) : « les éventuels scénarios écartés ».
- `ukr/ukrnavwww1.js` est servi en v1.5.0 = `843c653b0f47e81f9e6aa84502e115e941e39f21` (script Webflow `ukrnavwww1` 1.1.0, en-tête, `sha384-3rmyKEcjtmExALDM7ziVo957GgK70xo2NVF1YKNKt/bHpBjn1SI348ACDcNkz5Qg`) : menu d'expat-ukraine identique à celui de www (barre, filet or, liens, recherche, menu mobile), menu mobile en Arial. Il remplace le script inline `ukrnavcenter2`. Le commit intermédiaire `93971cf` n'a servi qu'en staging.

Depuis le 18/11/2026 vers 20:28 (Paris), `ukr/ukrnavwww1.js` est servi en v1.6.0 = `2c6c8b8adcd32aaa091329fced50528d65e0f01a` (script Webflow `ukrnavwww1` 1.2.0, `sha384-wcLFCs2RKZV/oUP01Dp2dgnbM3Kmsj6wbEW2svddZS+SUzAGm4QLaZwwfJxPq+kY`) : logo EXPAT UKRAINE à 60 px, loupe de recherche identique à celle de www.

Depuis le 19/11/2026 vers 00:02 (Paris), `ukr/ukrnavwww1.js` est servi en v1.7.0 = `2c51cc22fcbdf2716af5ad230075c2979bb6eb34` (script Webflow `ukrnavwww1` 1.3.0, `sha384-04dNwzQSPobiKzX1gkobDKCSksVJkysKVRtZ/0pwMEn1Y55fIc/e7vpnL3Z2Ff9n`) : liens du menu aux valeurs de 1440 px (14 px, 1,68 px, padding 5/14 px) dès 992 px, paliers fins des liens retirés, paliers de largeur de la recherche gardés.

Depuis le 30/11/2026 (production expat-ukraine), `ukr/ukrbilanband6.js` est servi en v1.8.0 = `2370a50536bfebd832ea5d7a6c7fc6079bc69f93` (script Webflow `ukrbilanband6` 1.4.0, `sha384-oBHRfYIsvcH0JcifCyahYh8OJAok0YWwrRWwwKIt4VUmVbKOE65w5EPZXg7gtUq2`) : « votre scénario argumenté » (le Plan d’expatriation Ukraine porte sur un seul scénario, décision de Sidney).

Depuis le 30/12/2026 (production www vers 01:25, Paris), `js/www-bilan-band8.js` = `67c56dc876bfb9114b390062e4d50b0bd0576e9c` (script Webflow `wwwbilanband7` 1.3.0, pied de page, `sha384-JWCVeIdopmZroz5gvwov2RpnEridlpVauTcifa8ftbltp/UFAgdI4UvR9+AJCZ/7`) remplace `js/www-bilan-band7.js` : le bloc « Votre plan d’expatriation » n’est plus ajouté aux articles, guides et pages du glossaire. Les pages `/service/` ne changent pas.

`js/www-insecables1.js` = `e0960306a80a77d2573528d8ecc5da8bb3de68e6` (script Webflow `wwwinsecables1` 1.1.0, pied de page, après tous les autres, `sha384-3xZhIFnC4HeT7eCzqJLYoXt5VUmJ6IMVB4eCBKH1mfvGzJypwsuZfHO0X+koR4lk`) : espaces insécables, et « 1er », « 1re » avec des lettres en exposant, à l’affichage sur tout www sauf `/en`, sans toucher aux textes du CMS. Approuvé par Maya, en production sur www depuis le 01/01/2027, 18:19 (Paris). Version d’avant, pour un retour en arrière : 1.0.0 = `007bd5f2adbaa331d60faffab606e6b546f9e1ba` (`sha384-AZrtG7oxQ3CMGMfVLIPKDKfHJoRBz0AFt6h3eqTynMSqf6u9jKLljmFSQFGGkiGa`), toujours enregistrée dans Webflow.

`js/www-tableaux1.js` = `c0ecf66dab481b140a4a4f519cb9fded5290111b` (`sha384-0osu94YLqEjegDhjTAH8gpEVm0/7ZZlnIhOQ08Xpo2s4JaNJzwNfp/gWeyZIeDsY`, script Webflow `wwwtableaux1` 1.0.4, appliqué au modèle des articles de blog, en tête de page, et non au site : la limite de 15 scripts du site est atteinte, et le style doit être posé avant le premier affichage) : tableaux des articles dans le style des graphiques, liste sur téléphone, logo. Aucun texte du CMS ne change. Notes de plus de quatre lignes sous les graphiques en pleine largeur sur téléphone. En production sur www depuis le 30/12/2026.

`js/www-graphiques1.js` = `5af2647188483cba660644fa80dc95929a7a9f4a` (`sha384-i31UIeYPFrvJpT4I5ATMGBNZ3HxvAoYQxf+dlePBoC8T8xXwFTbhkct2kt2+WTZl`) : graphiques interactifs des articles du blog. Chargé par l’article lui-même, dans son dernier bloc de graphique, et non par un script Webflow : chaque article garde l’adresse et le hash de sa version. Le fichier ne contient aucune valeur, les chiffres sont dans le HTML de l’article (attributs `data-`, voir l’en-tête du fichier). Pilote : `budget-expatriation-thailande`, en production sur www depuis le 30/12/2026.

Lot C, version `a928dbf72bac7d0008930c802d15aa7977bf7381` (`sha384-xDbUy6wG4uHDcOaer5jn8bZZdimR5qMjvv9m/melJKa6B7I/vC7DRWj4Vvn+xIo3`) : cinq figures ajoutées, rien de changé pour l’article de Thaïlande, qui garde sa version. Articles : `frontaliers-suisse-ce-qui-change-1er-janvier`, `rentrer-en-france-apres-la-suisse`, `rentrer-en-france-apres-le-royaume-uni`, `sinstaller-en-suisse-depuis-la-france`, `travailler-au-liechtenstein`. En production sur www depuis le 30/12/2026.

Lot A, version `d4316aa1cf956eb8887e904eaa0270f29c27e5c2` (`sha384-CC2vcwBcOgHZclV+yqQyEj7FgDb20zb0TAc3idDYPBg18a01dZWYDF7eWfjXo4ev`) : cinq figures ajoutées (pays, cent, rente, rang, cantons), sur la base du lot C ; les articles déjà en ligne gardent leur version. Articles : `meilleurs-pays-pour-expatries-francais`, `pays-plus-facile-immigrer-europe`, `13e-rente-avs-a-letranger`, `meilleurs-pays-vivre-expatriation-2026`, `budget-expatriation-suisse`. En production sur www depuis le 30/12/2026.

Lot D, version `a96707f6e423d42824630a3cb4daca7b33e021fc` (`sha384-E8gQU+ZQinm/60jcdgSjsm649NPTq56mNlMy0ULtXxD30LDOmE/NVtDYsdi4n1NU`) : cinq figures ajoutées (capital, district, prague, sv, vente), sur la base du lot A ; les articles déjà en ligne gardent leur version. Articles : `rentrer-en-france-apres-la-belgique`, `francais-aux-etats-unis-chiffres`, `rentrer-en-france-apres-le-canada` d’abord ; `salaire-prague-brut-net` et `rentrer-en-france-apres-le-maroc` à partir du 02/01/2027. Site de test d’abord (30/12/2026).

Lot B et Cuba, version `42ad862254532369f853597b141bcd1a3306da5e` (`sha384-sw3RtHYRugjnuuPcbGY43Vs96kYrl6smeDoJEzcy5dxKc/fcAho2caNe8kFRYhY0`) : cinq figures ajoutées (papiers, achat, prestation, visa, population), sur la base du lot D ; les articles déjà en ligne gardent leur version. Articles : `sexpatrier-algerie-guide-francais`, `acheter-immobilier-algerie-binational`, `retraite-suisse-italie`, `cubains-aux-etats-unis`, en production sur www depuis le 30/12/2026, puis `visas-egypte-guide-complet` après relecture en janvier 2027.

Ils étaient servis par app.expatriation.io (Vercel) jusqu'au 08/11/2026. La suspension du compte Vercel le 06/11 a fait disparaître le bandeau de consentement, GA4 et les bandes de www.

## Règles

- **Un tag publié ne change jamais** : un ruleset GitHub « Tags immuables » interdit de supprimer ou déplacer un tag, et `main` refuse les force-push (aucune exception, propriétaire compris). Webflow fige un hash SRI (`integrity="sha384-..."`) pour chaque script. Un fichier modifié sous le même tag serait refusé par le navigateur, et la surface disparaîtrait sans bruit.
- Pour changer un fichier : commit, nouveau tag (`v1.2.0`, ...), URL au SHA du commit, calcul du hash (`openssl dgst -sha384 -binary <fichier> | base64`), nouvelle version du script enregistré dans Webflow avec la nouvelle URL et le nouveau hash, puis publication.
- `tarteaucitron/` charge `lang/`, `css/` et `tarteaucitron.services.js` depuis son propre dossier, SANS hash SRI : c'est pourquoi l'URL est épinglée au commit. Garder l'arborescence.
- Source d'origine : `public/js/` et `public/tarteaucitron/` d'expatriation-app (commit 3be205f) ; `ukr/ukrbilanband6.js` vient de `public/js/` d'accompagnement-expatriation-astro (tag v1.1.0, 08/11/2026). Ces copies dans l'app et dans accompagnement ne sont plus chargées par www ni par expat-ukraine.
