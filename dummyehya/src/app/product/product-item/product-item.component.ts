import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent implements OnInit {
  imageURL = [
    { url: '../../../assets/images/sanlam.png'},
    { url: 'assets/images/absa.png'},
    { url: 'assets/images/Nedbank.png'},
    { url: 'assets/images/SB.png'},
    { url: 'assets/images/SBI.png'},
    { url: 'assets/images/Barclays.png'}
   ]
 
   public heading = "Trusted by leading Financial service providers across the globe";

  constructor() { }

  ngOnInit(): void {
  }

}
