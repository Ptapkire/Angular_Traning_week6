import { Component, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { Stock } from '../../model/stock';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {
  // public stocks!: Stock[];
  public stocks$!: Observable<Stock[]>;

  constructor(private stockService:StockService,
                private authService:AuthService) { }

  ngOnInit(): void {
    // this.stocks =this.stockService.getStocks();
    // this.stockService.getStocks().subscribe(stocks => { this.stocks = stocks; });
    // this.stocks$ = this.stockService.getStocks();
    this.fetchStocks();

  }

  fetchStocks(){
    this.stocks$=this.stockService.getStocks();
  }

  setAuthToken(){
    this.authService.authToken='';
  }
  
   resetAuthToken(){
      this.authService.authToken='';
   }

   makeFailingCall(){
     this.stockService.makeFailingCall().subscribe(
       (res)=> console.log('Successfully made failing call',res),
       (err)=> console.error('Error making failing call',err)
     );
   }


  onToggleFavorite(stock: Stock) {
    // console.log('Favorite for stock ', stock, ' was triggered');
    this.stockService.toggleFavorite(stock);
  }


}
