import { Component, OnInit } from '@angular/core';
import { Footer } from './model/footer';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public footer!: Footer;
  constructor() {
    
  }

  ngOnInit(): void {
    this.footer = new Footer();
  }



  SubmitMail(event: any, mail: string): void {

    alert("Thank You! Your Email Id is: " + mail + "\nWe shall contact you soon");
    this.footer.email = mail;
    console.log(this.footer.email);

  }

}
