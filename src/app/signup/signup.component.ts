import { Component } from '@angular/core';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  user ={
    Firstname:  '',
    Lastname: ''
  };


  onSubmit(form:any){
    console.log(form.value)
  }
}
