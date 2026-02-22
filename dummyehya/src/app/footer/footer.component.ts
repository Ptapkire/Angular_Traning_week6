import { Component, OnInit } from '@angular/core';
import { Footer } from './model/footer';
import {FooterService } from './../../services/footer.service'
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public footer!: Footer;
  public useremail!: string;
  public url: string ='/api/stock';
  
  constructor(private footerService: FooterService, private http: HttpClient) {
    
  }

  ngOnInit(): void {
    this.footer=this.footerService.getFooter();
    
  }



  SubmitMail(mail: string): void {
    this.useremail = mail;
    alert(`Thank You! \n Your Email Id is: ${this.useremail} \nWe shall contact you soon`);
    this.http.post(this.url, this.useremail);
    
  }

}
