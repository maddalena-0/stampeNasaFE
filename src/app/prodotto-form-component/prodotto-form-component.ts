
import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Prodotto } from '../models/Prodotto';
import { AdminService } from '../dashboard/admin/adminService';
import { tap } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-prodotto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: ``,
  styles: `/* Stili da aggiungere */`
})
export class ProdottoFormComponent implements OnInit {
  
  // Se viene fornito, il form è in modalità "modifica".
  // Se è null, è in modalità "aggiungi".
  @Input() prodottoPerModifica: Prodotto | null = null; 
  
  // Emette l'evento di successo al componente genitore (Admin.ts)
  @Output() operazioneCompletata = new EventEmitter<Prodotto>(); 
  
  prodottoForm: FormGroup;
  isLoading = false;
  titoloForm = 'Aggiungi Nuovo Prodotto';

  constructor(
    private fb: FormBuilder,
    private adminService: AdminService 
  ) {
    this.prodottoForm = this.fb.group({
      nome: ['', Validators.required],
      descrizione: ['', Validators.required],
      prezzo: [null, [Validators.required, Validators.min(0.01)]],
      immagineUrl: ['']
    });
  }

  ngOnInit(): void {
    if (this.prodottoPerModifica) {
      this.titoloForm = 'Modifica Prodotto ID: ' + this.prodottoPerModifica.id;
      // Popola il form con i dati del prodotto da modificare
      this.prodottoForm.patchValue(this.prodottoPerModifica);
    }
  }

  onSubmit(): void {
    if (this.prodottoForm.invalid) {
      this.prodottoForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const prodottoPayload: Prodotto = this.prodottoForm.value;
    
    let operazione$: any;

    if (this.prodottoPerModifica && this.prodottoPerModifica.id) {
      // Modifica Prodotto (PUT)
      operazione$ = this.adminService.modificaProdotto(this.prodottoPerModifica.id, prodottoPayload);
    } else {
      // Aggiungi Prodotto (POST)
      operazione$ = this.adminService.aggiungiProdotto(prodottoPayload);
    }

    operazione$.subscribe({
      next: (prodottoRisposta: Prodotto) => { // <-- Specifica il tipo 'Prodotto'
        this.isLoading = false;
        alert(`${this.titoloForm} riuscita!`);
        this.operazioneCompletata.emit(prodottoRisposta);
        
        // ...
      },
      error: (err: HttpErrorResponse) => { // <-- Specifica il tipo 'HttpErrorResponse'
        this.isLoading = false;
        alert('Errore nell’operazione. Controlla i log della console.');
        console.error('Errore API Admin:', err);
      }
    });
}
}