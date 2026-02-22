import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Navbar } from 'src/app/model/navbar';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-image-grid',
  templateUrl: './image-grid.component.html',
  styleUrls: ['./image-grid.component.css']
})
export class ImageGridComponent implements OnInit {

  public navbar!: Navbar;
  public bookingmail! : string;
  public bookingcontact!: string;
  public url: string ='/api/stock';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.navbar= {logoImage:'../../../assets/images/ehyaMang.png',
    imageUrl1:'../../../assets/images/1st.png',
    imageUrl2:'../../../assets/images/2nd.png',
    imageUrl3:'../../../assets/images/3rd.png',
    imageUrl4:'../../../assets/images/4th.png',
    imageUrl5:'../../../assets/images/5th.png',
    imageUrl6:'../../../assets/images/6th.png',
    imageUrl7:'../../../assets/images/7th.png',
    } 
  }

  //For Book a session
  Booking(ngform: NgForm):void {
    console.log(ngform.value);
    alert(`Thank You! \n Your Email Id is: ${ngform.value.bookingmail} \n Your Contact No is: ${ngform.value.bookingcontact} \nWe shall contact you soon`);
    this.http.post(this.url, ngform.value); 
  }

}
