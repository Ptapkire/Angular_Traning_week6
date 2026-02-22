import { NgModule } from '@angular/core';
//import { CommonModule } from '@angular/common';
import { HomeComponent } from './LandingPages/home/home.component';
import { Routes, RouterModule } from '@angular/router';
import { AboutusComponent } from './LandingPages/aboutus/aboutus.component';
import { WealthPlansComponent } from './LandingPages/wealth-plans/wealth-plans.component';
import { TheCubeComponent } from './LandingPages/the-cube/the-cube.component';
import { EventsComponent } from './LandingPages/events/events.component';
import { ContactUsComponent } from './LandingPages/contact-us/contact-us.component';
import { OurVisionComponent } from './LandingPages/our-vision/our-vision.component';


const appRoutes: Routes = [ 
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent }, 
  { path: 'aboutusr', component: AboutusComponent }, 
  { path: 'welthplan', component: WealthPlansComponent }, 
  { path: 'thecube', component: TheCubeComponent }, 
  { path: 'events', component: EventsComponent},
  { path: 'contactus', component: ContactUsComponent},
  { path: 'ourvision', component: OurVisionComponent},
  { path:'*', redirectTo:'/home', pathMatch: 'full'}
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


