import { Component, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { Stock } from '../../model/stock';
import { Observable, Subject } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';

import { debounceTime,switchMap,
  distinctUntilChanged,startWith, share } from 'rxjs/operators';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {
  // public stocks!: Stock[];
  public stocks$!: Observable<Stock[]>;
  public searchString:string='';
  private searchTerms: Subject<string>=new Subject();

  constructor(private stockService:StockService,
                private authService:AuthService) { }

  ngOnInit(): void {
    
    this.fetchStocks();

  }

  fetchStocks(){
   // this.stocks$=this.stockService.getStocks(this.searchString).pipe(share());
    this.stocks$=this.searchTerms.pipe(
      startWith(this.searchString),
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((query)=> this.stockService.getStocks(query)),
      share()
    );
  
  }

  search(){
   // this.stocks$=this.stockService.getStocks(this.searchString).pipe(share());
       this.searchTerms.next(this.searchString);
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
