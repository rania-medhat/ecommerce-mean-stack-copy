import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../Core/services/auth';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [RouterLink,RouterLinkActive,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
constructor(private _auth:Auth,private _router:Router){}

register(registerForm:NgForm){
  this._auth.register(registerForm.value as any).subscribe({
    next:(res)=>{
      console.log(res);
      this._router.navigate(['auth/login']);
    },
    error:(err)=>{
      console.log(err);
    },
    complete:()=>{
      console.log('done');
    }
  })
}
}
