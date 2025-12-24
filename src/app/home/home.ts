import { CarrelloService } from './../service/carrelloService';
// src/app/home/home.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { Prodotto } from '../models/Prodotto';
import { ProdottoService } from '../service/prodotto.service';
// 🔥 Devi importare il CarrelloService

// Importiamo CardProdotto per poterlo usare nel template (se non è già lì)
import { CardProdotto } from '../components/card-prodotto/card-prodotto';


export interface PuntoDiForza {
  icona: string;
  titolo: string;
  descrizione: string;
}

@Component({
  selector: 'app-home',
  standalone: true, 
  // 🔥 Aggiungiamo CardProdotto negli imports (se è un standalone component)
  imports: [ CommonModule, CardProdotto ], 
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  
  // 1. Dati
  prodottiDisponibili: Prodotto[] = [];
  nomeAzienda = 'NASA Space Prints';

  // 2. Proprietà di Forza (Correttamente posizionate fuori dal metodo)
  puntiDiForza: PuntoDiForza[] = [
    { icona: 'bi-rocket-takeoff', titolo: 'Design Autentico', descrizione: 'Ogni stampa è ispirata alle missioni reali della NASA.' },
    { icona: 'bi-palette-fill', titolo: 'Qualità di Stampa', descrizione: 'Colori vividi e materiali di altissima qualità.' },
    { icona: 'bi-stars', titolo: 'Collezioni Esclusive', descrizione: 'Prodotti unici e in edizione limitata per veri appassionati dello spazio.' }
  ];

  // 3. Costruttore con Iniezione
  constructor(
    private prodottoService: ProdottoService,
    // 🔥 INIETTARE CORRETTAMENTE il CarrelloService qui
    private carrelloService: CarrelloService 
  ) { }

  // 4. Logica di Caricamento
  ngOnInit(): void {
    // 🔥 CORREZIONE: Ho usato getProdottiDisponibili che è il nome che abbiamo concordato
    this.prodottoService.getProdottiDisponibili().subscribe({
      next: (data) => this.prodottiDisponibili = data,
      error: (err) => console.error('Errore caricamento prodotti:', err)
    });
  }
  
  /**
   * Gestisce l'evento 'ordina' emesso da CardProdotto.
   * Aggiunge il prodotto al carrello.
   */
  aggiungiAlCarrello(idProdotto: number): void {
    console.log(`Aggiunto al carrello il prodotto con ID: ${idProdotto}`);
    
    // Chiamata al servizio Carrello (con il CarrelloService correttamente iniettato)
    this.carrelloService.aggiungiProdotto(idProdotto, 1).subscribe({
      next: () => alert('Prodotto aggiunto!'),
      error: (err: any) => console.error('Errore carrello:', err)
    });
  }

  // 5. Metodi Track (Correttamente posizionati fuori dal metodo)
  // 🔥 CORREZIONE: trackById deve usare idProdotto, non solo id
  trackById(index: number, item: Prodotto): number { return item.idProdotto; } 
  trackByTitolo(index: number, item: PuntoDiForza): string { return item.titolo; }
}
  