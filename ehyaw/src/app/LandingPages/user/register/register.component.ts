import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  public email = '';
  public password = '';
  constructor(private userService: UserService,private router: Router) { }

  ngOnInit(): void {
  }
  register() {
    this.userService.register(this.email, this.password)
      .subscribe((resp) => {
        alert('Successfully registered');
        this.router.navigate(['login']);
      }
        ,
        (err) => {
          console.error('Error registering', err);
          alert('User already exists');
        });
  }

}
