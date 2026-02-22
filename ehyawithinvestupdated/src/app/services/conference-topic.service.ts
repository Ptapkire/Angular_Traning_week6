import { Injectable } from '@angular/core';
import { Conference } from '../LandingPages/conference-topics/model/conference';
import { HttpClient } from '@angular/common/http';
import {Observable} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ConferenceTopicService {
//define array
//public conference !: Array<Conference>;

public url:string="./assets/Data/conference.json";
  constructor(private http:HttpClient) {

  }

  // getconference():Array<Conference>
  // {
  // return this.conference;
  // }
  getconference():Observable<Conference[]>{
    return this.http.get<Conference[]>(this.url)
  }
}
