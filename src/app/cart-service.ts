import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  items = signal<string[]>([])

  totalItems = computed<number>(() => this.items().length)

  addItem(item: string) {
    this.items.update(currentItems => [...currentItems, item])
  }
}
