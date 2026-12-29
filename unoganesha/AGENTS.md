# AGENTS.md — GANO (Uno Ganesha)

## Aperçu du projet
- **Nom** : GANO (Uno Ganesha) — un jeu de cartes basé sur les règles du Uno, avec une identité visuelle Ganesha.
- **Concept** : « GANO » est un mélange de **Ganesh** et **UNO**, une parodie/relecture du jeu Uno classique.
- **Auteur / design** : design réalisé par Alexis Degraeve (voir footer). L'identité visuelle Ganesha est centrale au projet.
- **Type** : application web Angular (SPA), jeu solo (Humain vs Ordinateur).

## Stack technique
- **Framework** : Angular 19 (`@angular/core` ^19.2.3), TypeScript ~5.8.2.
- **UI** : SCSS, Bootstrap 5.1.3, FontAwesome 6 (`@fortawesome/fontawesome-free` + `angular-fontawesome`).
- **Réactivité** : RxJS 7.5 (utilisation de `Subject` pour les événements de jeu).
- **Tests** : Karma + Jasmine (`ng test`).
- **Préfixe de composants** : `uno` (défini dans `angular.json`).

## Commandes
- `npm start` / `ng serve` : serveur de dev sur `http://localhost:4200/`.
- `npm run build` / `ng build` : build de production (sortie `dist/unoganesha`).
- `npm test` / `ng test` : tests unitaires (Karma).
- `npm run watch` : build en mode watch (development).

## Structure du projet
```
src/
  index.html                 # Point d'entrée (lang="en", titre "Uno Ganesha")
  styles.scss                # Styles globaux (fond rouge, palette, spacers)
  assets/
    img/ganesha.svg          # Illustration Ganesha
  app/
    app.module.ts            # Module racine (BrowserModule, UnocommonModule, routing, FontAwesome)
    app-routing.module.ts    # Lazy-load de UnogameModule sur ''
    app.component.*          # Shell avec <router-outlet>
    unocommon/               # Module partagé (composants/UI/model/enum réutilisables)
      Enum/
        color.ts             # ColorUno: Blue, Red, Green, Yellow, Black
        figure.ts            # FigureUno: NUM0-9, PLUS2, INV, PASSE, JOKER, PLUS4
      Model/
        carduno.ts           # ICardUno { figure, color, showBack }
      playcard/              # Composant carte (affichage recto/verso, couleurs, symboles)
      pickcolor/             # Modal de sélection de couleur (joker/+4)
      header/                # Barre de navigation (HOME / RULES / GAME), marque "GANO"
      footer/                # Footer fixe (copyright Alexis Degraeve)
      unocommon.module.ts
    unogame/                 # Module fonctionnel du jeu
      welcome/               # Page d'accueil (carte animée cliquable, message de bienvenue)
      game/                  # Logique + UI de partie (Humain vs Ordinateur)
      rules/                 # Page des règles
      unogame.module.ts      # Routes: ''|welcome -> Welcome, game -> Game, rules -> Rules
```

## Routes
- `/` ou `/welcome` : écran d'accueil.
- `/game` : partie.
- `/rules` : règles du jeu.

## Modèle de jeu (domaine)
- **Carte** (`ICardUno`) : `figure` (FigureUno), `color` (ColorUno), `showBack` (bool).
- **Couleurs** : Blue, Red, Green, Yellow, Black (Black pour jokers/+4).
- **Figures** : nombres 0-9, `PLUS2` (+2), `INV` (inversion), `PASSE` (passe ton tour), `JOKER` (wild), `PLUS4` (+4 wild).
- **Deck** (`game.component.ts`) : pour chaque couleur 2 séries 0-12 (0-9, +2, INV, PASSE) + 4 JOKER + 4 PLUS4 (noirs). Mélange par Fisher-Yates simple.
- **Distribution** : 7 cartes par joueur, 1 carte sur le talon.
- **Joueurs** : `player1` = humain, `player2` = ordinateur. Tour courant via `realplayer` (bool).

## Règles implémentées (résumé)
- Jouer une carte de même **couleur** ou même **figure**, ou un **JOKER / +4**.
- Après un JOKER/+4, la couleur choisie s'applique au talon (`selectColor` dérivé de la couleur du talon).
- **+2** : le joueur adverse pioche 2 cartes.
- **+4** : choix de couleur + l'adversaire pioche 4 cartes.
- **PASSE** : l'adversaire perd son tour.
- **INV** : présent dans le deck/UI (symbole inversion) ; le comportement suit la logique codée dans `game.component.ts`.
- **UNO** : quand il reste 2 cartes au joueur humain, un bouton "UNO" apparaît ; s'il joue sa dernière carte sans avoir cliqué "UNO", il pioche 1 carte de pénalité.
- **Fin** : message "Well done! You win!" si la main du joueur 1 est vide, "Sorry, you lose!" si la main de l'ordinateur est vide.
- **Score** : nombres = valeur faciale ; +2/INV/PASSE = 20 ; JOKER/+4 = 50.

## Conventions & notes pour les agents
- Respecter le thème visuel **Ganesha** existant (palette rouge/jaune/noir, style des cartes, marque GANO). Ne pas remplacer par un style Uno générique.
- Conserver le préfixe `uno-` pour les sélecteurs de composants.
- Les composants actuels sont déclarés en `standalone: false` (style module Angular classique du projet).
- Les styles globaux sont dans `src/styles.scss` ; les styles de cartes/couleurs sont définis en SCSS (variables `$card-yellow/green/blue/red/black`).
- Le routing du jeu est dans `src/app/unogame/unogame.module.ts`.
- La logique de partie est centralisée dans `src/app/unogame/game/game.component.ts`.
- Voir `docs/ux.md` pour la référence UX/design détaillée.
