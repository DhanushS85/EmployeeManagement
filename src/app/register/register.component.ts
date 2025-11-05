import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
        constructor(private http:HttpClient,private router:Router){}
        onReg(details:any)
        {
             this.http.post("http://localhost:8080/emp/register",details).subscribe({
                  next:(res)=>{
                  alert('Registration Successfull')
                  this.router.navigate(['/dashboard'])
             },
             error:(err)=>alert('Error '+err)
             }); 
        }
}
