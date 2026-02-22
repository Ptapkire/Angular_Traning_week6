import { Component, OnInit } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { GetstartedService } from '../services/getstarted.service';
import { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { Footer } from './model/footer';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public footer!: Footer;
  public footermail!: FormGroup;
  constructor(public fb: FormBuilder, public getstratservice: GetstartedService) {
    this.footermail = this.fb.group({
      email: [null, Validators.required],
    })
  }

  ngOnInit(): void {
    this.footer = new Footer();
  }



  SubmitMail(mail: string,patern: any): any {
    if (mail.length != 0) {
      this.getstratservice.onSubmit(mail).subscribe(
        (result) => {
          alert(result.msg)
          this.footermail.reset();
        },
        (err) => {
          console.log(err.msg)
          //alert('Session is already booked');
        }
      );
      alert("Thank You! Your Email Id is: " + mail + "\nWe shall contact you soon");
    }

    else{
      alert("Email Required");
    }
  }

}
