import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  constructor(private cartService: CartService) {}

  buyCofee() {
    this.cartService.addItem('coffee')
  }
}
