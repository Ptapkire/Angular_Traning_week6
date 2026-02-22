import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-event1',
  templateUrl: './event1.component.html',
  styleUrls: ['./event1.component.css']
})
export class Event1Component implements OnInit {
  public eve! : string
  public EO! : string
  

  constructor() { }

  ngOnInit(): void {
    this.eve='../../../assets/images/eve.jpg'
    this.EO='../../../assets/images/EO.jpg'
    
   
    
  }

}
