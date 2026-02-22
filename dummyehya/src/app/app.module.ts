import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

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
import { ConfrenceComponent } from './LandingPages/confrence/confrence.component';
import { TestimonialsComponent } from './LandingPages/testimonials/testimonials.component';
import { FooterService } from 'src/services/footer.service';
import { FinservService } from 'src/services/finserv.service';
import { FormsModule } from '@angular/forms';
import { LoginService } from './services/login.service';
import { AppRoutesModule } from './app-routes.module';
import { ContactUsComponent } from './LandingPages/contact-us/contact-us.component';
import { ImageGridComponent } from './LandingPages/image-grid/image-grid.component';
import { OurVisionComponent } from './LandingPages/our-vision/our-vision.component';
import { ImagegridComponent } from './imagegrid/imagegrid.component';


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
    ConfrenceComponent,
    TestimonialsComponent,
    ContactUsComponent,
    ImageGridComponent,
    OurVisionComponent,
    ImagegridComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    AppRoutesModule,
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  providers: [
    FooterService,
    FinservService,
    LoginService

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
