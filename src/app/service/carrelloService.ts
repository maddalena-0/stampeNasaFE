// src/app/service/carrello.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
// Importa Prodotto se lo usi per tipizzare gli item del carrello
// import { Prodotto } from '../models/Prodotto'; 

@Injectable({
  // 'root' significa che il servizio è disponibile in tutta l'applicazione
  providedIn: 'root' 
})
export class CarrelloService {
  
  // 🔥 URL del tuo backend per le API del carrello. 
  // Assicurati che il tuo Controller Carrello in Spring Boot usi questo path.
  private apiUrl = 'http://localhost:8080/api/carrello'; 

  constructor(private http: HttpClient) { }

  /**
   * Aggiunge un prodotto al carrello dell'utente (richiede token).
   * @param idProdotto L'ID del prodotto da aggiungere.
   * @param quantita La quantità da aggiungere (default 1).
   */
  aggiungiProdotto(idProdotto: number, quantita: number = 1): Observable<any> {
    
    // Il backend Spring Boot si aspetta probabilmente un oggetto JSON con questi dati
    const payload = { 
      idProdotto: idProdotto, 
      quantita: quantita 
    };

    // 🔥 IMPORTANTE: Questa richiesta POST dovrà essere inviata con il JWT Token 
    // nell'header 'Authorization' per identificare l'utente.
    // Assicurati di usare un Interceptor in Angular per aggiungere il token a tutte le richieste protette.
    
    // Supponiamo che l'endpoint sia POST /api/carrello/aggiungi
    return this.http.post(`${this.apiUrl}/aggiungi`, payload)
      .pipe(
        // Gestione di base degli errori
        catchError(error => {
          console.error('Errore durante l\'aggiunta al carrello:', error);
          // Rilancia l'errore per gestirlo nel componente (es. HomeComponent)
          return throwError(() => new Error('Impossibile aggiungere il prodotto al carrello.'));
        })
      );
  }

  // --- Altri metodi utili che aggiungerai in futuro ---

  // getCarrello(): Observable<CarrelloItem[]> {
  //   return this.http.get<CarrelloItem[]>(this.apiUrl);
  // }
  
  // rimuoviProdotto(idProdotto: number): Observable<any> {
  //   return this.http.delete(`${this.apiUrl}/rimuovi/${idProdotto}`);
  // }
  
  // finalizzaOrdine(): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/checkout`, {});
  // }
}