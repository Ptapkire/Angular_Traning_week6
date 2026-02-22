import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Navbar } from 'src/app/model/navbar';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { ImagegridserviceService } from 'src/app/services/imagegridservice.service';
import { Observable } from 'rxjs';
import { Grid } from 'src/app/model/grid';

@Component({
  selector: 'app-image-grid',
  templateUrl: './imagegrid.component.html',
  styleUrls: ['./imagegrid.component.css']
})
export class ImageGridComponent implements OnInit {

  // public navbar!: Navbar;
  // public bookingmail! : string;
  // public bookingcontact!: string;
  // public url: string ='/api/stock';
  

  // constructor(private http: HttpClient) { }

  public images$!:Observable<Grid[]>; 
   
  public bookSesssion!: FormGroup;
  constructor(public fb: FormBuilder,public imageGridService:ImagegridserviceService) {

    this.bookSesssion = this.fb.group({
      email: [null, Validators.required],
      mobilenumber: [null,[Validators.required,Validators.minLength(10)]]
    })
  }
 

  ngOnInit(): void {
    this.images$ = this.imageGridService.getImage();
  }

  // //For Book a session
  // Booking(ngform: NgForm):void {
  //   console.log(ngform.value);
  //   alert(`Thank You! \n Your Email Id is: ${ngform.value.bookingmail} \n Your Contact No is: ${ngform.value.bookingcontact} \nWe shall contact you soon`);
  //   this.http.post(this.url, ngform.value); 
  // }

 


//  ngOnInit(): void {
//    //this.images$ = this.headerservice.getImage();
//  }

 onSubmit(){

   this.imageGridService.onSubmit(this.bookSesssion.value).subscribe(
     (result)=>{
       alert(result.msg)
       this.bookSesssion.reset();
       },
       (err)=>{
         console.log(err.msg)
         alert('Session is already booked');
       }
   );
 }

}
