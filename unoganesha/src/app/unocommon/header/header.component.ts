import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'uno-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HeaderComponent implements OnInit {


  constructor() { }

  ngOnInit(): void {
  }



}
