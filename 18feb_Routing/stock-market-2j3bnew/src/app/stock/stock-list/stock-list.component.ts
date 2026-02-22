import { Component, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { Stock } from '../../model/stock';
import { Observable, Subject } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';

import { debounceTime,switchMap,
  distinctUntilChanged,startWith, share } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css']
})
export class StockListComponent implements OnInit {
  // public stocks!: Stock[];
  public stocks$!: Observable<Stock[]>;
  // public searchString:string='';
  // private searchTerms: Subject<string>=new Subject();

  public page=1;

  constructor(private stockService:StockService,
                private authService:AuthService,
                private route: ActivatedRoute,
                private router:Router) { }

  ngOnInit(): void {
    
    //this.fetchStocks();

    console.log('Page No:',
     this.route.snapshot.queryParamMap.get('page'));
     this.route.queryParams.subscribe((params)=>{
       console.log('Page:',params['page']);
       this.stocks$=this.stockService.getStocks('');
     });

  }

  nextPage(){
    if(this.page<5){
      this.router.navigate([],{
        queryParams:{
          page: ++this.page
        }
      })
      console.log('Page of'+this.page);
    }
    
  }

 previousPage(){
   if(this.page>1)
   { 
    this.router.navigate([],{
    queryParams:{
      page: --this.page
    }
  })

   }
    
  }


  // fetchStocks(){
  //  // this.stocks$=this.stockService.getStocks(this.searchString).pipe(share());
  //   this.stocks$=this.searchTerms.pipe(
  //     startWith(this.searchString),
  //     debounceTime(500),
  //     distinctUntilChanged(),
  //     switchMap((query)=> this.stockService.getStocks(query)),
  //     share()
  //   );
  
  // }

  // search(){
  //  // this.stocks$=this.stockService.getStocks(this.searchString).pipe(share());
  //      this.searchTerms.next(this.searchString);
  // }

  
  // onToggleFavorite(stock: Stock) {
  //   // console.log('Favorite for stock ', stock, ' was triggered');
  //   this.stockService.toggleFavorite(stock);
  // }


}
