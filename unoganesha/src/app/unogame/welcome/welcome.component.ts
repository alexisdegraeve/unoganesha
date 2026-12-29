import { Component, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ColorUno } from 'src/app/unocommon/Enum/color';
import { FigureUno } from 'src/app/unocommon/Enum/figure';
import { ICardUno } from 'src/app/unocommon/Model/carduno';
import { LanguageService } from 'src/app/unocommon/language.service';

@Component({
    selector: 'uno-welcome',
    templateUrl: './welcome.component.html',
    styleUrls: ['./welcome.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class WelcomeComponent {
  card: ICardUno = { figure: FigureUno.JOKER, color: ColorUno.Black, showBack: false };
  showBackSide = false;
  starting = false;

  constructor(private router: Router, public lang: LanguageService) {}

  startGame() {
    if (this.starting) return;
    this.starting = true;
    this.showBackSide = true;
    setTimeout(() => this.router.navigate(['/game']), 900);
  }
}
