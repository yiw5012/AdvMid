import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { Router } from '@angular/router';
import userData from '../../../assets/user.json';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/AuthService';
@Component({
  selector: 'app-login',
  imports: [MatCardModule,MatButtonModule,MatFormFieldModule,MatInputModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  user: any = null;
  email = '';
  password = '';

  ngOnInit(){
    if (this.auth.isLoggedIn()) {
    this.router.navigate(['/index']); // ✅ ถ้า login อยู่แล้ว → ไปหน้าเมนู
  }
  }
checklogin() {

  const loginCheck = userData.find(c => c.email === this.email && c.password === this.password)
  if(loginCheck){ 
  console.log(this.email)
  console.log(this.password)
  console.log("ok")
  this.auth.login(loginCheck)
  this.router.navigate(["/index"]);

  }else{
 console.log("fail!!")
  }
}
  constructor(private router:Router , private auth:AuthService){}
  

}
