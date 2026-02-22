import { Component } from '@angular/core';
import { Stock } from './model/stock';
import { MessageService } from './services/message.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Stock Market App.'+ 'app works!!!';

  // public stock!: Stock;
  constructor(public messageService:MessageService){}

  ngOnInit(){
    // this.stock=new Stock('Test Stock Company', 'TSC',85,80,'NYSE');

    this.messageService.message= 'Hello Message Service';
    }

  // onToggleFavorite(stock:Stock){
  //   console.log('Favorite for stock',this.stock,'was triggered');
  //   this.stock.favorite=!this.stock.favorite;
  // }

}
