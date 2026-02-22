import { Component, OnInit } from '@angular/core';
import { ItestimonialsModel } from './itestimonials-model';


@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit {

  testimonial=<ItestimonialsModel>{};

  constructor() {}

  ngOnInit(): void {
     this.testimonial.reviews=[
      {comment: 'I received great customer service from the specialist who helped me.I would recommend to anyone who wants quality. ', url:'../../../assets/images/viola.png' ,name: 'Viola Manisa',mark:'Verified Customer'},
      {comment: 'Very responsive and competent! ive never dealth with wealth management company this customer friendly in my entire life.', url: 'assets/images/Bryan.png',name: 'Bryan Arnoldy',mark:'Verified Customer' },
      {comment: 'My experience with this platform so far has been great.Every thing is easy from signing the contract to making an appoinment.',url: 'assets/images/joshua.png', name: 'Joshua William',mark:'Verified Customer' },
      {comment: 'Its the best online wealth management you can find. Easy without hidden costs and you can be very sure.your data is completely save.',url: 'assets/images/george.png', name: 'George Scott',mark:'Verified Customer' }
    ]
    
   this.testimonial.content=[{Url:'../../../assets/images/frndsup.png' ,names:'Friendly customer support team'},
   {Url:'../../../assets/images/starrev.png' ,names:'4.6 out of 5 stars from 8.6k reviews'},
   {Url:'../../../assets/images/thumb.png' ,names:'We are making Wealth Management as simple as can be'}]

  }

}
