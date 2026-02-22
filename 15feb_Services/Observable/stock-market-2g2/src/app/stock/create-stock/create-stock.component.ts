import { Component, OnInit } from '@angular/core';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock.service';
import { MessageService } from '../../services/message.service';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-create-stock',
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css'],
  providers: [MessageService]
})
export class CreateStockComponent {
  public stock: Stock;
  public confirmed = false;
  public message!: string;
  public exchanges = ['NYSE', 'NASDAQ', 'OTHER'];
  constructor(private stockService: StockService,
    public messageService: MessageService) {
    this.stock = new Stock('', '', 0, 0, 'NASDAQ');
    this.messageService.message = 'Component Level: Hello Message Service';
  }
  setStockPrice(price:number) {
    this.stock.price = price;
    this.stock.previousPrice = price;
  }
  createStock(stockForm: NgForm) {
    if (stockForm.valid) {
      this.stockService.createStock(this.stock).subscribe(
        (result: any) => {
          this.message = result.msg;
          this.stock = new Stock('', '', 0, 0, 'NASDAQ');
        },
        (err) => {
          this.message = err.msg;
        }
      );
    } else {
      console.error('Stock form is in an invalid state');
    }
  }
}
