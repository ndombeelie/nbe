# NBE — Ndombe Elie — Consultant en programmation

Site vitrine statique présentant les services de NBE (Ndombe Elie) : développement web, mobile, desktop, marketing digital et solutions logicielles sur mesure.

## Aperçu
NBE est une landing page / portfolio statique (HTML/CSS/JavaScript) destinée à présenter l'offre de services, montrer des technologies utilisées et permettre la prise de contact (via WhatsApp / e-mail). Le site est conçu pour être léger, responsive et facilement personnalisable.

## Fonctionnalités principales
- Présentation claire des services (Web, Mobile, Desktop, Marketing).
- Portfolio / cartes présentant technologies et compétences.
- Menu de navigation responsive avec menu mobile.
- Boutons d'appel à l'action ouvrant une conversation WhatsApp.
- Effets d'animation au défilement (scroll reveal) et styles modernes.
- Police intégrée et assets d'images pris en charge localement.

## Stack & bibliothèques
- Langages : HTML5, CSS3, JavaScript (vanilla)
- Ressources externes :
  - Font Awesome (icônes)
  - Google Fonts (Poppins)
- Fichiers notables :
  - style.css — styles et responsive
  - index.html — page principale
  - app.js — comportements JS (ouverture WhatsApp, menu mobile)
  - img/ — images utilisées (elie.png, nbe.jpg)
  - IDroid.otf — police personnalisée incluse

## Organisation du dépôt (racine)
- index.html — page d'accueil / point d'entrée
- style.css — feuilles de style
- app.js — petit script JS (menu et ouverture WhatsApp)
- IDroid.otf — police personnalisée utilisée par le site
- img/ — images (elie.png, nbe.jpg)

## Exemples : comment lancer localement
Le site est statique — pas d'installation de dépendances requise.

1. Depuis un clone local :
   - Ouvrir directement :
     - Ouvrez `index.html` dans votre navigateur (double-clic ou "Open file").
   - Ou servir via un serveur simple (recommandé pour tester les chemins de fichiers) :

     ```bash
     # avec Python 3
     python3 -m http.server 8000
     # puis ouvrir http://localhost:8000 dans votre navigateur
     ```

     ```bash
     # avec http-server (si Node.js est installé)
     npx http-server . -p 8080
     # puis ouvrir http://localhost:8080
     ```

## Personnalisation rapide
- Contenu texte et sections : modifier `index.html` (titres, services, contact, liens sociaux).
- Styles visuels : modifier `style.css` (couleurs : variables CSS en haut du fichier — ex. `--primary-color`).
- Logo / photo : remplacer `img/elie.png` (veillez au même nom si vous ne changez pas l'HTML).
- Numéro WhatsApp : modifier le lien dans `app.js` (ligne où `window.open('https://wa.me/…')`) et dans `index.html` si présent ailleurs.
- Police : fichier `IDroid.otf` est référencé dans `style.css`; remplacez ou retirez si nécessaire.
- Icônes : utilisation de Font Awesome via CDN dans `index.html`.

## Bonnes pratiques proposées
- Ajouter un fichier LICENSE (MIT, Apache 2.0, etc.) si vous souhaitez autoriser l'utilisation publique.
- Ajouter un fichier CONTRIBUTING.md si vous acceptez des contributions externes.
- Ajouter un README traduit / résumé ou captures d'écran dans un dossier `assets/` si vous souhaitez une présentation sur GitHub plus visuelle.
- Valider les liens externes (réseaux sociaux, WhatsApp) et masquer les données sensibles.

## Dépannage rapide
- Si les images n'apparaissent pas : vérifier les chemins dans `index.html` (ex. `img/elie.png`) et que les fichiers sont bien présents dans `img/`.
- Si la police ne s'applique pas : vérifiez la règle `@font-face` dans `style.css` et le nom de fichier `IDroid.otf`.
- Si le bouton de commande n'ouvre pas WhatsApp : vérifier le numéro dans `app.js` et l'URL `https://wa.me/` (format international, sans espaces ni signes).

## Contribuer
1. Forkez le dépôt.
2. Créez une branche feature : `git checkout -b feat/ma-amelioration`
3. Faites vos modifications, commitez et poussez.
4. Ouvrez une Pull Request décrivant votre changement.

Merci d'indiquer dans la PR :
- Ce que vous modifiez (texte, styles, images, accessibilité).
- Capture d'écran si modification visuelle.
- Tests manuels effectués (navigateur / mobile).

## Licence
Aucune licence fournie pour l'instant dans le dépôt. Si vous le souhaitez, je peux ajouter un fichier `LICENSE` (par exemple MIT). Dites-moi laquelle vous souhaitez.

## Contact
- Téléphone / WhatsApp : +243 820 555 042 (utilisé pour le bouton "Commander")
- E-mail : ndombebaimbilielie@gmail.com
