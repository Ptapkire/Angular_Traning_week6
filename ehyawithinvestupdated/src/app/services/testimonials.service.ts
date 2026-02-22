import { Injectable } from '@angular/core';
import { Review } from '../model/review';
import { Content } from '../model/content';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
//import { Review } from 'src - Copy/app/model/review';

@Injectable({
  providedIn: 'root'
})
export class TestimonialsService {
  public reviewurl:string="/assets/Data/reviews.json"
  public contenturl: string="/assets/Data/content.json"


  // private reviews: Review[];
  // private contents: Content[];

  // constructor(private http: HttpClient) { 
  //   this.reviews=[
  //     new Review('I received great customer service from the specialist who helped me.I would recommend to anyone who wants quality.','../../../assets/image/viola.png','Viola Manisa','Verified Customer'),
  //     new Review('Very responsive and competent! ive never dealth with wealth management company this customer friendly in my entire life.','assets/image/Bryan.png','Bryan Arnoldy','Verified Customer'),
  //     new Review('My experience with this platform so far has been great.Every thing is easy from signing the contract to making an appoinment.', 'assets/image/joshua.png', 'Joshua William','Verified Customer'),
  //     new Review('Its the best online wealth management you can find. Easy without hidden costs and you can be very sure.your data is completely save.', 'assets/image/george.png',  'George Scott','Verified Customer')
  //   ]
  //   this.contents=[
  //     new Content('../../../assets/image/frndsup.png' ,'Friendly customer support team'),
  //     new Content('../../../assets/image/starrev.png' ,'4.6 out of 5 stars from 8.6k reviews'),
  //     new Content('../../../assets/image/thumb.png' ,'We are making Wealth Management as simple as can be')
  //   ]
  // }
  // getReviews(): Review[] {
  //   return this.reviews;
  // }
  // getContents(): Content[]{
  //   return this.contents;
  // }

  //private reviews!: Review[];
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
