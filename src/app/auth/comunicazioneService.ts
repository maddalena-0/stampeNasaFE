import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ComunicazioneService {
  evento = new Subject<boolean>();

  emetti(val: boolean) {
    this.evento.next(val);
  }
}