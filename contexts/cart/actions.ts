import { TProduct } from '@/types/product';
import * as actions from './constants';

export const addItemToCart = (payload: TProduct) => ({
  type: actions.ADD_ITEMS_TO_CART,
  payload,
});
export const increaseQtyAction = (payload: number) => ({
  type: actions.INCREASE_QTY,
  payload,
});

export const decreaseQtyAction = (payload: number) => ({
  type: actions.DECREASE_QTY,
  payload,
});

export const removeQtyAction = (payload: number) => ({
  type: actions.REMOVE_ITEM,
  payload,
});
