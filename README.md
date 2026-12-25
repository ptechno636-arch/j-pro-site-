# Site J-pro — nouvelle version

Site statique (HTML/CSS/JS, sans backend), prêt à héberger gratuitement sur **GitHub Pages**.

## Mettre le site en ligne (gratuit)

1. Crée un nouveau dépôt sur GitHub (ex. `jpro-site`), **public**.
2. Mets tous les fichiers de ce dossier à la racine du dépôt (`index.html` doit être à la racine, pas dans un sous-dossier).
3. Dans le dépôt : **Settings → Pages → Branch : `main` → dossier `/ (root)` → Save**.
4. Après 1-2 minutes, le site est en ligne à l'adresse `https://<ton-pseudo-github>.github.io/jpro-site/`.

Tu peux aussi brancher un vrai nom de domaine plus tard (`j-promode.com` par exemple) depuis le même écran GitHub Pages, sans rien payer de plus que le nom de domaine lui-même.

## Ce qui a déjà été corrigé par rapport à l'ancien site

- Balises SEO complètes : `<title>`, `meta description`, image et titre de partage (Open Graph).
- Plus de visuels "PHOTO À REMPLACER" : la section services est en texte éditorial, pas en cartes avec photo manquante.
- Mention de copyright ajoutée en pied de page.
- Chaque boutique annoncée est bien mise en avant (même si une seule accepte la commande en ligne pour l'instant).

## Ce qu'il reste à compléter (dès que tu as l'info)

- **Adresse exacte de J-pro One** (`index.html`, section `#boutiques`) : remplace "adresse précise à venir" par l'adresse réelle, et le commentaire au-dessus de `.boutique-map` explique comment ajouter la carte Google Maps.
- **Numéro de téléphone de la boutique** (même section).
- **Lien Facebook réel** (une page, pas une recherche) : à remplacer dans `index.html` (footer) une fois que la page existe.
- Les images des produits et le logo pointent encore vers le nom de domaine actuel (`j-promode.com` / son stockage Supabase). Ça fonctionne tant que ce site reste en ligne, mais pour être indépendant à 100 %, il vaudra mieux télécharger ces images et les mettre dans `assets/img/` du nouveau dépôt.

## Structure des fichiers

```
index.html
assets/css/style.css     → tous les styles (palette, typographie, mise en page)
assets/js/products.js    → le catalogue (modifiable sans toucher au design)
assets/js/main.js        → filtres, fiche produit, panier, envoi WhatsApp
```

Pour ajouter ou modifier un produit, il suffit d'éditer `assets/js/products.js` — aucune autre modification n'est nécessaire.
