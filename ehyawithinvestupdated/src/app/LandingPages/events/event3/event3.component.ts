import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-event3',
  templateUrl: './event3.component.html',
  styleUrls: ['./event3.component.css']
})
export class Event3Component implements OnInit {
  public ev! : string

  constructor() { }

  ngOnInit(): void {
    this.ev='../../../assets/images/ev.jpg'
  }

}
