import { Injectable } from '@angular/core';
//import {HttpRequest, HttpHandler, HttpEvent, HttpInterceptor} from '@angular/common/http';
import { HttpEvent, HttpInterceptor, HttpResponse } from '@angular/common/http';
import { HttpHandler, HttpRequest, HttpErrorResponse } from '@angular/common/http';

import { Observable,pipe } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable()
export class StockAppInterceptor implements HttpInterceptor {

  constructor(private authServices:AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
   if(this.authServices.authToken){
     const authReq= req.clone({
       headers:req.headers.set(
         'Authorization', this.authServices.authToken
       )
     });
     console.log('Making an authorized request');
     req=authReq;

   }
   
    //console.log('Making a request to',request.url);
    return next.handle(req).pipe(
      tap(event => this.handleResponse(req,event),
         error=> this.handleError(req,error)));
  }


  handleResponse(req:HttpRequest<any>, event: HttpEvent<unknown>){
     console.log('Handling response for', req.url,event);
     if(event instanceof HttpResponse){
       console.log('Request for',req.url,
              'Response Status',event.status,
              'with body',event.body);
     }
  }

  handleError(req:HttpRequest<any>,event: { status: any; error: any; }){
    console.error('Request for', req.url,
         'Response status',event.status,
         'with error', event.error);
  }

}
