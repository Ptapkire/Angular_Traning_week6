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
  @Output()  toggleFavoriteOut: EventEmitter<Stock>;

 
  constructor() { 
    this.toggleFavoriteOut = new EventEmitter<Stock>();
   }
   
  ngOnInit() { }
  onToggleFavorite(event: any) {
   
    this.toggleFavoriteOut.emit(this.stock);
  }
}
