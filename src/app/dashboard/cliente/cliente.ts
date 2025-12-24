import { Component, OnInit } from '@angular/core';
import { ClienteService } from './clienteService';
import { Prodotto } from '../../models/Prodotto';
import { Ordine } from '../../models/Ordine';
import { CardProdotto } from '../../components/card-prodotto/card-prodotto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cliente',
  standalone: true, 
  templateUrl: './cliente.html',
  styleUrls: ['./cliente.css'],
  imports:[CardProdotto, CommonModule]
})
export class Cliente implements OnInit {
  prodotti: Prodotto[] = [];
  ordini: Ordine[] = [];
  errore = '';
  ordineSelezionato: Ordine | null = null;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.caricaProdotti();
    this.caricaOrdini();
  }

  caricaProdotti(): void {
    this.clienteService.elencaProdotti().subscribe({
      next: (res: Prodotto[]) => this.prodotti = res,
      error: () => this.errore = 'Errore nel caricamento dei prodotti'
    });
  }

  creaOrdine(prodottoId: number): void {
    const body = { quantità: 1 };
    this.clienteService.creaOrdine(prodottoId, body).subscribe({
      next: () => {
        alert('Ordine creato con successo!');
        this.caricaOrdini();
      },
      error: () => this.errore = 'Errore nella creazione dell’ordine'
    });
  }

  annullaOrdine(ordineId: number): void {
    this.clienteService.annullaOrdine(ordineId).subscribe({
      next: () => {
        alert('Ordine annullato con successo!');
        this.caricaOrdini();
      },
      error: () => this.errore = 'Errore nell’annullamento dell’ordine'
    });
  }

  dettaglioOrdine(ordineId: number): void {
    this.clienteService.dettaglioOrdine(ordineId).subscribe({
      next: (res: Ordine) => this.ordineSelezionato = res,
      error: () => this.errore = 'Errore nel recupero del dettaglio ordine'
    });
  }

  caricaOrdini(): void {
    // const userId = Number(localStorage.getItem('userId'));
    this.clienteService.elencaOrdini().subscribe({
      next: (res: Ordine[]) => this.ordini = res,
      error: () => this.errore = 'Errore nel caricamento degli ordini'
    });
  }
}