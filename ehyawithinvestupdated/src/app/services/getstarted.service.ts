import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GetstartedService {

  constructor(public http: HttpClient) { }

  onSubmit(value:string) {
    return this.http.post<any>('/api/getstrated',{value} );
  }
}
