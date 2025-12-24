import { Component, Input } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../auth/auth-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isDropdownOpen = false;
  @Input() nomeAzienda = "STAMPA NASA";
 userRole : string| null = null;

  constructor(private authService: AuthService, private router: Router) {}
  ngOnInit(){
    this.userRole = this.authService.getRole()
    // leggi ruolo da localStorag
  }
   
  
  get isAuthenticated(): boolean {
    return !!this.authService.getToken();
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout(): void {
    this.authService.logout();       // cancella token
    this.isDropdownOpen = false;
    this.router.navigate(['/']);     // reindirizza alla home
  }
}
