import { useContext } from 'react';

import CartContext from './context';

export const useStore = () => {
  const { state, dispatch } = useContext(CartContext);

  return { state, dispatch };
};
