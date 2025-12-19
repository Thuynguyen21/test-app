import { TProduct } from '@/types/product';
import { Dispatch } from 'react';

export type IStateCart = {
  cartList: TProduct[];
  isCartLoading: boolean;
};

export type IContextCart = {
  state: IStateCart;
  dispatch: Dispatch<any>;
};
