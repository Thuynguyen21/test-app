'use client';

import { ReactNode, useReducer } from 'react';

import CartReducer, { initialState } from './reducers';
import CartContext from './context';

function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(CartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
