import { Injectable } from '@angular/core';
import { Login } from '../model/login';
import { HttpClient } from '@angular/common/http/http';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  public url!: string;

  //constructor(private http : HttpClient) { }
  //createUser(loginuser: Login){
    //this.http.post(this.url, loginuser);
  //}
}

