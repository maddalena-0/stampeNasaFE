export interface Utente {
    id: number;
    nome: string;
    cognome: string;
    email: string;
    ruolo: 'ADMIN' | 'CLIENTE';
  }