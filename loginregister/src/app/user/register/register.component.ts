import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import {Router} from '@angular/router';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  public username = '';
  public password = '';
  public message = '';
  constructor(private userService: UserService) { }

  ngOnInit(): void {
   
  }

  register() {
    this.userService.register(this.username, this.password)
      .subscribe((resp) => {
        console.log('Successfully registered');
        this.message = resp.msg;
        
      }, (err) => {
        console.error('Error registering', err);
        this.message = err.error.msg;
      });
  }


}
