import React, { ReactNode } from 'react';
import { CartProvider } from './CartContext';
import { MenuProvider } from './MenuContext';
import { OrdersProvider } from './OrdersContext';

// Only mounted while someone is signed in, so favourites, cart and orders start fresh each time.
// Order matters: orders need the cart.
export const SessionProvider: React.FC<{ children: ReactNode }> = ({ children }) => (
  <MenuProvider>
    <CartProvider>
      <OrdersProvider>{children}</OrdersProvider>
    </CartProvider>
  </MenuProvider>
);
