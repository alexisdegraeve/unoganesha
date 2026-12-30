export type Lang = 'en' | 'fr';

const DICT: Record<Lang, Record<string, string>> = {
  en: {
    home: 'HOME',
    rules: 'RULES',
    game: 'GAME',
    play: 'NEW GAME',
    stop: 'STOP',
    your_turn: 'Your turn',
    computer_turn: "Computer's turn",
    played: 'played',
    drew_card: 'drew a card',
    chose_color: 'chose color',
    history: 'Action history',
    welcome_title: 'Welcome to',
    welcome_ready: 'Ready to play?',
    welcome_click: 'Click the card to start the game.',
    welcome_quezako: 'Quezako?',
    welcome_quezako_text: 'is a mix of Ganesh and UNO, a playful twist on the classic Uno game.',
    you_win: 'Congratulations, you win!',
    you_win_sub: 'Ganesha smiles upon you.',
    you_lose: 'The computer wins this round!',
    you_lose_sub: 'Take a breath, shuffle, and try again.',
    computer: 'Computer',
    human: 'You',
    score: 'Score',
    talon: 'Discard pile',
    color_selected: 'Color selected',
    im_playing: "I'm thinking...",
    ready_player: 'Your turn — click a card to play, or draw.',
    uno_btn: 'UNO',
    skip_btn: 'Skip',
    draw_btn: 'Draw a card',
    draw_hint: 'No playable card?',
    play_card_btn: 'Play this card',
    play_this_card: 'Play this card',
    play_hint: 'Click a card to play it directly',
    wrong_card: 'This card cannot be played.',
    no_playable: 'No playable card — use Skip.',
    choose_color: 'Choose a color:',
    rules_goal_title: 'Goal',
    rules_goal: 'Be the first to get rid of all your cards.',
    rules_setup_title: 'Setup',
    rules_setup_1: 'Each player starts with 7 cards.',
    rules_setup_2: 'The remaining cards form the draw pile. The top card starts the discard pile.',
    rules_cards_title: 'Cards',
    rules_cards_num: 'Number cards: 0 to 9 in four colors (Red, Yellow, Green, Blue).',
    rules_cards_action: 'Action cards:',
    rules_skip: 'Skip: the next player loses their turn.',
    rules_reverse: 'Reverse: reverses direction (in 2 players, acts like Skip).',
    rules_draw2: 'Draw Two: the next player draws 2 cards and loses their turn.',
    rules_wild: 'Wild cards:',
    rules_wild_choose: 'Wild: choose the next color.',
    rules_wild4: 'Wild Draw Four: choose the color and the next player draws 4 cards and loses their turn.',
    rules_how_title: 'How to play',
    rules_how_1: 'On your turn, play a card matching the color or the value of the discard pile.',
    rules_how_2: 'If you cannot play, draw a card. If it is playable you may play it, otherwise your turn ends.',
    rules_uno_title: 'UNO call',
    rules_uno_text: 'When you have only one card left, you must call "UNO!" before playing your last card. If you forget, you draw a penalty card.',
    rules_uno_btn_hint: 'When you have 2 cards left, the UNO button appears. Click it to announce UNO.',
    rules_end_title: 'End of game',
    rules_end: 'The round ends when a player has no cards left. Points are counted from cards remaining in the opponent hand.',
    say_uno: 'Say "UNO"',
    click_to_play: 'Click to play',
  },
  fr: {
    home: 'ACCUEIL',
    rules: 'RÈGLES',
    game: 'JEU',
    play: 'NOUVELLE PARTIE',
    stop: 'STOP',
    your_turn: 'À toi de jouer',
    computer_turn: "Tour de l'ordinateur",
    played: 'a joué',
    drew_card: 'a pioché une carte',
    chose_color: 'a choisi la couleur',
    history: 'Historique des actions',
    welcome_title: 'Bienvenue sur',
    welcome_ready: 'Prêt à jouer ?',
    welcome_click: 'Clique sur la carte pour lancer la partie.',
    welcome_quezako: 'Quezako ?',
    welcome_quezako_text: 'est un mélange de Ganesh et UNO, une version ludique du Uno classique.',
    you_win: 'Bravo, tu as gagné !',
    you_win_sub: 'Ganesha te sourit.',
    you_lose: "L'ordinateur gagne cette manche !",
    you_lose_sub: 'Respire, mélange, et retente ta chance.',
    computer: 'Ordinateur',
    human: 'Toi',
    score: 'Score',
    talon: 'Talon',
    color_selected: 'Couleur choisie',
    im_playing: 'Je réfléchis...',
    ready_player: 'À toi — clique une carte pour jouer, ou pioche.',
    uno_btn: 'UNO',
    skip_btn: 'Passer',
    draw_btn: 'Piocher une carte',
    draw_hint: 'Aucune carte jouable ?',
    play_card_btn: 'Jouer cette carte',
    play_this_card: 'Jouer cette carte',
    play_hint: 'Clique sur une carte pour la jouer directement',
    wrong_card: 'Cette carte ne peut pas être jouée.',
    no_playable: 'Aucune carte jouable — utilise Passer.',
    choose_color: 'Choisis une couleur :',
    rules_goal_title: 'Objectif',
    rules_goal: "Être le premier à se débarrasser de toutes ses cartes.",
    rules_setup_title: 'Mise en place',
    rules_setup_1: 'Chaque joueur commence avec 7 cartes.',
    rules_setup_2: "Le reste forme la pioche. La première carte lance le talon.",
    rules_cards_title: 'Les cartes',
    rules_cards_num: 'Cartes numérotées : 0 à 9 en quatre couleurs (Rouge, Jaune, Vert, Bleu).',
    rules_cards_action: "Cartes action :",
    rules_skip: 'Passe ton tour : le joueur suivant perd son tour.',
    rules_reverse: 'Inversion : inverse le sens (à 2 joueurs, équivaut à un Passe).',
    rules_draw2: '+2 : le joueur suivant pioche 2 cartes et perd son tour.',
    rules_wild: 'Jokers :',
    rules_wild_choose: 'Joker : choisis la prochaine couleur.',
    rules_wild4: '+4 : choisis la couleur et le joueur suivant pioche 4 cartes et perd son tour.',
    rules_how_title: 'Comment jouer',
    rules_how_1: 'À ton tour, joue une carte de la même couleur ou de la même valeur que le talon.',
    rules_how_2: "Si tu ne peux pas jouer, pioche une carte. Si elle est jouable, joue-la, sinon passe.",
    rules_uno_title: 'Le "UNO"',
    rules_uno_text: "Quand il ne te reste qu'une carte, tu dois annoncer \"UNO !\" avant de jouer ta dernière carte. Si tu oublies, tu pioches une carte de pénalité.",
    rules_uno_btn_hint: "Quand il te reste 2 cartes, le bouton UNO apparaît. Clique dessus pour annoncer UNO.",
    rules_end_title: 'Fin de partie',
    rules_end: "La manche se termine quand un joueur n'a plus de cartes. Les points sont comptés selon les cartes restantes chez l'adversaire.",
    say_uno: 'Dire "UNO"',
    click_to_play: 'Clique pour jouer',
  }
};

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private langSubject = new BehaviorSubject<Lang>('en');
  lang$ = this.langSubject.asObservable();

  get lang(): Lang { return this.langSubject.value; }

  setLang(lang: Lang) { this.langSubject.next(lang); localStorage.setItem('gano-lang', lang); }

  toggle() { this.setLang(this.lang === 'en' ? 'fr' : 'en'); }

  constructor() {
    const saved = localStorage.getItem('gano-lang') as Lang | null;
    if (saved === 'en' || saved === 'fr') this.langSubject.next(saved);
  }

  t(key: string): string {
    return DICT[this.lang][key] ?? DICT['en'][key] ?? key;
  }
}
