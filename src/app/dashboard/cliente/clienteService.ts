import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../../models/Prodotto';
import { Ordine } from '../../models/Ordine';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private baseUrl = 'http://localhost:8080/cliente';

  constructor(private http: HttpClient) {}

  // Lista prodotti disponibili
  elencaProdotti(): Observable<Prodotto[]> {
    return this.http.get<Prodotto[]>(`${this.baseUrl}/elencaProdotti`);
  }

  // Crea un nuovo ordine
  creaOrdine(idProdotto: number, body: any): Observable<Ordine> {
    return this.http.post<Ordine>(`${this.baseUrl}/creaOrdine/${idProdotto}`, body);
  }

  // Annulla ordine
  annullaOrdine(idOrdine: number): Observable<Ordine> {
    return this.http.post<Ordine>(`${this.baseUrl}/annullaOrdine/${idOrdine}`, {});
  }

  // Dettaglio ordine
  dettaglioOrdine(idOrdine: number): Observable<Ordine> {
    return this.http.get<Ordine>(`${this.baseUrl}/dettaglioOrdine/${idOrdine}`);
  }

  // Lista ordini dell’utente
  elencaOrdini(): Observable<Ordine[]> {
    return this.http.get<Ordine[]>(`${this.baseUrl}/elencaOrdini`);
  }
}

