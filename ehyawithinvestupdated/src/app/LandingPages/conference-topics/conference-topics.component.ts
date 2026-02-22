import { Component, OnInit } from '@angular/core';
//import a model
import { Conference } from './model/conference';
//import service

import { Observable } from 'rxjs';
import { ConferenceTopicService } from 'src/app/services/conference-topic.service';
@Component({
  selector: 'app-conference-topics',
  templateUrl: './conference-topics.component.html',
  styleUrls: ['./conference-topics.component.css']
})
export class ConferenceTopicsComponent implements OnInit {
  
  public conf!:Array<Conference>;
  constructor(private conferenceTopicService: ConferenceTopicService) {
  }
  
  ngOnInit(): void {
    //this.conferenceTopic=this.conferenceTopicService.getconference();

    this.conferenceTopicService.getconference().subscribe((data)=>{
       this.conf= data;
       console.log(this.conf);
    })

  }

}
