import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { UserstoreService } from './userstore.service';
@Injectable({
  providedIn: 'root'
})
export class UserService {

  public ishidden:boolean=true;

  constructor(private http: HttpClient, private userStore: UserstoreService) { }

  // login(username: string, password: string): Observable<any> {
  //   return this.http.post('/api/user/login', {
  //     username,
  //     password
  //   }).pipe(map((resp: any) => {
  //     this.ishidden=false;
  //     this.userStore.token = resp.token;
  //     return resp;
  //   }));
  // }
  login(username: string, password: string): Observable<any> {
    return this.http.post('/api/user/login', {
      username,
      password
    }).pipe(map((resp: any) => {
      this.ishidden=false;
      this.userStore.token = resp.token;
      return resp;
    }));

  }
  register(username: string, password: string): Observable<any> {
    return this.http.post('/api/user/register', {
      username,
      password
    });
  }

  logout(){
    this.ishidden=true;
  }

}
