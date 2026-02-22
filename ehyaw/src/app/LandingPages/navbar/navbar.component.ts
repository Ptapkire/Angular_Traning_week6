import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from 'src/app/model/navbar'; 
import { NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
//import { Url } from 'url';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  
  // public navbar!: Navbar;
  public login!: string;
  // public imageUrl!: string;
  public username! : string;
  public pass!: string;

  // public bookingmail! : string;
  // public bookingcontact!: string;
   public url: string ='/api/login';
   public bookURL: string='/api/booksession';

  constructor(private http: HttpClient) {
    
  }

  ngOnInit(): void {
  //   this.navbar= {logoImage:'../../../assets/images/ehyaMang.png',
  //   imageUrl1:'../../../assets/images/1st.png',
  //   imageUrl2:'../../../assets/images/2nd.png',
  //   imageUrl3:'../../../assets/images/3rd.png',
  //   imageUrl4:'../../../assets/images/4th.png',
  //   imageUrl5:'../../../assets/images/5th.png',
  //   imageUrl6:'../../../assets/images/6th.png',
  //   imageUrl7:'../../../assets/images/7th.png',

  // }

  }
  //login
  Submitdata(ngform: NgForm):void {
    console.log(ngform.value);
    alert(`Thank You! \n Your User Id is: ${ngform.value.user} \n Your Password is: ${ngform.value.pass} \nWe shall contact you soon`);
    this.http.post(this.url, ngform.value); 
    

  }


  //For Book a session
  Booking(ngform: NgForm) {
   // console.log(ngform.value);
    alert(`Thank You! \n Your Email Id is: ${ngform.value.bookingmail} \n Your Contact No is: ${ngform.value.bookingcontact} \nWe shall contact you soon`);
    console.log(this.http.post(this.bookURL, ngform.value));
    return this.http.post(this.bookURL, ngform.value); 
    
  }

}
