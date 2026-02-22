import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Navbar } from 'src/app/model/navbar'; 
import { NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { UserService } from 'src/app/services/user.service';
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

  constructor(private http: HttpClient, public user:UserService) {
    
  }

  ngOnInit(): void {
  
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
