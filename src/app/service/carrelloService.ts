import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Prodotto } from '../models/Prodotto';

export interface CarrelloItem {
  prodotto: Prodotto;
  quantita: number;
}

@Injectable({ providedIn: 'root' })
export class CarrelloService {
  private _items = new BehaviorSubject<CarrelloItem[]>([]);
  items$ = this._items.asObservable();

  aggiungi(prodotto: Prodotto): void {
    const current = this._items.getValue();
    const idx = current.findIndex(i => i.prodotto.idProdotto === prodotto.idProdotto);
    if (idx >= 0) {
      const updated = [...current];
      updated[idx] = { ...updated[idx], quantita: updated[idx].quantita + 1 };
      this._items.next(updated);
    } else {
      this._items.next([...current, { prodotto, quantita: 1 }]);
    }
  }

  decrementa(idProdotto: number): void {
    const current = this._items.getValue();
    const idx = current.findIndex(i => i.prodotto.idProdotto === idProdotto);
    if (idx < 0) return;
    if (current[idx].quantita === 1) {
      this.rimuovi(idProdotto);
    } else {
      const updated = [...current];
      updated[idx] = { ...updated[idx], quantita: updated[idx].quantita - 1 };
      this._items.next(updated);
    }
  }

  rimuovi(idProdotto: number): void {
    this._items.next(this._items.getValue().filter(i => i.prodotto.idProdotto !== idProdotto));
  }

  svuota(): void {
    this._items.next([]);
  }

  get totale(): number {
    return this._items.getValue().reduce((sum, i) => sum + i.prodotto.prezzo * i.quantita, 0);
  }

  get count(): number {
    return this._items.getValue().reduce((sum, i) => sum + i.quantita, 0);
  }
}
