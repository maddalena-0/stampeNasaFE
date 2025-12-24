import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../models/Prodotto';

@Injectable({
  providedIn: 'root'
})
export class ProdottoService {
  
  private apiUrl = 'http://localhost:8080/api/prodotti'; // endpoint del backend

  constructor(private http: HttpClient) {}

  getProdottiDisponibili(): Observable<Prodotto[]> {
    return this.http.get<Prodotto[]>(`${this.apiUrl}/elenca`);
  }
}



 

  

  