
import { Component, OnInit } from '@angular/core';
import { AdminService } from './adminService';
import { Prodotto } from '../../models/Prodotto';
import { OrdineAdmin } from '../../models/OrdineAdmin';
import { CardProdotto } from '../../components/card-prodotto/card-prodotto';
import { CommonModule } from '@angular/common';
import { ProdottoFormComponent } from '../../prodotto-form-component/prodotto-form-component';
import { ProdottoService } from '../../service/prodotto.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports:[CardProdotto, CommonModule, ProdottoFormComponent], 
  templateUrl: "./admin.html",
  styleUrls: ['./admin.css']
})
// ... (tutti gli import che avevi già sono corretti)

export class Admin implements OnInit {
  prodotti: Prodotto[] = [];
  ordini: OrdineAdmin[] = []; // [Aggiunto]
  isFormVisibile: boolean = false; // [Aggiunto]
  prodottoSelezionato: Prodotto | null = null; // [Aggiunto]
  errore: string = ''; // [Aggiunto]

  
  constructor(
    private prodottoService: ProdottoService,
    private adminService: AdminService // <-- QUESTA è la riga che mancava!
  ) {}
  
  ngOnInit(): void {
    this.caricaProdotti();
    this.caricaOrdini(); // [Aggiunto] Carichiamo anche gli ordini all'avvio
  }

  caricaProdotti(): void {
    this.prodottoService.getProdottiDisponibili().subscribe({
      next: (data) => this.prodotti = data,
      error: (err) => console.error('Errore prodotti admin:', err)
    });
  }

  caricaOrdini(): void {
    this.adminService.elencaOrdini().subscribe({
      next: (res: OrdineAdmin[]) => this.ordini = res,
      error: () => this.errore = 'Errore nel caricamento degli ordini'
    });
  }

  apriFormAggiunta(): void {
    this.prodottoSelezionato = null;
    this.isFormVisibile = true;
  }
  
  modificaProdotto(id: number): void {
    const prodottoDaModificare = this.prodotti.find(p => p.idProdotto === id);
    if (prodottoDaModificare) {
      this.prodottoSelezionato = prodottoDaModificare;
      this.isFormVisibile = true;
    }
  }
  
  handleOperazioneCompletata(prodotto: Prodotto): void {
    this.isFormVisibile = false; 
    this.prodottoSelezionato = null;
    this.caricaProdotti();//icarica la lista per vedere il nuovo prodotto!
  }

  cancellaProdotto(id: number): void {
    if(confirm('Sei sicuro di voler cancellare questo prodotto?')) {
      this.adminService.cancellaProdotto(id).subscribe({
        next: () => this.caricaProdotti(), // Ricarica la lista dopo la cancellazione
        error: () => this.errore = 'Errore nella cancellazione del prodotto'
      });
    }
  }
}

