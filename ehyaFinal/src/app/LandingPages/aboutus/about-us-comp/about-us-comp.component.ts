import { Component, OnInit } from '@angular/core';
import { AboutusComponent } from '../aboutus.component';

@Component({
  selector: 'app-about-us-comp',
  templateUrl: './about-us-comp.component.html',
  styleUrls: ['./about-us-comp.component.css']
})
export class AboutUsCompComponent implements OnInit {

  public about!: string;
  constructor( ) { }

  ngOnInit(): void {
    this.about= '../../../assets/images/aboutus.jpg'
  }

}
