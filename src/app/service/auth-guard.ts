import { Injectable } from '@angular/core';
import { AuthService } from './AuthService';
import {  CanActivate,Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router : Router,private auth : AuthService){}
  canActivate(): boolean{
    if(this.auth.isLoggedIn()){
      return true;
    }else{
      this.router.navigate([''])
      return false;

    }

  }
  
  
}
