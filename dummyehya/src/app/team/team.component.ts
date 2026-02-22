import { Component, OnInit } from '@angular/core';

import { IteamModel } from './iteam-model';
@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {
  //personData: Array<any>;
  //public team!: Team;
  teams = <IteamModel>{};



  constructor() {
    // Person data Array.
    // this.personData = [
    // { url: '/assets/images/8image.PNG', name: 'Vipul chaudhary', qulification: 'Btech hons.', post: 'PGDip in Financial Planing' },
    //{ url: '/assets/images/9image.PNG', name: 'Abhilasha babar', qulification: 'BBA', post: 'co-founder of slack', sty: "margin-top: 1.5rem;" },
    // { url: '/assets/images/10image.PNG', name: 'Alok kumar', qulification: 'B.COM', post: 'PGDip in Financial ' },
    //{ url: '/assets/images/11image.PNG', name: 'Priya tapkire', qulification: 'Btech', post: 'PGDip in Investing Planing', sty: "margin-top: 1.5rem;" }
    //]

    // this.team.heading = "our wealth management team";
    // this.team.comment = "We belief was that if we kept putting great products in front ofcustomer,they could continue to open their wallets.";
    // this.team.author = "Nischal jain,Nedbank";
  }

  ngOnInit(): void {
   // this.team = new Team("our wealth management team",
    // "We belief was that if we kept putting great products in front ofcustomer,they could continue to open their wallets.",
    //"Nischal jain,Nedbank");
    this.teams.personData = [{ url: '/assets/images/8image.PNG', name: 'Vipul chaudhary', qulification: 'Btech hons.', post: 'PGDip in Financial Planing' },
    { url: '/assets/images/9image.PNG', name: 'Abhilasha babar', qulification: 'BBA', post: 'co-founder of slack', sty: "margin-top: 1.5rem;" },
    { url: '/assets/images/10image.PNG', name: 'Alok kumar', qulification: 'B.COM', post: 'PGDip in Financial ' },
    { url: '/assets/images/11image.PNG', name: 'Priya tapkire', qulification: 'Btech', post: 'PGDip in Investing Planing', sty: "margin-top: 1.5rem;" }]
    this.teams.heading="our wealth management team";
    this.teams.comment = "We belief was that if we kept putting great products in front ofcustomer,they could continue to open their wallets.";
    this.teams.author = "Nischal jain,Nedbank";
  }
  

}

