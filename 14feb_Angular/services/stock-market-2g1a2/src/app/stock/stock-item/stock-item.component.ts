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
  @Output()  toggleFavorite: EventEmitter<Stock>;

 
  constructor() { 
    this.toggleFavorite = new EventEmitter<Stock>();
   }
   
  ngOnInit() { }
  onToggleFavorite(event: any) {
   
    this.toggleFavorite.emit(this.stock);
  }
}
