# DESIGN.md — Direction créative Taste-Skill

## 1. Thème et ambiance

**Positionnement visuel :** premium, éditorial, calme et intentionnel.  
Le site doit donner l’impression d’un espace de présentation soigné, presque comme une page de magazine digital : beaucoup de respiration, peu d’éléments, une hiérarchie très claire.

**Ambiance recherchée :**
- Chaleureux mais précis.
- Minimal sans être froid.
- Haut de gamme sans ostentation.
- Créatif sans effets décoratifs inutiles.
- Lisible, accessible et rapide.

**À éviter absolument :**
- Dégradés violets ou bleus génériques.
- Glassmorphism abusif.
- Bordures répétées sur toutes les cartes.
- Ombres lourdes.
- Icônes génériques.
- Mise en page “startup SaaS” standardisée.
- Hero section trop chargée avec mockup flottant.

---

## 2. Pile typographique

### Direction principale

Utiliser un contraste éditorial entre titres et textes :
- Titres expressifs, avec personnalité.
- Corps de texte propre, moderne, très lisible.
- Labels courts et structurés.

### Police recommandée — Titres

**Fraunces**  
Une serif moderne, élégante, légèrement expressive. Elle apporte une identité éditoriale sans tomber dans le classicisme lourd.

- Usage : titres principaux, sous-titres forts, citations, sections majeures.
- Style : `600` à `700`.
- Sensation : premium, humain, mémorable.

### Police recommandée — UI et navigation

**Satoshi**  
Une sans-serif contemporaine, précise et raffinée. Elle fonctionne bien pour les labels, menus, boutons et métadonnées.

- Usage : navigation, boutons, tags, petites informations.
- Style : `500` à `700`.
- Sensation : nette, moderne, professionnelle.

### Police recommandée — Corps de texte

**Manrope**  
Une sans-serif moderne, très lisible, avec une bonne géométrie et une forte lisibilité sur écran.

- Usage : paragraphes, descriptions, cartes, formulaires.
- Style : `400` à `600`.
- Sensation : claire, accessible, contemporaine.

### Fallbacks

```css
font-family: "Fraunces", Georgia, serif;
font-family: "Satoshi", "Aptos Display", "Segoe UI", sans-serif;
font-family: "Manrope", "Segoe UI", sans-serif;
```

### Règles typographiques

- Ne jamais utiliser une seule police pour tout le site.
- Créer un contraste fort entre titres et paragraphes.
- Limiter la largeur des paragraphes à environ `64ch`.
- Éviter les textes entièrement en majuscules sur de longues phrases.
- Utiliser les majuscules uniquement pour les labels courts.
- Prévoir un interlignage généreux :
  - Titres : `1.05` à `1.15`
  - Paragraphes : `1.6` à `1.75`
  - Labels : `1.2` à `1.35`

---

## 3. Palette de couleurs

### Fond principal

```css
--color-bg: #F6F1E8;
```

Rôle : fond général de la page.  
Effet : ivoire chaud, éditorial, doux, non générique.

### Fond secondaire

```css
--color-bg-secondary: #EDE4D5;
```

Rôle : sections alternées, zones de respiration, arrière-plans discrets.  
Effet : sable minéral, calme, chaleureux.

### Fond de surface

```css
--color-surface: #FBF7EF;
```

Rôle : cartes rares, zones de contenu isolées, panneaux.  
Effet : surface claire, presque papier.

### Texte principal

```css
--color-text: #1E1B18;
```

Rôle : titres, paragraphes importants, navigation principale.  
Effet : charbon doux, plus chaleureux qu’un noir pur.

### Texte secondaire

```css
--color-text-muted: #625A50;
```

Rôle : descriptions, métadonnées, textes secondaires.  
Effet : gris chaud, discret, lisible.

### Accent principal

```css
--color-accent: #8A4F32;
```

Rôle : liens importants, détails actifs, micro-signaux visuels.  
Effet : terracotta profond, élégant, stratégique.

### Accent secondaire

```css
--color-accent-deep: #314B42;
```

Rôle : CTA secondaire, état hover, éléments de confiance.  
Effet : vert profond, stable, premium.

### Ligne et séparateur

```css
--color-line: #D8CCBA;
```

Rôle : séparateurs très discrets, lignes de structure, états focus subtils.  
Effet : trait minéral, jamais dominant.

### Contraste CTA

```css
--color-cta: #24201C;
--color-cta-text: #F6F1E8;
```

Rôle : bouton principal.  
Effet : fort contraste, action claire, ton premium.

### Règles de couleur

- Ne jamais utiliser plus de deux couleurs d’accent dans une même section.
- Les accents doivent être rares et intentionnels.
- Les textes doivent toujours rester parfaitement lisibles.
- Ne pas utiliser de dégradé comme décor de fond.
- Ne pas utiliser de néon, violet générique ou bleu électrique.

---

## 4. Règles d’espacement

### Unité de base

```css
--space-unit: 4px;
```

Tous les espacements doivent découler de cette grille.

### Échelle recommandée

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;
--space-9: 96px;
--space-10: 128px;
--space-11: 160px;
```

### Marges de page

Desktop :

```css
padding-inline: 72px;
```

Tablette :

```css
padding-inline: 40px;
```

Mobile :

```css
padding-inline: 20px;
```

### Sections

- Section courte : `padding-block: 80px`
- Section standard : `padding-block: 112px`
- Grande section éditoriale : `padding-block: 144px`
- Mobile : réduire progressivement, jamais en dessous de `64px`

### Grille de layout

- Desktop : grille 12 colonnes.
- Tablette : grille 6 colonnes.
- Mobile : grille 4 colonnes.
- Gutter desktop : `24px`.
- Gutter mobile : `16px`.
- Largeur maximale de contenu : `1180px`.

### Règles de respiration

- Toujours laisser de l’espace avant et après un titre important.
- Ne jamais coller un paragraphe à un bouton.
- Les groupes d’actions doivent être espacés d’au moins `16px`.
- Les sections doivent respirer verticalement.
- Le vide est un élément de design, pas un manque de contenu.

---

## 5. Coins arrondis

### Philosophie

Les coins arrondis doivent rester subtils. Le design ne doit pas ressembler à une accumulation de cartes arrondies. Les formes doivent être calmes, précises et cohérentes.

### Échelle

```css
--radius-xs: 6px;
--radius-sm: 10px;
--radius-md: 16px;
--radius-lg: 24px;
--radius-pill: 999px;
```

### Usage recommandé

- `radius-xs` : petits éléments de contrôle, inputs discrets.
- `radius-sm` : tags, badges, boutons secondaires.
- `radius-md` : cartes rares, panneaux, zones de contenu.
- `radius-lg` : grandes surfaces éditoriales, blocs visuels.
- `radius-pill` : boutons principaux, labels courts, navigation.

### Règles

- Ne pas arrondir excessivement tous les blocs.
- Éviter les cartes répétitives avec les mêmes coins arrondis.
- Utiliser les coins arrondis pour guider l’attention, pas pour décorer.
- Préférer une grande forme calme à plusieurs petites cartes.

---

## 6. Principes de mise en page

### Hero section

La section d’ouverture doit être :
- Très aérée.
- Basée sur un titre fort.
- Soutenue par une phrase claire.
- Accompagnée d’un ou deux CTA maximum.
- Sans mockup flottant générique.

Structure recommandée :
1. Label court.
2. Titre éditorial.
3. Phrase de contexte.
4. Actions principales.
5. Détail de preuve ou note discrète.

### Sections de contenu

Chaque section doit avoir une intention unique :
- Présenter.
- Démontrer.
- Convaincre.
- Guider.
- Conclure.

Ne pas empiler des blocs uniquement pour remplir la page.

### Cartes

Les cartes doivent être rares.  
Si une carte est utilisée, elle doit avoir une raison claire :
- Regrouper une information.
- Mettre en avant une preuve.
- Structurer une liste complexe.

### Navigation

- Simple.
- Peu d’éléments.
- Très lisible.
- CTA rare et explicite.

---

## 7. Micro-interactions

### Principes

- Courtes.
- Discrètes.
- Utiles.
- Jamais spectaculaires pour impressionner.

### Durées

```css
120ms à 300ms
```

### Courbes

```css
ease-out
cubic-bezier(0.22, 1, 0.36, 1)
```

### États à prévoir

- Hover bouton.
- Focus clavier visible.
- État actif.
- Transition légère au scroll si justifiée.
- Respect de `prefers-reduced-motion`.

### Règles

- Ne jamais animer un élément sans intention.
- Éviter les apparitions multiples qui ralentissent la lecture.
- Préférer un changement subtil de couleur, d’espacement ou de transformation.

---

## 8. Accessibilité

- Contraste texte/fond vérifié.
- Focus clavier visible.
- CTA compréhensibles hors contexte.
- Textes jamais trop larges.
- Tailles de cible suffisantes.
- Navigation utilisable au clavier.
- Réduction du mouvement respectée.

---

## 9. Direction finale attendue

Le site doit ressembler à une composition éditoriale haut de gamme : peu d’éléments, beaucoup de respiration, une typographie expressive, une palette minérale et des interactions discrètes.

L’objectif n’est pas de paraître “moderne” au sens générique, mais de paraître **précis, maîtrisé, lisible et mémorable**.