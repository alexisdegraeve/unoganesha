import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GameService {
  private restartSubject = new Subject<void>();
  restart$ = this.restartSubject.asObservable();

  requestRestart() {
    this.restartSubject.next();
  }
}
