import { Injectable } from '@angular/core';
import { Team1 } from 'src/model/team1';
import { Team2 } from 'src/model/team2';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable() 



export class TeamService {
  
  public team1!: Team1;
  public team2!: Array<Team2>;
  public imageUrl:string="/assets/data/team2.json";
  public data:string="/assets/data/team1.json";
  constructor(private http: HttpClient) {
  
    }
  
    getData():Observable< Team2[]> {
      return this.http.get<Team2[]>(this.imageUrl);
    }
    getComment():Observable<Team1>  {
      return this.http.get<Team1>(this.data);
      }
   
    }
