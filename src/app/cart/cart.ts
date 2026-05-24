import { Component, Signal } from '@angular/core';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart { 
  items: Signal<string[]>;

  constructor(public cartService: CartService){
    this.items = cartService.items;
  }


}
