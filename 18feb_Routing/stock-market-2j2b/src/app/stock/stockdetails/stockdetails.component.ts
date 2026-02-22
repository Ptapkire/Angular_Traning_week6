import { Component, OnInit } from '@angular/core';
import { StockService } from '../../services/stock.service';
import { ActivatedRoute } from '@angular/router';
import { Stock } from '../../model/stock';

@Component({
  selector: 'app-stockdetails',
  templateUrl: './stockdetails.component.html',
  styleUrls: ['./stockdetails.component.css']
})
export class StockdetailsComponent implements OnInit {

  public stock!: Stock;
  constructor(private stockService: StockService,
            private route: ActivatedRoute) { }
  ngOnInit() {
    const stockCode = this.route.snapshot.paramMap.get('code');
    if(stockCode)
    {
      this.stockService.getStock(stockCode).subscribe(stock => this.stock = stock);
    }
    
  }


}
