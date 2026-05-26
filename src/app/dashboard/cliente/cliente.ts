import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ProdottoService } from '../../service/prodotto.service';
import { CarrelloService, CarrelloItem } from '../../service/carrelloService';
import { ClienteService } from './clienteService';
import { AuthService } from '../../auth/auth-service';
import { CardProdotto } from '../../components/card-prodotto/card-prodotto';
import { Prodotto } from '../../models/Prodotto';

@Component({
  selector: 'app-cliente',
  standalone: true,
  templateUrl: './cliente.html',
  styleUrls: ['./cliente.css'],
  imports: [CommonModule, CardProdotto]
})
export class Cliente implements OnInit {
  prodotti: Prodotto[] = [];
  carrelloItems: CarrelloItem[] = [];
  carrelloAperto = false;
  errore = '';
  messaggioSuccesso = '';
  isOrdinando = false;

  constructor(
    private prodottoService: ProdottoService,
    private carrelloService: CarrelloService,
    private clienteService: ClienteService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.prodottoService.getProdottiDisponibili().subscribe({
      next: (data) => this.prodotti = data,
      error: () => this.errore = 'Errore nel caricamento dei prodotti'
    });

    this.carrelloService.items$.subscribe(items => {
      this.carrelloItems = items;
    });
  }

  get totale(): number {
    return this.carrelloService.totale;
  }

  get itemCount(): number {
    return this.carrelloService.count;
  }

  aggiungiAlCarrello(idProdotto: number): void {
    const prodotto = this.prodotti.find(p => p.idProdotto === idProdotto);
    if (prodotto) {
      this.carrelloService.aggiungi(prodotto);
      this.carrelloAperto = true;
    }
  }

  incrementa(idProdotto: number): void {
    const prodotto = this.prodotti.find(p => p.idProdotto === idProdotto);
    if (prodotto) this.carrelloService.aggiungi(prodotto);
  }

  decrementa(idProdotto: number): void {
    this.carrelloService.decrementa(idProdotto);
  }

  rimuovi(idProdotto: number): void {
    this.carrelloService.rimuovi(idProdotto);
  }

  toggleCarrello(): void {
    this.carrelloAperto = !this.carrelloAperto;
  }

  finalizzaOrdine(): void {
    if (this.carrelloItems.length === 0 || this.isOrdinando) return;
    this.isOrdinando = true;
    this.errore = '';

    const richieste = this.carrelloItems.map(item =>
      this.clienteService.creaOrdine(item.prodotto.idProdotto, { quantita: item.quantita })
    );

    forkJoin(richieste).subscribe({
      next: () => {
        this.messaggioSuccesso = 'Ordine effettuato con successo!';
        this.carrelloService.svuota();
        this.carrelloAperto = false;
        this.isOrdinando = false;
        setTimeout(() => this.messaggioSuccesso = '', 4000);
      },
      error: () => {
        this.errore = 'Errore nella creazione dell\'ordine. Riprova.';
        this.isOrdinando = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.carrelloService.svuota();
    this.router.navigate(['/login']);
  }
}
