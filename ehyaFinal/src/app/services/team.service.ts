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
      new Team2(' /assets/images/8image.PNG', 'Sameer Khullar', 'B.Com Honours (Business Managements)', 'PGDip Financial Planning'),
       new Team2('/assets/images/9image.PNG', 'Jaya Kumari', 'VP of Bukadagang', 'Co-founder of Slack'),
       new Team2('/assets/images/10image.PNG', 'Sushil Ingole', 'PGDip Financial', 'BCom Echonomics'),
     new Team2('/assets/images/11image.PNG',  'Carrie Angila',  'Bcom Business Management',  'PGDip Investment Planning')
     ]
   }
   getComment(): Team1 {
    return this.team1;
    }
    getData(): Team2[] {
      return this.team2;
    }
   
}
