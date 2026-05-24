import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from './nav/nav';
import { CheckoutForm } from "./checkout-form/checkout-form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, CheckoutForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mini-cafe');
}
