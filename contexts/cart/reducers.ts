import {
  ADD_ITEMS_TO_CART,
  DECREASE_QTY,
  INCREASE_QTY,
  REMOVE_ITEM,
} from './constants';
import { IStateCart } from './types';

export const initialState: IStateCart = {
  cartList: [],
  isCartLoading: false,
};

function CartReducer(
  state: IStateCart,
  action: {
    type: string;
    payload: any;
  },
) {
  switch (action.type) {
    case ADD_ITEMS_TO_CART: {
      const exist = state.cartList.find((i) => i.id === action.payload.id);

      if (exist) {
        return {
          ...state,
          cartList: state.cartList.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  quantity: item.quantity + action.payload.quantity,
                }
              : item,
          ),
        };
      }
      return {
        ...state,
        cartList: [...state.cartList, action.payload],
      };
    }
    case INCREASE_QTY:
      return {
        ...state,
        cartList: state.cartList.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item?.quantity + 1 }
            : item,
        ),
      };

    case DECREASE_QTY:
      return {
        ...state,
        cartList: state.cartList.map((item) =>
          item.id === action.payload && item?.quantity > 1
            ? { ...item, quantity: item?.quantity - 1 }
            : item,
        ),
      };

    case REMOVE_ITEM:
      return {
        ...state,
        cartList: state.cartList.filter((item) => item.id !== action.payload),
      };

    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}
export default CartReducer;
