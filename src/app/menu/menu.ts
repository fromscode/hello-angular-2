import { Component, OnDestroy, OnInit, signal} from '@angular/core';
import { CartService } from '../cart-service';
import { ProductService } from '../product-service';
import Product from '../../Product'
import { Subscription } from 'rxjs';
import CartItem from '../CartItem';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit, OnDestroy{
  products = signal<Product[]>([]);
  subscription: Subscription | null = null;
  loading = signal(false);
  err = signal<any>(null);


  constructor(private cartService: CartService, private productService: ProductService) {}

  addItem(item: CartItem) {
    this.cartService.addItem(item);
  }

  ngOnInit(): void {
    this.subscription = this.productService.getProducts().subscribe({
      next: products => {
        this.loading.set(false)
        this.products.set(products)
      },
      error: (err) => {
        this.err.set(err)
      }
    })
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
