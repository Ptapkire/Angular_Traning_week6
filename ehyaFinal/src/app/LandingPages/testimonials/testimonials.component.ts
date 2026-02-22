import { Component, OnInit } from '@angular/core';
//import { ItestimonialsModel } from './itestimonials-model';
//import { TestimonialsService } from './services/testimonials.service';
import { Observable } from 'rxjs';
import { TestimonialsService } from 'src/app/services/testimonials.service';
import { Review } from 'src/model/review';
import { Content } from 'src/model/content';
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
