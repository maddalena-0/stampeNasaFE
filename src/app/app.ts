import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header/header";
import { Login } from "./auth/login/login";
import { Registrazione } from "./auth/registrazione/registrazione";
import { Home } from "./home/home";
import { Admin } from './dashboard/admin/admin';
import { Cliente } from './dashboard/cliente/cliente';
import { ComunicazioneService } from './auth/comunicazioneService';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Login, Registrazione, Home, Admin, Cliente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('stampeNasaFE');

  flagAutenticazione:boolean = false;
  constructor(private comunicazione: ComunicazioneService) {}

ngOnInit() {
  this.comunicazione.evento.subscribe(msg => {
    this.flagAutenticazione = msg;
   
  });
}
}
