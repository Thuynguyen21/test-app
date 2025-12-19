'use client';

import { createContext } from 'react';

import { IContextCart } from './types';
import { initialState } from './reducers';

const CartContext = createContext<IContextCart>({
  state: initialState,
  dispatch: () => null,
});

export default CartContext;
