'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useStore } from '@/contexts/cart';
import {
  decreaseQtyAction,
  increaseQtyAction,
  removeQtyAction,
} from '@/contexts/cart/actions';

interface CartListItemsModalProps {
  openCartModal: boolean;
  onHandleCartModal: () => void;
}

export default function CartListItemsModal({
  openCartModal,
  onHandleCartModal,
}: CartListItemsModalProps) {
  const {
    state: { cartList },
    dispatch,
  } = useStore();

  const increaseQty = (id: number) => {
    dispatch(increaseQtyAction(id));
  };

  const decreaseQty = (id: number) => {
    dispatch(decreaseQtyAction(id));
  };

  const removeItem = (id: number) => {
    dispatch(removeQtyAction(id));
  };

  const subtotal = cartList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <Dialog
      open={openCartModal}
      onClose={onHandleCartModal}
      className="relative z-10"
    >
      <DialogBackdrop className="fixed inset-0 bg-gray-500/75" />

      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
            <DialogPanel className="pointer-events-auto w-screen max-w-md transform bg-white shadow-xl transition-all">
              <div className="flex h-full flex-col">
                {/* HEADER */}
                <div className="flex items-center justify-between px-4 py-4 sm:px-6">
                  <DialogTitle className="text-lg font-medium text-gray-900">
                    Shopping Cart
                  </DialogTitle>
                  <button
                    onClick={onHandleCartModal}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                {/* ITEMS */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6">
                  <ul className="-my-6 divide-y divide-gray-200">
                    {cartList.map((product) => (
                      <li key={product.id} className="flex py-6">
                        <img
                          src={product.imgSrc}
                          alt={product.imageAlt}
                          className="h-24 w-24 rounded-md object-cover"
                        />

                        <div className="ml-4 flex flex-1 flex-col">
                          <div className="flex justify-between text-base font-medium text-gray-900">
                            <h3>{product.name}</h3>
                            <p>${product.price}</p>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            {/* QTY */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => decreaseQty(product.id)}
                                disabled={product.quantity === 1}
                                className="h-7 w-7 rounded border text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                              >
                                −
                              </button>

                              <span className="min-w-[24px] text-center text-black">
                                {product.quantity}
                              </span>

                              <button
                                onClick={() => increaseQty(product.id)}
                                className="h-7 w-7 rounded border text-gray-600 hover:bg-gray-100"
                              >
                                +
                              </button>
                            </div>

                            {/* REMOVE */}
                            <button
                              onClick={() => removeItem(product.id)}
                              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* FOOTER */}
                <div className="border-t px-4 py-6 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Subtotal</p>
                    <p>${subtotal.toFixed(2)}</p>
                  </div>

                  <div className="mt-6">
                    <button className="w-full rounded-md bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
                      Checkout
                    </button>
                  </div>

                  <div className="mt-4 text-center text-sm">
                    <button
                      onClick={onHandleCartModal}
                      className="font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      Continue Shopping →
                    </button>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
