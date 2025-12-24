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
  }
  register(userData: { nome: string; cognome: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/registrazione`, userData);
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
    return this.getRole() === role;
  }
  
  
}
export interface LoginResponse {
  token: string;
  ruolo: 'ADMIN' | 'CLIENTE';
}