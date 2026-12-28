import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthguardService implements CanActivate {
  
  constructor(private router : Router) { }
  canActivate(route : ActivatedRouteSnapshot, state : RouterStateSnapshot):boolean {
   if(state.url === "/login"){
     if(localStorage.token){
      this.router.navigate(["/"]);
      return false;
     }
     else{
       return true;
        }

   }
   if(!localStorage.token){
     this.router.navigate(["/login"]);
     return false;
    }
    else{
      
      return true
   }
  }
}
