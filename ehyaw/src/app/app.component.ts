import { Component } from '@angular/core';
import { TeamService } from './services/team.service';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ehya';
 // heading:string | undefined;
  
  //  constructor(
  //    private teamService:TeamService
  //  ){
  //    this.heading =  teamService.team;
  //  }
}
