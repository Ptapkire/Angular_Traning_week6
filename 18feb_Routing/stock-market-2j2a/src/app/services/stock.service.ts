// import { Injectable } from '@angular/core';
// import { Observable, throwError as ObservableThrow } from 'rxjs';
// import { of as ObservableOf } from 'rxjs';
import { Stock } from '../model/stock';
import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders,HttpResponse,HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class StockService {

  // private stocks: Stock[];
  constructor(private http: HttpClient) {
    
  }
  getStocks(query:string): Observable<Stock[]> {
    
    return this.http.get<Stock[]>(`/api/stock?q=${query}`,
    {
         headers:new HttpHeaders()
                   .set('Authorization','MyAuthorizationHeaderValue')
                   .set('X-EXAMPLE-HEADER', 'TestValue'),
                //  params:{
                //    q:query,
                //    test:'value'
                //  },
                 observe:'body'  
    });

  }
 
  getStock(code: string): Observable<Stock>{
     return this.http.get<Stock>('/api/stock/'+code);
  }

  createStock(stock: Stock): Observable<any> {
    return this.http.post('/api/stock', stock);
    console.log('createStock',+stock);
  }

  toggleFavorite(stock: Stock): Observable<Stock> {
    return this.http.patch<Stock>('/api/stock/' + stock.code,
      {
        favorite: !stock.favorite
      });
      console.log('createStock',+stock.code);
  }

  // makeFailingCall(){
  //     return this.http.get('/api/fail');
  // }

}
