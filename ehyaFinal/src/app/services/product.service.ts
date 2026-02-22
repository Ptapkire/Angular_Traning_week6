import { Injectable } from '@angular/core';
import { Product } from '../model/product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Iproduct } from '../product/product-item/iproduct';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  public product!: Product[];
  public url:string="/assets/Data/finserv.json";
 // public heading = "Trusted by leading Financial service providers acress the globe";
  constructor(private http: HttpClient) { 
   
    
  }

   getAllProductImages(){
    //console.log(this.product);
    return this.http.get(this.url);
    
   }
 

}
