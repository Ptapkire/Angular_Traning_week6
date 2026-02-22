import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ProductService } from './services/product.service';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductItemComponent } from './product/product-item/product-item.component';
import { TeamComponent } from './team/team.component';
import { FooterComponent } from './footer/footer.component';
import { NavbarComponent } from './LandingPages/navbar/navbar.component';
import { HomeComponent } from './LandingPages/home/home.component';
import { AboutusComponent } from './LandingPages/aboutus/aboutus.component';
import { EventsComponent } from './LandingPages/events/events.component';
import { WealthPlansComponent } from './LandingPages/wealth-plans/wealth-plans.component';
import { TheCubeComponent } from './LandingPages/the-cube/the-cube.component';
//import { Conference } from './LandingPages/confrence/confrence.component';
import { Conference } from './LandingPages/conference-topics/model/conference';
import { TestimonialsComponent } from './LandingPages/testimonials/testimonials.component';
import { TeamService } from './services/team.service';
import { HttpClientModule } from '@angular/common/http';
import { ConferenceTopicService } from './services/conference-topic.service';
import { ConferenceTopicsComponent } from './LandingPages/conference-topics/conference-topics.component';
import { AppRoutesModule } from './app-routes.module';
//import { ContactusComponent } from './LandingPages/aboutus/contactus/contactus.component';
import { OurvisionComponent } from './LandingPages/aboutus/ourvision/ourvision.component';
import { EventmanageComponent } from './LandingPages/events/eventmanage/eventmanage.component';
import { EventorganizerComponent } from './LandingPages/events/eventorganizer/eventorganizer.component';
import { SocialeventsComponent } from './LandingPages/events/socialevents/socialevents.component';
import { PagenotfoundComponent } from './LandingPages/pagenotfound/pagenotfound.component';
import { ImageGridComponent } from './LandingPages/imagegrid/imagegrid.component';
import { ReactiveFormsModule } from '@angular/forms';

import { RegisterComponent } from './LandingPages/user/register/register.component';
import { LoginComponent } from './LandingPages/user/login/login.component';
import { InvestwellComponent } from './LandingPages/investwell/investwell.component';
import { TrainingComponent } from './LandingPages/training/training.component';
import { AboutUsCompComponent } from './LandingPages/aboutus/about-us-comp/about-us-comp.component';
import { ContactusComponent } from './LandingPages/contactus/contactus.component';
import { TestimonialsService } from './services/testimonials.service';
import { GetstartedService } from './services/getstarted.service';



@NgModule({
  declarations: [
    AppComponent,
    ProductItemComponent,
    TeamComponent,
    FooterComponent,
    NavbarComponent,
    HomeComponent,
    AboutusComponent,
    EventsComponent,
    WealthPlansComponent,
    TheCubeComponent,
    ConferenceTopicsComponent,
    TestimonialsComponent,
    OurvisionComponent,
    EventmanageComponent,
    EventorganizerComponent,
    SocialeventsComponent,
    PagenotfoundComponent,
    ImageGridComponent,
    LoginComponent,
    RegisterComponent,
    InvestwellComponent,
    TrainingComponent,
    AboutUsCompComponent,
    ContactusComponent
   
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    AppRoutesModule,
    ReactiveFormsModule
  ],


  providers: [
    TeamService,
    ProductService,
    TestimonialsService,
    GetstartedService
    
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
