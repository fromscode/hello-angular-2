import { Component, computed, Signal } from '@angular/core';
import { CartService } from '../cart-service';
import CartItem from '../CartItem';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart { 
  items: Signal<CartItem[]>;

  totalAmount = computed<number>(() => this.items().reduce((p, c) => p + c.price * c.purchaseQuantity, 0));

  constructor(public cartService: CartService){
    this.items = cartService.items;
  }

}
