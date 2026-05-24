import { Routes } from '@angular/router';
import { Menu } from './menu/menu';
import { Cart } from './cart/cart';
import { App } from './app';

export const routes: Routes = [
    {
        title: 'Menu',
        path: '',
        component: Menu
    },
    {
        path: 'menu',
        redirectTo: '/'
    },
    {
        title: 'Cart',
        path: 'cart',
        component: Cart
    },

];
