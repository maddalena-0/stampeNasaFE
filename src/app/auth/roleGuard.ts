import { ActivatedRouteSnapshot, CanActivate, Router } from "@angular/router";
import { AuthService } from "./auth-service";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
   
    
    const expectedRole = route.data['role'];
    if (this.authService.hasRole(expectedRole)) {
   
      
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}