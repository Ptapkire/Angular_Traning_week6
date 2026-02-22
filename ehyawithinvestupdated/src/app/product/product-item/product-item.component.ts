import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { Product } from 'src/app/model/product';
import { Observable } from 'rxjs';
import { Iproduct } from './iproduct';
@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent implements OnInit {
 
   public iproduct!:any;
  // public productImages!:Array<Product>;

   
  constructor(private productService:ProductService) { }

  ngOnInit(): void {

     this.productService.getAllProductImages().subscribe((data)=>
     {

        this.iproduct=data;
        console.log("Data Coming from api",this.iproduct); 
     })
     
  }

}
