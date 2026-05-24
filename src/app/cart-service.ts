import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  items = signal<string[]>([])

  addItem(item: string) {
    this.items.update(currentItems => [...currentItems, item])
  }
}
