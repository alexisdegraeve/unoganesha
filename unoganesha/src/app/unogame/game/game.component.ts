import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { ColorUno } from 'src/app/unocommon/Enum/color';
import { FigureUno } from 'src/app/unocommon/Enum/figure';
import { ICardUno } from 'src/app/unocommon/Model/carduno';
import { LanguageService } from 'src/app/unocommon/language.service';
import { GameService } from 'src/app/unocommon/game.service';

@Component({
    selector: 'uno-game',
    templateUrl: './game.component.html',
    styleUrls: ['./game.component.scss'],
    standalone: false
})
export class GameComponent implements OnInit, OnDestroy {
  colorUno: typeof ColorUno = ColorUno;
  figureUno: typeof FigureUno = FigureUno;

  gamecard: Array<ICardUno> = [];
  player1: Array<ICardUno> = [];
  player2: Array<ICardUno> = [];
  cardTalon: Array<ICardUno> = [];

  realplayer = true;
  showback = false;
  changePlayer = new Subject<boolean>();
  changeTalon = new Subject<ICardUno>();
  private sub?: Subscription;
  private restartSub?: Subscription;

  isSayuno = false;
  showPickColor = false;
  pendingJoker = false;
  private computerThinking = false;
  private pendingComputerReplay = false;

  score_player1 = 0;
  score_player2 = 0;

  cardSelect: ICardUno | undefined = undefined;
  cardSelectIndex = -1;
  wrongCard = false;
  isStartGame = false;
  winner: 'human' | 'computer' | null = null;
  history: string[] = [];

  constructor(public lang: LanguageService, private gameService: GameService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.sub = this.changePlayer.subscribe((realplayer) => {
      if (!realplayer && this.isStartGame && !this.winner) {
        this.computerPlay();
      }
    });
    this.restartSub = this.gameService.restart$.subscribe(() => {
      this.startGame();
    });
    this.startGame();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.restartSub?.unsubscribe();
  }

  startGame(): void {
    this.resetState();
    this.initCards();
    this.shuffleCards();
    this.distributeCard();
    this.setTalonCard();
    this.firstTimeNoPlayer();
    this.isStartGame = true;
  }

  stopGame() {
    this.isStartGame = false;
    this.winner = null;
    this.computerThinking = false;
    this.pendingComputerReplay = false;
  }

  private resetState() {
    this.gamecard = [];
    this.player1 = [];
    this.player2 = [];
    this.cardTalon = [];
    this.realplayer = true;
    this.showback = false;
    this.isSayuno = false;
    this.showPickColor = false;
    this.pendingJoker = false;
    this.computerThinking = false;
    this.pendingComputerReplay = false;
    this.score_player1 = 0;
    this.score_player2 = 0;
    this.cardSelect = undefined;
    this.cardSelectIndex = -1;
    this.wrongCard = false;
    this.winner = null;
    this.history = [];
  }

  initCards() {
    for (let i = 0; i < 4; i++) {
      this.addCard(0, 13, i);
      this.addCard(1, 13, i);
    }
    this.addExtraCard(4, this.figureUno.JOKER);
    this.addExtraCard(4, this.figureUno.PLUS4);
  }

  addCard(start: number, total: number, color: ColorUno) {
    for (let j = start; j < total; j++) {
      const card: ICardUno = { figure: j, color: color, showBack: true };
      this.gamecard.push(card);
    }
  }

  addExtraCard(total: number, figure: FigureUno) {
    for (let j = 0; j < total; j++) {
      const card: ICardUno = { figure: figure, color: ColorUno.Black, showBack: true };
      this.gamecard.push(card);
    }
  }

  shuffleCards() {
    for (let index = this.gamecard.length - 1; index > 0; index--) {
      const j = Math.floor(Math.random() * (index + 1));
      const swap = this.gamecard[j];
      this.gamecard[j] = this.gamecard[index];
      this.gamecard[index] = swap;
    }
  }

  distributeCard() {
    this.player1 = this.gamecard.splice(0, 7);
    this.player2 = this.gamecard.splice(0, 7);
  }

  setTalonCard() {
    const lastCard = this.gamecard.pop();
    if (lastCard) {
      this.cardTalon.push(lastCard);
      this.changeTalon.next(lastCard);
    }
  }

  private ensureDeck() {
    if (this.gamecard.length > 0) return;
    if (this.cardTalon.length <= 1) return;
    const top = this.cardTalon.pop() as ICardUno;
    const rest = this.cardTalon.splice(0, this.cardTalon.length);
    this.gamecard = rest;
    this.shuffleCards();
    this.cardTalon = [top];
  }

  pickCard() { /* talon click - no-op */ }

  passCardFromHuman() {
    if (this.winner || this.showPickColor) return;
    if (!this.realplayer) {
      // recovery: unblock stuck computer turn
      this.computerThinking = false;
      this.pendingComputerReplay = false;
      this.realplayer = true;
      this.cdr.detectChanges();
      return;
    }
    this.takeCardNoChoice(this.player1);
    this.wrongCard = false;
    this.cardSelectIndex = -1;
    this.addHistory('human', this.lang.t('drew_card'));
    this.changeUser(false);
  }

  backSideTalonEvent(event: boolean) { this.showback = event; }
  putCardPlayer1Event(_selectCard: ICardUno) { }

  private timeStamp(): string {
    const d = new Date();
    const pad = (n: number, w = 2) => String(n).padStart(w, '0');
    const cc = String(Math.floor(d.getMilliseconds() / 10)).padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${cc}`;
  }

  private addHistory(actor: 'human' | 'computer', text: string) {
    const who = actor === 'human' ? this.lang.t('human') : this.lang.t('computer');
    const entry = `[${this.timeStamp()}] ${who}: ${text}`;
    this.history = [entry, ...this.history].slice(0, 12);
  }

  private figureName(f: FigureUno): string {
    if (f <= 9) return String(f);
    switch (f) {
      case FigureUno.PLUS2: return '+2';
      case FigureUno.INV: return this.lang.lang === 'fr' ? 'Inversion' : 'Reverse';
      case FigureUno.PASSE: return this.lang.lang === 'fr' ? 'Passe' : 'Skip';
      case FigureUno.JOKER: return this.lang.lang === 'fr' ? 'Joker' : 'Wild';
      case FigureUno.PLUS4: return '+4';
      default: return String(f);
    }
  }

  private colorName(c: ColorUno): string {
    const fr = this.lang.lang === 'fr';
    switch (c) {
      case ColorUno.Blue: return fr ? 'Bleu' : 'Blue';
      case ColorUno.Red: return fr ? 'Rouge' : 'Red';
      case ColorUno.Green: return fr ? 'Vert' : 'Green';
      case ColorUno.Yellow: return fr ? 'Jaune' : 'Yellow';
      default: return '';
    }
  }

  private cardLabel(card: ICardUno): string {
    const fig = this.figureName(card.figure);
    if (card.figure === this.figureUno.JOKER || card.figure === this.figureUno.PLUS4) return fig;
    return `${this.colorName(card.color)} ${fig}`;
  }

  private finishIfWinner() {
    if (this.player1.length === 0) { this.winner = 'human'; this.isStartGame = true; this.addHistory('human', this.lang.t('you_win')); return true; }
    if (this.player2.length === 0) { this.winner = 'computer'; this.isStartGame = true; this.addHistory('computer', this.lang.t('you_lose')); return true; }
    return false;
  }

  cardRemoveEvent(index: number, playerCards: ICardUno[]) {
    if (index < 0 || this.winner) return;
    const cardRemove: ICardUno = { ...playerCards[index] };
    this.cardTalon.push(cardRemove);
    this.changeTalon.next(cardRemove);
    playerCards.splice(index, 1);
    this.addHistory(this.realplayer ? 'human' : 'computer', `${this.lang.t('played')} ${this.cardLabel(cardRemove)}`);

    if (this.finishIfWinner()) return;

    if (this.realplayer) {
      this.changeScore(cardRemove, true);

      if (playerCards.length === 1 && !this.isSayuno) {
        this.takeCardNoChoice(this.player1);
      }
      if (this.player1.length > 2) this.isSayuno = false;

      if (cardRemove.figure === this.figureUno.PLUS2) {
        this.takeCardNoChoice(this.player2);
        this.takeCardNoChoice(this.player2);
      }
      if (cardRemove.figure === this.figureUno.PLUS4) {
        this.showPickColor = true;
        this.pendingJoker = false;
        this.takeCardNoChoice(this.player2);
        this.takeCardNoChoice(this.player2);
        this.takeCardNoChoice(this.player2);
        this.takeCardNoChoice(this.player2);
        return; // human keeps turn after +4 in 2 players
      }
      if (cardRemove.figure === this.figureUno.JOKER) {
        this.showPickColor = true;
        this.pendingJoker = true;
        return; // wait for color choice, then pass turn
      }

      if (!(cardRemove.figure === this.figureUno.PLUS2 || cardRemove.figure === this.figureUno.PASSE || cardRemove.figure === this.figureUno.INV)) {
        this.changeUser(false);
      }
      // PASS / INV / PLUS2 in 2 players => human plays again
      return;
    }

    // computer played
    this.changeScore(cardRemove, false);
    if (cardRemove.figure === this.figureUno.PLUS2) {
      this.takeCardNoChoice(this.player1);
      this.takeCardNoChoice(this.player1);
      // computer plays again (2 players)
      this.scheduleComputerReplay();
      return;
    }
    if (cardRemove.figure === this.figureUno.PASSE || cardRemove.figure === this.figureUno.INV) {
      this.scheduleComputerReplay();
      return;
    }
    if (cardRemove.figure === this.figureUno.PLUS4) {
      this.randomColor();
      this.takeCardNoChoice(this.player1);
      this.takeCardNoChoice(this.player1);
      this.takeCardNoChoice(this.player1);
      this.takeCardNoChoice(this.player1);
      this.scheduleComputerReplay();
      return;
    }
    if (cardRemove.figure === this.figureUno.JOKER) {
      this.randomColor();
    }
    // normal card or joker => human turn
    this.changeUser(true);
  }

  private scheduleComputerReplay() {
    if (this.winner || this.pendingComputerReplay) return;
    this.pendingComputerReplay = true;
    this.cdr.detectChanges();
    setTimeout(() => {
      this.pendingComputerReplay = false;
      if (!this.realplayer && !this.winner && this.isStartGame) {
        if (this.computerThinking) {
          // computerPlay is still running; wait for it to finish then replay
          this.scheduleComputerReplay();
          return;
        }
        this.cdr.detectChanges();
        void this.computerPlay();
      } else {
        this.cdr.detectChanges();
      }
    }, 700);
  }

  changeScore(card: ICardUno, player1 = true) {
    let points = 0;
    if (card.figure < 10) points = +card.figure;
    else if (card.figure === this.figureUno.PLUS2 || card.figure === this.figureUno.INV || card.figure === this.figureUno.PASSE) points = 20;
    else if (card.figure === this.figureUno.JOKER || card.figure === this.figureUno.PLUS4) points = 50;
    if (player1) this.score_player1 += points;
    else this.score_player2 += points;
  }

  takeCardNoChoice(player: ICardUno[]) {
    this.ensureDeck();
    const removecard = this.gamecard.pop();
    if (removecard != null) {
      player.push(removecard);
    }
  }

  lastCardTalon() {
    return this.cardTalon[this.cardTalon.length - 1];
  }

  delay(n: number) {
    return new Promise(function (resolve) { setTimeout(resolve, n * 1000); });
  }

  private canPlay(card: ICardUno, last: ICardUno): boolean {
    if (!last) return true;
    if (card.figure === this.figureUno.JOKER || card.figure === this.figureUno.PLUS4) return true;
    if (card.color === last.color) return true;
    if (card.figure === last.figure) return true;
    return false;
  }

  private chooseBestColor(hand: ICardUno[]): ColorUno {
    const counts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0 };
    for (const c of hand) {
      if (c.color >= 0 && c.color <= 3) counts[c.color] = (counts[c.color] || 0) + 1;
    }
    let best: ColorUno = ColorUno.Blue;
    let bestCount = -1;
    for (const k of [ColorUno.Blue, ColorUno.Red, ColorUno.Green, ColorUno.Yellow]) {
      if (counts[k] > bestCount) { bestCount = counts[k]; best = k; }
    }
    return best;
  }

  computerPlay() {
    if (this.computerThinking || this.realplayer || this.winner || !this.isStartGame) return;
    this.computerThinking = true;
    this.cdr.detectChanges();
    const safety = setTimeout(() => {
      if (this.computerThinking && !this.realplayer && !this.winner && this.isStartGame) {
        this.computerThinking = false;
        this.pendingComputerReplay = false;
        this.realplayer = true;
        this.cdr.detectChanges();
      }
    }, 5000);

    setTimeout(() => {
      try {
        if (this.realplayer || this.winner) return;
        const lastcard = this.lastCardTalon();
        if (!lastcard) {
          this.changeUser(true);
          return;
        }
        const playable = this.player2
          .map((card, index) => ({ card, index }))
          .filter(x => this.canPlay(x.card, lastcard));

        let selected: { card: ICardUno; index: number } | null = null;
        if (playable.length > 0) {
          const nonWild = playable.filter(x => x.card.figure !== this.figureUno.JOKER && x.card.figure !== this.figureUno.PLUS4);
          const wilds = playable.filter(x => x.card.figure === this.figureUno.JOKER || x.card.figure === this.figureUno.PLUS4);
          const actions = nonWild.filter(x => x.card.figure >= 10);
          const numbers = nonWild.filter(x => x.card.figure < 10);
          const pool = actions.length > 0 ? actions : (numbers.length > 0 ? numbers : wilds);
          selected = pool[Math.floor(Math.random() * pool.length)] || null;
        }

        if (selected) {
          selected.card.showBack = false;
          this.cardRemoveEvent(selected.index, this.player2);
        } else {
          this.takeCardNoChoice(this.player2);
          this.addHistory('computer', this.lang.t('drew_card'));
          this.changeUser(true);
        }
      } catch {
        this.pendingComputerReplay = false;
        if (!this.winner) {
          this.realplayer = true;
        }
      } finally {
        clearTimeout(safety);
        this.computerThinking = false;
        if (!this.realplayer && !this.winner && this.isStartGame && !this.pendingComputerReplay) {
          this.realplayer = true;
        }
        this.cdr.detectChanges();
      }
    }, 1200);
  }

  private endComputerTurn() {
    this.pendingComputerReplay = false;
    this.computerThinking = false;
    this.realplayer = true;
    this.cdr.detectChanges();
  }

  changeUser(next: boolean) {
    if (next) {
      this.pendingComputerReplay = false;
      this.computerThinking = false;
    }
    this.realplayer = next;
    this.cdr.detectChanges();
    if (!next) {
      this.changePlayer.next(this.realplayer);
    }
  }

  colorChoose(color: ColorUno) {
    if (this.cardTalon.length === 0) return;
    this.cardTalon[this.cardTalon.length - 1].color = color;
    this.showPickColor = false;
    this.addHistory('human', `${this.lang.t('chose_color')} ${this.colorName(color)}`);
    if (this.pendingJoker) {
      this.pendingJoker = false;
      this.changeUser(false);
    }
    // PLUS4: human keeps turn in 2 players
  }

  sayUno() { this.isSayuno = true; }

  randomColor() {
    const hand = this.player2;
    const best = this.chooseBestColor(hand);
    this.cardTalon[this.cardTalon.length - 1].color = best;
    this.addHistory('computer', `${this.lang.t('chose_color')} ${this.colorName(best)}`);
  }

  firstTimeNoPlayer() {
    const lastCard = this.lastCardTalon();
    if (lastCard) {
      if (lastCard.figure === FigureUno.PLUS4 || lastCard.figure === FigureUno.JOKER) {
        const colors = [ColorUno.Blue, ColorUno.Red, ColorUno.Green, ColorUno.Yellow];
        this.cardTalon[this.cardTalon.length - 1].color = colors[Math.floor(Math.random() * 4)];
      }
    }
  }

  selectPickCard() { /* kept for compat; direct play used */ }
  unSelectCard() { }

  checkSelectCard(indexCardPlayer: number) {
    return (indexCardPlayer === this.cardSelectIndex);
  }

  get isSelectedCard() { return this.cardSelectIndex > -1; }

  selectCardPlayer1Index(indexCardPlayer: number) {
    this.playCard(indexCardPlayer);
  }

  playCard(indexCardPlayer: number) {
    if (this.winner || this.showPickColor) return;
    if (!this.realplayer) {
      if (!this.computerThinking && !this.pendingComputerReplay) {
        // recovery from stuck state
        this.realplayer = true;
      } else {
        return;
      }
    }
    if (this.realplayer && !this.showPickColor && !this.hasPlayableCard) { return; }
    if (indexCardPlayer < 0 || indexCardPlayer >= this.player1.length) return;
    this.wrongCard = false;
    this.cardSelectIndex = indexCardPlayer;

    const data: ICardUno = { ...this.player1[this.cardSelectIndex] };
    const lastCard: ICardUno = { ...this.lastCardTalon() };

    if (this.player1.length > 2) this.isSayuno = false;

    if (this.canPlay(data, lastCard)) {
      this.cardRemoveEvent(this.cardSelectIndex, this.player1);
      this.cardSelectIndex = -1;
      this.wrongCard = false;
    } else {
      this.wrongCard = true;
      const badIndex = indexCardPlayer;
      setTimeout(() => {
        if (this.cardSelectIndex === badIndex) {
          this.wrongCard = false;
          this.cardSelectIndex = -1;
        }
      }, 650);
    }
  }

  player1CheckCard() {
    if (this.cardSelectIndex >= 0) this.playCard(this.cardSelectIndex);
  }

  get selectColor(): ColorUno {
    const last = this.cardTalon[this.cardTalon.length - 1];
    return last ? last.color : ColorUno.Black;
  }

  get isComputerThinking(): boolean {
    return this.computerThinking || this.pendingComputerReplay;
  }

  get hasPlayableCard(): boolean {
    const last = this.lastCardTalon();
    if (!last || this.player1.length === 0) return false;
    return this.player1.some(c => this.canPlay(c, last));
  }

  canPlayThisCard(card: ICardUno): boolean {
    const last = this.lastCardTalon();
    if (!last) return false;
    return this.canPlay(card, last);
  }
}
