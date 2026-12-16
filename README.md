# Site web de la mosquée

Site vitrine institutionnel réalisé avec **Astro 7** et **Tailwind CSS 4**. Il est statique, rapide, accessible et prêt à déployer sur Vercel ou Netlify.

Il comprend une page d'accueil complète (hero, horaires de prière en direct, présentation, activités, actualités, dons, galerie avec visionneuse, contact et carte), plus les pages *Notre histoire*, les pages d'articles, les *Mentions légales*, la *Politique de confidentialité* et une page 404.

---

## 1. Installation

Prérequis : **Node.js 22.23 ou plus récent**, idéalement la dernière version 22 LTS ou la version 24 ([nodejs.org](https://nodejs.org)).

```bash
npm install
```

## 2. Lancer le projet

```bash
npm run dev       # serveur de développement : http://localhost:4321
npm run build     # génère le site final dans /dist
npm run preview   # prévisualise le site final
```

---

## 3. Où modifier quoi ?

Tout le contenu se trouve dans **`src/data/`**. Vous n'avez normalement pas besoin de toucher aux composants.

| Fichier | Contenu |
|---|---|
| `src/data/site.js` | Nom, ville, URL, coordonnées, réseaux sociaux, textes, activités, actualités, dons |
| `src/data/prayer-times.js` | Horaires de prière (adhan, iqama, Joumou'a) |
| `src/data/images.js` | Chemins, textes alternatifs et cadrage de toutes les photos, ordre de la galerie |

### Modifier les coordonnées

Dans `src/data/site.js` :

- `site` : `name`, `city`, `association`, et surtout **`url`** (l'adresse définitive du site, utilisée pour le sitemap et le partage sur les réseaux sociaux) ;
- `contact` : adresse, téléphone (`phone` s'affiche, `phoneHref` sert au lien d'appel, au format `+33…`), e-mail, `mapQuery` (adresse utilisée par Google Maps) et horaires d'accueil ;
- `socials` : collez l'adresse de vos pages. **Une valeur vide (`''`) masque le réseau.** Les liens fournis par défaut pointent vers l'accueil des plateformes et doivent être remplacés.

Pensez aussi à compléter les passages surlignés dans `src/pages/mentions-legales.astro` et `src/pages/confidentialite.astro` (numéro RNA, directeur de publication, hébergeur…).

### Modifier les horaires de prière

> ⚠️ Les horaires fournis sont des **données de démonstration**. Ils ne constituent pas un calendrier officiel.

Dans `src/data/prayer-times.js` :

1. Saisissez vos horaires (format `'HH:MM'`, sur 24 h) à l'un de ces trois niveaux :
   - `defaultTimes` : horaires utilisés par défaut ;
   - `monthly` : horaires par mois (clé `1` à `12`) ;
   - `calendar` : horaires datés (clé `'2027-01-15'`), qui sont **prioritaires**.
   Le site prend d'abord l'horaire daté, puis celui du mois, puis celui par défaut.
2. Renseignez `jumua` (khutba, iqama, note). Le vendredi, Joumou'a remplace automatiquement Dohr dans le tableau et le compte à rebours.
3. Indiquez éventuellement la source dans `source`.
4. **Passez `isDemo` à `false`** pour retirer les mentions « démonstration ».

La date du jour, la prochaine prière et le compte à rebours sont calculés dans le navigateur, dans le fuseau `site.timezone` (Europe/Paris par défaut). L'affichage reste donc juste quel que soit le fuseau du visiteur. Laissez `iqama: ''` si vous ne voulez pas afficher d'iqama.

Exemple pour saisir un mois complet :

```js
calendar: {
  '2027-01-01': { fajr: { adhan: '06:52', iqama: '07:10' }, dhuhr: { adhan: '12:58', iqama: '13:10' }, asr: { adhan: '15:04', iqama: '15:15' }, maghrib: { adhan: '17:14', iqama: '17:19' }, isha: { adhan: '18:49', iqama: '19:00' } },
  '2027-01-02': { /* … */ },
},
```

### Remplacer les images

**Aucune photographie n'est fournie, générée ou téléchargée.** Déposez vos fichiers dans **`public/images/`** avec ces noms :

| Fichier | Où il apparaît |
|---|---|
| `hero-mosquee.jpg` | Hero (cadre en arc, format vertical conseillé) et partage sur les réseaux sociaux |
| `mosquee-exterieur.jpg` | Présentation, *Notre histoire*, galerie |
| `mosquee-interieur.jpg` | Présentation, galerie |
| `activite-coran.jpg` | Activités, actualités, galerie |
| `activite-solidarite.jpg` | Activités, actualités, galerie |
| `activite-conference.jpg` | Activités, actualités |
| `evenement-ramadan.jpg` | Actualités, galerie |
| `galerie-01.jpg` à `galerie-04.jpg` | Galerie (`galerie-03.jpg` illustre aussi « Familles et jeunes ») |

- **Tant qu'une image manque**, un bloc neutre indique le nom du fichier attendu. Il n'y a jamais de fausse photo.
- **Pour utiliser un autre nom de fichier**, modifiez uniquement le `src` correspondant dans `src/data/images.js` : tout le site suit.
- **Pour recadrer une photo**, modifiez `position` dans `src/data/images.js` (ex. `'50% 30%'` pour remonter le cadrage).
- **Rédigez un texte alternatif (`alt`) descriptif** pour chaque photo. C'est important pour l'accessibilité et le référencement.
- **Pour une photo dédiée au bloc « Familles et jeunes »**, déposez par exemple `activite-familles.jpg` et changez `activiteFamilles.src`.

**Optimisation automatique.** Au lancement de `npm run dev` ou `npm run build`, chaque photo est déclinée en WebP (640, 1024, 1600 et 2400 px) dans `public/images/_optimized/`, et le navigateur charge la taille adaptée à l'écran. Si vous ajoutez des photos pendant que `npm run dev` tourne, relancez la commande pour générer les versions optimisées. Formats conseillés : JPG qualité 80, environ 2400 px de large pour le hero et 1600 px pour les autres.

**Logo.** Par défaut, un monogramme en arc est utilisé. Pour votre propre logo, placez-le dans `public/` (ex. `public/images/logo.svg`) et indiquez son chemin dans `site.logo`. Les icônes du site se trouvent dans `public/` (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).

### Actualités

Les articles se trouvent dans le tableau `news` de `src/data/site.js`. Chaque article dispose de sa propre page, `/actualites/<slug>`. Les plus récents s'affichent en premier : le premier en grand, les trois suivants en liste. Les articles fournis sont des **exemples**. Remplacez-les, puis passez `site.demoContent` à `false`.

### Dons

Dans `donations` (`src/data/site.js`) :

- `amounts` et `defaultAmount` définissent les montants proposés ; `allowCustomAmount` active le montant libre.
- **`paymentUrl`** : laissez vide tant qu'aucune solution de paiement n'est en place. Le bouton affiche alors les autres moyens de donner (`offlineText`), sans simuler de paiement. Une fois votre solution choisie (HelloAsso, Stripe Payment Link, PayPal…), collez son lien. Vous pouvez y insérer `{amount}` pour transmettre le montant choisi, si la plateforme l'accepte.
- Pour intégrer un widget de paiement (iframe), utilisez le bloc `#payment-integration` dans `src/components/Donations.astro`.

### Formulaire de contact

Le formulaire est validé champ par champ, avec des messages accessibles. Pour l'envoi :

- **par défaut** (`contact.formEndpoint` vide), il ouvre la messagerie du visiteur avec le message prérempli, adressé à `contact.email` ;
- **avec un service d'envoi** (Formspree, Getform, Basin…), collez l'URL fournie dans `contact.formEndpoint`. Le message est alors envoyé en JSON, sans quitter la page.

La carte Google Maps ne se charge que lorsque le visiteur clique sur « Afficher la carte ». Aucun cookie Google n'est déposé sans action de sa part.

---

## 4. Déploiement

Le site est 100 % statique : aucun adaptateur n'est nécessaire.

**Vercel** : importez le dépôt sur [vercel.com](https://vercel.com). Le framework Astro est détecté automatiquement (`vercel.json` est fourni).

**Netlify** : importez le dépôt sur [netlify.com](https://www.netlify.com). La configuration est lue dans `netlify.toml` (commande `npm run build`, dossier `dist`).

Avant la mise en ligne :

1. renseignez `site.url` avec l'adresse définitive ;
2. remplacez les contenus d'exemple, puis passez `isDemo` et `demoContent` à `false` ;
3. complétez les mentions légales et la politique de confidentialité.

Le sitemap (`/sitemap-index.xml`), le `robots.txt`, les balises Open Graph et les données structurées (schema.org `Mosque`) sont générés automatiquement.

---

## 5. Structure du projet

```
├── astro.config.mjs            Configuration Astro (Tailwind, sitemap, optimisation d'images)
├── integrations/
│   └── optimize-images.mjs     Génération des images WebP responsives
├── public/
│   ├── images/                 ← vos photographies
│   └── favicon.svg, icônes…
└── src/
    ├── components/             Header, Hero, PrayerTimes, About, Activities, News,
    │                           Donations, Gallery, Contact, Footer, SmartImage, Logo…
    ├── data/                   site.js, prayer-times.js, images.js  ← contenu modifiable
    ├── layouts/                MainLayout (SEO, en-tête, pied de page), PageLayout
    ├── lib/                    Utilitaires (images, dates)
    ├── pages/                  index, notre-histoire, actualites/[slug], mentions-legales,
    │                           confidentialite, 404, robots.txt, site.webmanifest
    ├── scripts/                header, reveal, prayer, gallery, contact
    └── styles/global.css       Jetons de design (couleurs, typographies) et styles communs
```

## 6. Design system

| Jeton | Valeur | Usage |
|---|---|---|
| `forest` | `#183D32` | Boutons, section dons |
| `deep` | `#102B24` | Texte, hero, pied de page |
| `ivory` | `#F7F4EC` | Fond principal |
| `sand` | `#E9E2D3` | Sections secondaires |
| `gold` | `#C5A46D` | Accents (filets, compte à rebours, focus), uniquement sur fond sombre |
| `gold-ink` | `#85662F` | Or assombri pour les petits textes sur fond clair (contraste AA) |

**Typographies** : *Cormorant Garamond* pour les titres et *DM Sans* pour le texte. Elles sont auto-hébergées via Fontsource, sans appel à Google Fonts.

**Élément signature** : l'arc (silhouette de mihrab), appliqué avec la classe `.arch`. Il convient à un élément plus haut que large. La trame géométrique s'obtient avec la classe `.pattern-girih`.

**Accessibilité** : navigation complète au clavier, lien d'évitement, focus visible, menu mobile et visionneuse avec gestion du focus, formulaires annotés (`aria-invalid`, messages liés). Les animations sont désactivées avec `prefers-reduced-motion`.
