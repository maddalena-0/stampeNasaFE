import { AuthService } from './auth/auth-service';
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Registrazione } from './auth/registrazione/registrazione';
import { Home } from './home/home';
import { Admin } from './dashboard/admin/admin';
import { Cliente } from './dashboard/cliente/cliente';
import { RoleGuard } from './auth/roleGuard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'registrazione', component: Registrazione },
  { path: 'areaAdmin', component:Admin, 
    canActivate:[RoleGuard],data: { role: 'ADMIN' }},
  { path: 'areaCliente', component:Cliente,
    canActivate:[RoleGuard],data: { role: 'CLIENTE' }}
];