import { Component , Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { AuthService } from '../../../service/AuthService';
import { Router } from '@angular/router';
@Component({
  
  selector: 'app-header',
  imports: [MatToolbarModule,CommonModule,MatIconModule,MatButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
logout() {
  this.router.navigate(['']);

  this.auth.logoutLocalStorage();
}
@Input() showlogo:boolean=true;
user : any
ngOnInit(){
  this.user = this.auth.getUser();
}
constructor(private router: Router, private auth : AuthService){

}
}
