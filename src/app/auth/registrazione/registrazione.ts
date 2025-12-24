import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-registrazione',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './registrazione.html',
  styleUrls: ['./registrazione.css']
})
export class Registrazione {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      nome: ['', Validators.required],
      cognome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    console.log("hello");
    
    if (this.registerForm.invalid) return;

    this.isLoading = true;
    const userData = this.registerForm.value;

    this.authService.register(userData).subscribe({
      next: (res) => {
        console.log('Registrazione riuscita', res);
        this.isLoading = false;
        // Dopo la registrazione porti l’utente al login
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        console.error('Errore registrazione', err);
        this.errorMessage = err?.error || 'Errore durante la registrazione';
        this.isLoading = false;
      }
    });
  }
}
