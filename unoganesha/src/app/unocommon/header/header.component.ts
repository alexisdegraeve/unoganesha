import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
    selector: 'uno-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    standalone: false
})
export class HeaderComponent {
  constructor(public lang: LanguageService) { }
}
