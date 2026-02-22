import { Injectable } from '@angular/core';
import { Footer } from 'src/app/footer/model/footer';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FooterService {
  private footer!: Footer;
  constructor(private http: HttpClient) {//  http parametre not used 
    this.footer= new Footer(
      'Ready to get insured? Submit your request and hear back as soon as tomorrow',
      '9:00 PM',
      'Get a response tomorrow if you submit by 9:00 PM today. I If we receive after 9:00 PM will get a response the following day.',
      'We have the best prices',
      'We keep things simple',
      'Our wealth plans offers are priced the same everywhere else.',
      'We\'re committed to letting you manage your wealth as simple as can be.'
    );

  }

  getFooter(): Footer { 
    return this.footer; 
  }
  //getFooter():Footer {return this.http.get<Stock[]>('/api/stock'); }//copied 

}
