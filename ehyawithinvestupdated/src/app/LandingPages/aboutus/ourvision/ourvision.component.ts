import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ourvision',
  templateUrl: './ourvision.component.html',
  styleUrls: ['./ourvision.component.css']
})
export class OurvisionComponent implements OnInit {
  public vision!: string




  constructor() {


  }





  ngOnInit(): void {
    this.vision = '../../../assets/images/vision.jpg'
  }




}

