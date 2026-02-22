import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StockItemComponent } from './stock/stock-item/stock-item.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { CreateStockComponent } from './stock/create-stock/create-stock.component';
import { StockListComponent } from './stock/stock-list/stock-list.component';
import { StockService } from './services/stock.service';
import { MessageService } from './services/message.service';
import { AuthService } from './services/auth.service';
import { StockAppInterceptor } from './services/stock-app.interceptor';

import { UserService } from './services/user.service';
import { UserStoreService } from './services/user-store.service';
import { LoginComponent } from './user/login/login.component';
import { RegisterComponent } from './user/register/register.component';
import { StockdetailsComponent } from './stock/stockdetails/stockdetails.component';
import { AppRoutesModule } from './app-routes.module';
import { AuthGuard } from './guards/auth.guard';
import { CreateStockDeactivateGuard } from './guards/create-stock-deactivate.guard';
import { StockLoadResolverService } from './resolver/stock-load-resolver.service';
@NgModule({
  declarations: [
    AppComponent,
    StockItemComponent,
    CreateStockComponent,
    StockListComponent,
    LoginComponent,
    RegisterComponent,
    StockdetailsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutesModule
  ],
  providers: [StockService,
              MessageService,
              AuthService,
              {
                provide:HTTP_INTERCEPTORS,
                useClass: StockAppInterceptor,
                multi:true,
              },
              AuthGuard,
              UserService,
              UserService,
              StockLoadResolverService,
              CreateStockDeactivateGuard
            ],
  bootstrap: [AppComponent]
})
export class AppModule { }
