import { Component } from '@angular/core';
import { Header } from '../main/header/header';
import data from '../../../assets/data.json';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
interface Product {
  ProductNo: number;
  ProductName: string;
  Description: string;
  Image: string;
  TypeProduct: {
    TypeNo: number;
    TypeName: string;
    Image: string;
  };
}

@Component({
  selector: 'app-index',
  imports: [Header,CommonModule,MatButtonModule,MatIconModule],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class Index {
coffeeList: Product[] = data.Coffee;
   // ✅ กรองชื่อประเภทแบบไม่ซ้ำ (เช่น ร้อน, เย็น, ปั่น)
  
  uniqueTypesWithIcons = Array.from(
  new Map(
    this.coffeeList.map(c => [c.TypeProduct.TypeName,{Image: c.TypeProduct.Image,typeno : c.TypeProduct.TypeNo}])
  )
);
types(typeno:Number){
this.router.navigate(['/list',typeno])
    console.log(`Navigating to movie with id: ${typeno}`);
}

  constructor(private router:Router) {
    console.log(this.coffeeList); // ทดสอบใน Console
  }

}
