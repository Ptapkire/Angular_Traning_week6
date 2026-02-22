import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Team1 } from 'src/model/team1';
import { Team2 } from 'src/model/team2';
import { TeamService } from '../services/team.service';


@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {


  public team1!: any;
  public team2!: any;






  constructor(private teamService: TeamService) {


  }

  ngOnInit(): void {



    this.teamService.getComment().subscribe((data: any) => {

      this.team1 = data;
      console.log("Data Coming from api", this.team2);

    })


    this.teamService.getData().subscribe((data: any) => {



      this.team2 = data;

      console.log("Data Coming from api", this.team2);

    })


  }



}

