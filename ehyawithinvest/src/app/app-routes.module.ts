import { Component, NgModule } from '@angular/core';
//import { CommonModule } from '@angular/common';
import { HomeComponent } from './LandingPages/home/home.component';
import { Routes, RouterModule } from '@angular/router';
import { AboutusComponent } from './LandingPages/aboutus/aboutus.component';
import { WealthPlansComponent } from './LandingPages/wealth-plans/wealth-plans.component';
import { TheCubeComponent } from './LandingPages/the-cube/the-cube.component';
import { EventsComponent } from './LandingPages/events/events.component';
import { NavbarComponent } from './LandingPages/navbar/navbar.component';
import { ContactusComponent } from './LandingPages/aboutus/contactus/contactus.component';
import { OurvisionComponent } from './LandingPages/aboutus/ourvision/ourvision.component';
import { EventmanageComponent } from './LandingPages/events/eventmanage/eventmanage.component';
import { EventorganizerComponent } from './LandingPages/events/eventorganizer/eventorganizer.component';
import { SocialeventsComponent } from './LandingPages/events/socialevents/socialevents.component';
import { PagenotfoundComponent } from './LandingPages/pagenotfound/pagenotfound.component';
import { ImageGridComponent } from './LandingPages/imagegrid/imagegrid.component';
import { LoginComponent } from './LandingPages/user/login/login.component';
import { RegisterComponent } from './LandingPages/user/register/register.component';
import { InvestwellComponent } from './LandingPages/investwell/investwell.component';

const appRoutes: Routes = [ 
  { path: '', redirectTo: '/xyzcompany', pathMatch: 'full' },
  { path:'xyzcompany', component: InvestwellComponent},
  { path: 'home', component: HomeComponent }, 
  { path: 'aboutusr', component: AboutusComponent }, 
  { path: 'contactus', component: ContactusComponent },
  { path: 'ourvision', component: OurvisionComponent },  
  { path: 'welthplan', component: WealthPlansComponent }, 
  { path: 'thecube', component: TheCubeComponent }, 
  { path: 'events', component: EventsComponent},
  { path: 'eventmanage', component: EventmanageComponent }, 
  { path: 'eventorganizer', component: EventorganizerComponent }, 
  { path: 'socialevents', component: SocialeventsComponent }, 
  { path: 'index', component: NavbarComponent },
  { path: 'imagegrid',component: ImageGridComponent},
  { path: 'pagenotfound' ,component: PagenotfoundComponent},
  { path: 'login', component: LoginComponent},
  { path: 'register', component: RegisterComponent},
  { path: '**', redirectTo: '/pagenotfound'}


];


@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(appRoutes),
  ],
  exports: [ 
    RouterModule 
  ]
})
export class AppRoutesModule { }


