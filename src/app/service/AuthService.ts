import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private key ='user'

  login(user: any){
    localStorage.setItem(this.key,JSON.stringify(user));
  }
  logoutLocalStorage(){
    localStorage.removeItem(this.key);
  }
    getUser(): any {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : null;
// ใช้สำหรับ ดึงข้อมูลผู้ใช้ที่ล็อกอินอยู่ จาก localStorage
// ถ้ามีข้อมูล → แปลงกลับเป็น object ด้วย JSON.parse() แล้วส่งคืน
// ถ้าไม่มี → ส่งคืน null
  }
    isLoggedIn(): boolean {
    return !!this.getUser();
//     !! = แปลงค่าที่ส่งมาเป็น true หรือ false
// ถ้ามีข้อมูลใน localStorage → true
// ถ้าไม่มี → false
  }


}
