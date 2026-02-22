import { Injectable } from '@angular/core';
import { Team1 } from 'src/model/team1';
import { Team2 } from 'src/model/team2';


export class TeamService {
  public team: string = "My team";
  public team1!: Team1;
  public team2!: Array<Team2>;
  constructor() {
    this.team1 = new Team1('We belief was that if we kept putting great products in front ofcustomer,they could continue to open their wallets.', "Nischal jain,Nedbank"
    );
    this.team2 = [
      new Team2(' /assets/images/8image.PNG', 'Vipul chaudhary', 'Btech hons.', 'PGDip in Financial Planing'),
       new Team2('/assets/images/10image.PNG', 'Alok kumar', 'B.COM', 'PGDip in Financial '),
       new Team2('/assets/images/9image.PNG', 'Abhilasha babar', 'BBA', 'co-founder of slack'),
     new Team2('/assets/images/11image.PNG',  'Priya tapkire',  'Btech',  'PGDip in Investing Planing')
     ]
   }
   getComment(): Team1 {
    return this.team1;
    }
    getData(): Team2[] {
      return this.team2;
    }
   
}
