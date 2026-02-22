import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
// import { FormArray, FormControl, FormGroup } from '@angular/forms';
// import { Validators, FormBuilder } from '@angular/forms';
import { Stock } from 'src/app/model/stock';
import { StockService } from 'src/app/services/stock.service';



@Component({
  selector: 'app-create-stock',
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css']
})
export class CreateStockComponent {
  public stock: Stock;
  public confirmed = false;
  public message!: string;
  public exchanges = ['NYSE', 'NASDAQ', 'OTHER'];

  constructor(private stockService: StockService) {
    this.stock = new Stock('', '', 0, 0, 'NASDAQ');
  }

  setStockPrice(price: number) {
    this.stock.previousPrice = this.stock.price;
    this.stock.price = price;
  }

  createStock(stockForm: NgForm) {
    if (stockForm.valid) {
      let created = this.stockService.createStocks(this.stock);
      if (created) {
        this.message = 'Successfully created stock with stock code: '
          + this.stock.code;
        this.stock = new Stock('', '', 0, 0, 'NASDAQ');
      } else {
        this.message = 'Stock with stock code: ' + this.stock.code
          + ' already exists';
      }
    } else {
      console.error('Stock form is in an invalid state');
    }

  }


}


