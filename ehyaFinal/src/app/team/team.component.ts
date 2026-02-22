import { Component, OnInit } from '@angular/core';
import { Team1 } from 'src/model/team1';
import { Team2 } from 'src/model/team2';
import { TeamService } from '../services/team.service';


@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {

  public team1!: Team1;
  public team2!: Array<Team2>;
  
 
  



  constructor(private teamService: TeamService) {
    

  }

  ngOnInit(): void {

    
   // this.team1 = new Team1('We belief was that if we kept putting great products in front ofcustomer,they could continue to open their wallets.', "Nischal jain,Nedbank");
   this.team1 = this.teamService.getComment();
   this.team2 = this.teamService.getData();

    //  this.team2 = [
    //   new Team2(' /assets/images/8image.PNG', 'Vipul chaudhary', 'Btech hons.', 'PGDip in Financial Planing'),
    //    new Team2('/assets/images/10image.PNG', 'Alok kumar', 'B.COM', 'PGDip in Financial '),
    //    new Team2('/assets/images/9image.PNG', 'Abhilasha babar', 'BBA', 'co-founder of slack'),
    //  new Team2('/assets/images/11image.PNG',  'Priya tapkire',  'Btech',  'PGDip in Investing Planing')
    //  ]
    }
  


}

