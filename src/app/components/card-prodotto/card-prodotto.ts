import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Prodotto } from '../../models/Prodotto';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-card-prodotto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-prodotto.html',
  styleUrls: ['./card-prodotto.css'],
})
export class CardProdotto implements OnInit {
  @Input() listaProdotti: Prodotto[] = []; // lista di prodotti da mostrare
  @Input() ruolo: 'ADMIN' | 'CLIENTE' = 'CLIENTE'; // ruolo per mostrare azioni specifiche

  @Output() ordina = new EventEmitter<number>();
  @Output() modifica = new EventEmitter<number>();
  @Output() cancella = new EventEmitter<number>();
  

  constructor(private sanitizer: DomSanitizer) {}
  // 2. NUOVA FUNZIONE PER LA SANITIZZAZIONE
  getSafeImageUrl(url: string | undefined): SafeUrl {
    if (!url) {
      // Fallback in caso di URL mancante
      return this.sanitizer.bypassSecurityTrustUrl(''); 
    }
    // Dice ad Angular di fidarsi di questo URL per il contesto di un'immagine (SafeUrl)
    return this.sanitizer.bypassSecurityTrustUrl(url); 
  }
  ngOnInit(): void {
  
  }

  ordinaProdotto(id: number) {
    this.ordina.emit(id);
  }  
  modificaProdotto(id: number) {
    this.modifica.emit(id);
  }

  cancellaProdotto(id: number) {
    this.cancella.emit(id);
  }
}

