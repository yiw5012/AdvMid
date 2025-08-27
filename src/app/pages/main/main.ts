import { Component } from '@angular/core';
import { Header } from './header/header';
import { Login } from '../login/login';
@Component({
  selector: 'app-main',
  imports: [Header,Login],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {

}
