import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review } from 'src/model/review';
import { Content } from 'src/model/content';


@Injectable({
  providedIn: 'root'
})
export class TestimonialsService {
  public reviewurl:string="/assets/Data/reviews.json"
  public contenturl: string="/assets/Data/content.json"


  constructor(private http: HttpClient) {
   
   
  }
 
  // getReviews() : Observable<Review[]> {
   
  //   return this.http.get<Review[]>('/api/review');
  //   }

    getReviews() : Observable<Review[]> {
   
      return this.http.get<Review[]>(this.reviewurl);
      }

   getContents() : Observable<Content[]> {
     return this.http.get<Content[]>(this.contenturl);
   }



}
