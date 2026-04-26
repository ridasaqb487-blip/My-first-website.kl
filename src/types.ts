/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  name: string;
  price: number;
}

export interface Store {
  id: string;
  name: string;
  type: 'restaurant' | 'mart';
  category: string;
  location: string;
  time: string;
  rating: string;
  emoji: string;
  items: MenuItem[];
}

export interface CartItem {
  id: string; // unique id for the cart entry
  storeName: string;
  itemName: string;
  price: number;
}
