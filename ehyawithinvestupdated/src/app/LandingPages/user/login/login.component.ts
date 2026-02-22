import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../services/user.service'; 
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  public email = '';
  public password = '';


  constructor(private userService: UserService, private router: Router) { 
  }

  ngOnInit(): void {}
  login() {
    this.userService.login(this.email, this.password)
      .subscribe((resp) => {
       console.log('Successfully logged in');
        this.router.navigate( ['home'], { 
         });
      }, (err) => {
        console.error('Error logging in', err);
        alert('invalid user name or password')
      });
  }
}



