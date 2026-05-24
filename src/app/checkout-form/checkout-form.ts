import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import {FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms'

@Component({
  selector: 'app-checkout-form',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout-form.html',
  styleUrl: './checkout-form.css',
})
export class CheckoutForm {
  checkoutForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
  })

  constructor(private httpClient: HttpClient){}

  handleSubmit() {
    const {email, name} = this.checkoutForm.value;
    this.httpClient.post('http://localhost:3000/post', {
      email, name
    }, {
      observe: 'response',
      responseType: 'text'
    }).subscribe({
      next: response => {
        alert("Succesfull");
      },
      error: resposne => {
        console.error(resposne)
        alert('Error');
      }
    });
  }
}
