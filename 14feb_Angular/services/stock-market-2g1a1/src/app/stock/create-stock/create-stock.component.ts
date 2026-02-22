import { Component, OnInit } from '@angular/core';
// import { FormArray, FormControl, FormGroup } from '@angular/forms';
// import { Validators, FormBuilder } from '@angular/forms';
import { Stock } from 'src/app/model/stock';

let counter=1;

@Component({
  selector: 'app-create-stock',
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css']
})
export class CreateStockComponent {
   public stock: Stock;
  public confirmed=false;
  public exchanges=['NYSE','NASDAQ','OTHER'];
  
  constructor() {  
    this.stock = new Stock('', '', 0, 0, 'NASDAQ');
  }

  setStockPrice(price:number){
    this.stock.previousPrice=this.stock.price;
    this.stock.price=price;
  }

  createStock(stockForm: any){
    console.log('Stock form',stockForm);
    if(stockForm.valid){
      console.log('Creating Stock',this.stock);
    }else{
      console.error('Stock form is in an invalid state');
    }


  }
 
  
}


