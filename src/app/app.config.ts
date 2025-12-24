// src/app/app.config.ts

import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, HTTP_INTERCEPTORS, withInterceptorsFromDi } from '@angular/common/http'; // AGGIUNGI withInterceptorsFromDi
import { ReactiveFormsModule } from '@angular/forms';
import { routes } from './app.routes';
import { TokenInterceptor } from './auth/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing:true}),
    
    // Router
    provideRouter(routes),
    
    // HttpClient: ABILITA withInterceptorsFromDi
    provideHttpClient(withInterceptorsFromDi()), // <--- CORREZIONE CHIAVE
    
    // Registrazione dell’interceptor: Questo array ora sarà letto da provideHttpClient
    { provide: HTTP_INTERCEPTORS, useClass: TokenInterceptor, multi: true }, 

    // Moduli importati
    importProvidersFrom(ReactiveFormsModule)
  ]
};
