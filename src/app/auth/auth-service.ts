import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) {}

  login(credenziali: { email: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, credenziali);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }
  register(userData: { nome: string; cognome: string; email: string; password: string; ruolo: string }): Observable<string> {
    return this.http.post(`${this.baseUrl}/registrazione`, userData, { responseType: 'text' });
  }
  checkAdmin(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/check-admin`, { params: { email } });
  }
  
  checkCliente(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/check-cliente`, { params: { email } });
  }
  getRole(): string | null {
    return localStorage.getItem('role');
  }
  
  hasRole(role: string): boolean {
    const storedRole = this.getRole();
    return storedRole ? storedRole.toUpperCase() === role?.toUpperCase() : false;
  }
  
  
}
export interface LoginResponse {
  token: string;
  ruolo?: 'ADMIN' | 'CLIENTE';
  role?: 'ADMIN' | 'CLIENTE';
}