// import { Injectable } from '@angular/core';
// import { Observable, throwError as ObservableThrow } from 'rxjs';
// import { of as ObservableOf } from 'rxjs';
import { Stock } from '../model/stock';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class StockService {

  // private stocks: Stock[];
  constructor(private http: HttpClient) {
    // this.stocks = [
    //   new Stock('Test Stock Company', 'TSC', 85, 80, 'NASDAQ'),
    //   new Stock('Second Stock Company', 'SSC', 10, 20, 'NSE'),
    //   new Stock('Last Stock Company', 'LSC', 876, 765, 'NYSE')
    // ];
  }
  getStocks(): Observable<Stock[]> {
    // return ObservableOf(this.stocks);
    return this.http.get<Stock[]>('/api/stock');

  }


 
  createStock(stock: Stock): Observable<any> {
    return this.http.post('/api/stock', stock);
    console.log('createStock',+stock);
  }



  // toggleFavorite(stock: Stock) {
  //   let foundStock = this.stocks.find(each => each.code === stock.code);
  //   if (foundStock) 
  //   { 
  //     foundStock.favorite = !foundStock.favorite; 
  //   }
  //   return ObservableOf(foundStock);
  // }

  toggleFavorite(stock: Stock): Observable<Stock> {
    return this.http.patch<Stock>('/api/stock/' + stock.code,
      {
        favorite: !stock.favorite
      });
      console.log('createStock',+stock.code);
  }

}
