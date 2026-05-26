


import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth-service';
import { ComunicazioneService } from '../comunicazioneService';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private comunicazione: ComunicazioneService,
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  decodeBase64(base64: string): string {
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }


  onSubmit(): void {
    if (this.loginForm.invalid) return;
  
    this.isLoading = true;
    const { email, password } = this.loginForm.value;
  
    this.authService.login({ email, password }).subscribe({
      next: (res) => {
        const token = res.token ?? '';
        const rawRole = res.ruolo ?? res.role ?? '';
        const role = rawRole.toUpperCase();

        if (!token || !role) {
          console.error('Login fallito: risposta non valida', res);
          this.errorMessage = 'Impossibile completare il login';
          this.isLoading = false;
          return;
        }

        localStorage.setItem('token', token);
        localStorage.setItem('role', role);

        if (role === 'ADMIN') {
          this.router.navigate(['/areaAdmin']);
        } else {
          this.router.navigate(['/areaCliente']);
        }
      },
      error: (err: any) => {
        console.error('Login fallito. Dettagli errore:', err);
        this.errorMessage = 'Credenziali non valide';
        this.isLoading = false;
      }
    });
  }
    
  
mandaEvento() {
  this.comunicazione.emetti(true);
}

}