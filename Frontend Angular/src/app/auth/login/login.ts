import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../Core/services/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink,RouterLinkActive,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
constructor(private _authService:Auth){}
login(loginForm:NgForm){
this._authService.login(loginForm.value).subscribe({
next:(res)=>{
  //success login
console.log(res);

},
error:(err)=>{
  //error
 console.log(err)
},
complete:()=>{
console.log('done');

}
})

}
}
