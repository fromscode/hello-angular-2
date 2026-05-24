import { computed, Injectable, signal } from '@angular/core';
import Product from '../Product';
import CartItem from './CartItem';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  items = signal<CartItem[]>([])

  totalItems = computed<number>(() => this.items().reduce((p, c) => p + c.purchaseQuantity, 0))

  addItem(item: CartItem) {
    this.items.update(currentItems => {
      let exists = false;
      const newItems = currentItems.map(existingItem => {
        if (existingItem.id === item.id) {
          exists = true;
          return {...existingItem, purchaseQuantity: existingItem.purchaseQuantity + 1};
        }
        else return existingItem;
      })

      if (!exists) newItems.push(item);

      return newItems;
    })
  }
}
