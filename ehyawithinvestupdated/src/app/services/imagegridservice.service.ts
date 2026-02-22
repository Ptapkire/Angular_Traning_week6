import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Grid } from '../model/grid';

@Injectable({
  providedIn: 'root'
})
export class ImagegridserviceService {

  //public images!: Grid[];

  public url:string='/assets/Data/grid.json';
  constructor(public http: HttpClient) {

  }

  getImage():Observable<Grid[]> {

    return this.http.get<Grid[]>(this.url);
  }

  onSubmit(value:any) {

    return this.http.post<any>('/api/booksession',value );
    console.warn("check");

  }
}
