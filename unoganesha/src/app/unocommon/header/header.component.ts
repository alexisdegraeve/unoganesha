import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../language.service';
import { GameService } from '../game.service';

@Component({
    selector: 'uno-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    standalone: false
})
export class HeaderComponent {
  constructor(public lang: LanguageService, public router: Router, private gameService: GameService) { }

  get isGameRoute(): boolean {
    return this.router.url.startsWith('/game');
  }

  newGame(event: Event) {
    event.preventDefault();
    if (this.isGameRoute) {
      this.gameService.requestRestart();
    } else {
      this.router.navigateByUrl('/game');
    }
  }
}
