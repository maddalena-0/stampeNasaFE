// src/app/auth/token.interceptor.ts

import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth-service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken(); // Legge il token da localStorage
    
    // Se il token esiste, clona la richiesta e aggiungi l'header
    if (token) {
      const cloned = req.clone({
        // CORREZIONE DEFINITIVA: INIETTA IL TOKEN CON IL PREFISSO 'Bearer '
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      });
      return next.handle(cloned);
    }
    
    // Se il token non è presente (utente non loggato), inoltra la richiesta originale
    return next.handle(req);
  }
}
