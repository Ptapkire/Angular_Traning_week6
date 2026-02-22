import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-the-cube',
  templateUrl: './the-cube.component.html',
  styleUrls: ['./the-cube.component.css']
})
export class TheCubeComponent implements OnInit {

  public cube!: string;
  constructor( ) { }

  ngOnInit(): void {
    this.cube= '../../../assets/images/cube.gif';
  }


}
