import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.css']
})
export class AboutusComponent implements OnInit {
  public about!: string;
  public vision!: string;

  constructor() { }

  ngOnInit(): void {
    this.about= '../../../assets/images/aboutus.jpg'
    this.vision = '../../../assets/images/vision.jpg'
  }

}
