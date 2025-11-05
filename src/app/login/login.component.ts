import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
     constructor(private http:HttpClient,private router:Router){}
      onLogin(details: any) {
          this.http.post("http://localhost:8080/emp/login", details).subscribe({
          next: (res: any) => {
          alert("Login Successful");
          this.router.navigate(['/dashboard']);
      },
          error: (err) => {
          alert("Invalid Username or Password");
          console.error(err);
      }
    });
  }
}
