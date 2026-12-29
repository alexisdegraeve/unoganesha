# UX / Design — GANO (Uno Ganesha)

## 1. Identité & intention
- **Nom produit** : **GANO** (Uno Ganesha).
- **Signature** : mélange de **Ganesh** et **UNO** — une parodie du jeu Uno classique, avec une identité propre.
- **Design** : réalisé par l'auteur (Alexis Degraeve). Le thème **Ganesha** est permanent et doit rester visible dans toute évolution.
- **Ton** : ludique, direct, coloré, légèrement décalé ("Quezako?" sur l'accueil).
- **Public / usage** : partie rapide en solo contre l'ordinateur, règles simples inspirées du Uno.

## 2. Principes UX
- **Clarté du tour** : le joueur actif est mis en évidence (bordure jaune sur la zone active).
- **Feedback immédiat** : message de victoire/défaite, indication "I'm playing..." côté ordinateur, indication "Can not be playable!" en cas de coup invalide.
- **Action principale visible** : bouton **PLAY** pour démarrer, puis sélection d'une carte + bouton **Play this card**.
- **Prévention d'erreur UNO** : bouton **UNO** affiché quand il reste 2 cartes ; pénalité si non annoncé au moment requis.
- **Fidélité au thème** : conserver l'univers Ganesha/GANO avant toute convention visuelle Uno générique.

## 3. Identité visuelle (tokens observés)

### Palette
| Rôle | Valeur | Usage |
|---|---|---|
| Fond principal | `#D50032` (`$color-red`) | Fond global de l'application (`body`) |
| Accent marque | `#FFEB3B` (`$color-yellow`) | Dégradé du logo "GANO" |
| Carte jaune | `#f2dc33` | Cartes / indicateur couleur |
| Carte verte | `#71b048` | Cartes / indicateur couleur |
| Carte bleue | `#029ad9` | Cartes / indicateur couleur |
| Carte rouge | `#ed1f21` | Cartes / indicateur couleur |
| Carte noire | `#1e1916` | Dos de carte, jokers, +4 |
| UI sombre | Bootstrap `bg-dark` / `#222` | Header, footer, panneau "Color Selected" |
| Texte principal | `#fff` | Titres, labels, scores |
| Texte secondaire | `#bbb` | Texte des règles |

### Typographie & effets
- **Marque "GANO"** : lettrage bold, contour clair (`-webkit-text-stroke`), dégradé vertical blanc -> jaune, texte transparent pour laisser voir le dégradé.
- **Scores / labels forts** : texte blanc, ombre, contour sombre pour la lisibilité sur fond rouge.
- **Cartes** : chiffres/symboles très contrastés, contour + ombre (`text-shadow`, stroke), police système (`system-ui, Arial, sans-serif`) pour les figures.
- **Texte global** : base `1rem` sur fond rouge.

### Iconographie & assets
- **Ganesha** : `src/assets/img/ganesha.svg` (asset de marque, à conserver).
- **Icônes** : FontAwesome (home, rules, game/diamond, play/stop, trophy, user astronaut/secret, hand pointer, volume, etc.).
- **Logo carte** : motif SVG intégré au dos de carte (visuel distinctif du projet).

## 4. Structure des écrans

### Header (global)
- Barre sombre (`navbar-dark bg-dark`).
- Marque **GANO** à gauche (style wordmark Ganesha/jaune).
- Navigation : **HOME** (`/`), **RULES** (`/rules`), **GAME** (`/game`) avec icônes.

### Footer (global)
- Footer sombre fixe en bas.
- Mention : `©2025 Created by Alexis Degraeve`.

### Accueil (`/welcome`)
- Carte centrale animée (Joker noir) qui se retourne en boucle (`autoAnimation`).
- Clic sur la carte = entrée dans la partie (`/game`).
- Message de bienvenue : "Welcome to GANO", explication courte du concept (Ganesh + UNO, parodie).

### Règles (`/rules`)
- Présentation textuelle des règles basées sur le Uno : but, mise en place, cartes (numéros, actions, wild), déroulé, appel "UNO", fin de partie.
- Rappel visuel du bouton "Say \"Uno\"".
- Même socle visuel (fond rouge, header/footer).

### Partie (`/game`)
- **Barre d'action** : PLAY / STOP.
- **Zone ordinateur** : avatar (`fa-user-astronaut`), nom "Computer", état "I'm playing...", badge "UNO !" quand il reste 2 cartes, score.
- **Talon** : carte visible, indicateur "Color Selected" (carré de couleur actif).
- **Zone humain** : avatar (`fa-user-secret`), nom "Human", score, main de cartes, actions.
- **Actions joueur** : sélection d'une carte (bordure néon jaune), **Play this card**, **SKIP**, **UNO** (contextuel).
- **Modale couleur** : picker 4 couleurs (vert/jaune/bleu/rouge) pour JOKER / +4.
- **États de fin** : alerte succès "Well done! You win!" / alerte danger "Sorry, you lose!".

## 5. Composant carte (coeur du design)
Le composant `uno-playcard` porte l'essentiel de l'identité visuelle.

- **Dimensions** : ~`9rem x 12.5rem`, coins arrondis, ombre portée, fond blanc.
- **Recto** :
  - fond coloré selon la carte (bleu/rouge/vert/jaune/noir) ;
  - ellipse centrale blanche inclinée (`skew`) contenant la valeur/symbole ;
  - valeur rappelée en coin haut gauche et coin bas droite (inversé) ;
  - symboles spécifiques : +2 (deux cartes), +4 (quatre cartes colorées), JOKER (quadrants 4 couleurs), PASSE (ban), INV (flèches).
- **Verso** : fond noir, motif/logo SVG central sur ellipse.
- **Animation** : flip 3D (recto/verso) via `rotateY`; animation automatique sur l'accueil.
- **Interactions** : clic/sélection, support drag & drop prévu dans le composant.

## 6. Interaction de jeu (flux)
1. Le joueur clique **PLAY** -> deck créé/mélangé, 7 cartes distribuées, talon posé.
2. Le joueur sélectionne une carte de sa main (mise en surbrillance jaune) puis clique **Play this card**.
3. Le système valide la carte (couleur/figure/joker/+4) ; si invalide, message d'erreur.
4. Les effets spéciaux s'appliquent (+2, +4, PASSE, JOKER/choix couleur).
5. L'ordinateur joue automatiquement (délai visible, sélection d'une carte valide ou pioche).
6. La partie se termine quand une main est vide.

## 7. Responsive & layout
- Layout basé sur Bootstrap (`container`, `row/col`, utilitaires spacing/flex).
- Main du joueur en flex-wrap avec scroll horizontal possible (`overflow-x: auto`).
- Taille carte réduite en media query (`@media (max-width: 768px)` conserve une carte lisible).
- Footer fixe : prévoir un padding bas suffisant sur les contenus (déjà présent sur les règles).

## 8. Points d'attention (état actuel)
- Le texte contient quelques variations d'encodage/caractères selon les fichiers (à normaliser avec prudence si modification).
- Le jeu est pensé pour un humain vs un ordinateur (pas de multijoueur).
- Certaines règles/effets sont fidèles au code actuel ; toute évolution doit rester cohérente avec les règles Uno annoncées et le design Ganesha.

## 9. Règle de conception à respecter
> Toute nouvelle UI doit s'intégrer au style **GANO / Ganesha** : fond rouge profond, accents jaune lumineux, cartes colorées contrastées, typographie lisible et expressive, ambiance ludique. Ne pas introduire un design neutre qui diluerait l'identité du projet.
