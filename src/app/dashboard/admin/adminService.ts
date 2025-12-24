import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../../models/Prodotto';
import { OrdineAdmin } from '../../models/OrdineAdmin';

@Injectable({
  providedIn: 'root',
})
export class AdminService {

  private baseUrl = 'http://localhost:8080/admin';

  constructor(private http: HttpClient) {}

  

  

  // Modifica prodotto
  modificaProdotto(id: number, prodotto: Prodotto): Observable<Prodotto> {
    return this.http.put<Prodotto>(
      `${this.baseUrl}/modificaProdotto/${id}`,
      prodotto,
    );
  }

  // Aggiungi prodotto
  aggiungiProdotto(prodotto: Prodotto): Observable<Prodotto> {
    return this.http.post<Prodotto>(
      `${this.baseUrl}/aggiungiProdotto`,
      prodotto,
    );
  }

  // Cancella prodotto
  cancellaProdotto(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/cancellaProdotto/${id}`,
    );
  }

  // Lista ordini
  elencaOrdini(): Observable<OrdineAdmin[]> {
    return this.http.get<OrdineAdmin[]>(`${this.baseUrl}/elencaOrdini`, );
  }
}