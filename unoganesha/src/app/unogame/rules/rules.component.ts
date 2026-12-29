import { Component } from '@angular/core';
import { LanguageService } from 'src/app/unocommon/language.service';

@Component({
  selector: 'uno-rules',
  templateUrl: './rules.component.html',
  styleUrl: './rules.component.scss',
  standalone: false
})
export class RulesComponent {
  constructor(public lang: LanguageService) {}
}
