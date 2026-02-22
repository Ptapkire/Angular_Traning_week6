import { Component, OnInit } from '@angular/core';
import { MessageService } from './services/message.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'Stock Market App. ' + 'app works!';
  constructor(public messageService: MessageService) { }

  
  // used to name the new stockObj created by the button click
  ngOnInit(): void {
    this.messageService.message = 'Hello From Message Service!';
  }

  
}
