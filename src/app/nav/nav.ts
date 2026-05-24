import { Component, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  totalItems: Signal<number>;
  constructor(private cartService: CartService) {
    this.totalItems = cartService.totalItems;
  }
}
