import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Header } from '../main/header/header';
import { CommonModule } from '@angular/common';
import JsonData from '../../../assets/data.json';
import { Router } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-list',
  imports: [Header, CommonModule, MatButtonModule ,MatIconModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css'],  // <-- แก้ styleUrls (พหูพจน์)
  standalone: true
})
export class List {
goback() {
this.router.navigate(['/index']);
}
  typeno!: number;
menuTitle: string = '';

  constructor(private activatedRoute: ActivatedRoute ,private router : Router) {}

  ngOnInit() {
    this.typeno = Number(this.activatedRoute.snapshot.paramMap.get('typeno'));
    const matching = JsonData.Coffee.find(c => c.TypeProduct.TypeNo === this.typeno);
    this.menuTitle = matching?.TypeProduct.TypeName || 'ไม่พบประเภทเมนู'; 
    console.log('Received typeno:', this.typeno);
    console.log('typeno from route:', this.typeno);
console.log('Count of matching coffees:', this.getCoffeeByType(this.typeno).length);

  }

  getCoffeeByType(typeno: number) {
    return JsonData.Coffee.filter(c => c.TypeProduct.TypeNo === typeno);
  }
}
