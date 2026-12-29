import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ColorUno } from '../Enum/color';
import { LanguageService } from '../language.service';

@Component({
    selector: 'uno-pickcolor',
    templateUrl: './pickcolor.component.html',
    styleUrls: ['./pickcolor.component.scss'],
    standalone: false
})
export class PickcolorComponent {
  @Output() colorChoose = new EventEmitter<ColorUno>();
  @Input() showPicker = false;
  colorUno: typeof ColorUno = ColorUno;

  constructor(public lang: LanguageService) { }

  setColor(colorUno: ColorUno) {
    this.colorChoose.emit(colorUno);
  }
}
