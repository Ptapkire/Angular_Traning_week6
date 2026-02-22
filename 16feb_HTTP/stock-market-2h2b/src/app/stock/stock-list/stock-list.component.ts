import { Component, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { Stock } from '../../model/stock';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {
  // public stocks!: Stock[];
  public stocks$!: Observable<Stock[]>;

  constructor(private stockService:StockService) { }

  ngOnInit(): void {
    this.stocks$ = this.stockService.getStocks();
  
    this.stockService.getStockAsResponse()
           .subscribe((response)=>{
                 console.log('Observe ')
           });

           this.stockService.getStocksAsEvents()
            .subscribe((response)=>{
               console.log('Observe "events" RESPONSE is',response);
            });

            this.stockService.getStocksAsString()
             .subscribe((response)=>{
               console.log('Responce type "text" RESPONSE is',response);
             });
             this.stockService.getStocksAsBlob()
             .subscribe((response)=>{
               console.log('Responce type "blob" RESPONSE is',response);
             });

    
  }

  onToggleFavorite(stock: Stock) {
    // console.log('Favorite for stock ', stock, ' was triggered');
    this.stockService.toggleFavorite(stock);
  }


}
