import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {
  public eve! : string
  public EO! : string
  public summit! : string
  public ev! : string
  constructor() { }

  ngOnInit(): void {

    this.eve='../../../assets/images/eve.jpg'
    this.EO='../../../assets/images/EO.jpg'
    this.summit= '../../../assets/images/summit.jpg'
    this.ev='../../../assets/images/ev.jpg'




  }



}
