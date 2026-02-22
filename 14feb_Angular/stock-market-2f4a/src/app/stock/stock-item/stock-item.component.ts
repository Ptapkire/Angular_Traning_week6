import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { Stock } from 'src/app/model/stock';
@Component({
  selector: 'app-stock-item',
  templateUrl: './stock-item.component.html',
  styleUrls: ['./stock-item.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StockItemComponent implements OnInit {
  @Input() public stock!: Stock;
  @Output() private toggleFavoriteOut: EventEmitter<Stock>;
  public stockClasses!: {};
  
  constructor() { this.toggleFavoriteOut = new EventEmitter<Stock>(); }
  ngOnInit() { }

  toggleFavorite(event: any) {
    // console.log('We are toggling the favorite state for this stock', event);
    this.toggleFavoriteOut.emit(this.stock);
  }
  changeStockPrice() {
    this.stock.price += 5;
  }

}
