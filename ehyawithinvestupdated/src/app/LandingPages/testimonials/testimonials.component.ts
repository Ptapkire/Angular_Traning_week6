import { Component, OnInit } from '@angular/core';
//import { ItestimonialsModel } from './itestimonials-model';
import { TestimonialsService } from 'src/app/services/testimonials.service';

import { Review } from 'src/app/model/review';
import { Content } from 'src/app/model/content';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit {

  public reviews$!: Observable<Review[]>;
  public contents$!: Observable<Content[]>;
 

   constructor(private testimonialService: TestimonialsService) { }


 

  ngOnInit(): void {
    this.reviews$=this.testimonialService.getReviews();
  this.contents$=this.testimonialService.getContents();
 }

}
