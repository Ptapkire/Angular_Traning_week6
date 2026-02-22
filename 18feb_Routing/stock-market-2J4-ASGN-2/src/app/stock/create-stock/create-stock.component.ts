import { Component, OnInit } from '@angular/core';
// import { NgForm } from '@angular/forms';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock.service';
// import { MessageService } from 'src/app/services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-stock',
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css'],
  // providers: [MessageService] //if we want to use inside components to overirde from app components.ts

})
export class CreateStockComponent implements OnInit {
  public stock!: Stock;
  public confirmed = false;
  public message!: string;
  public exchanges = ['dd', 'skk', 'NYSE', 'NASDAQ', 'OTHER'];

  constructor(private stockService: StockService, private router:Router) {
    // this.stock = new Stock('test', '', 0, 0, 'NASDAQ');
    this.initializeStock();

    this.message = 'Component Level: Hello Message Service';

  }
  initializeStock() {
    this.stock = {
      name: '',
      code: '',
      price: 0,
      previousPrice: 0,
      exchange: 'NASDAQ',
      favorite: false
    };
  }


  setStockPrice(price: number) {
    this.stock.previousPrice = price;
    this.stock.price = price;

  }

  
  createStock(stockForm:any) {
    if (stockForm.valid) {
      this.stockService.createStock(this.stock).subscribe((result: any) => {
        this.message = result.msg;
        this.initializeStock();
        this.router.navigate(['stocks','list'])
         
      }, (err) => {
        this.message = err.msg;
      });
    } else {
      console.error('Stock form is in an invalid state');
    }
  }




  ngOnInit(): void {
  }

}
