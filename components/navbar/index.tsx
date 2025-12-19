'use client';
import { Disclosure, DisclosureButton } from '@headlessui/react';
import {
  Bars3Icon,
  ShoppingCartIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';
import CartListItemsModal from '../cartListItemsModal';
import { useStore } from '@/contexts/cart';

export function NavBar() {
  const [openCartModal, setOpenCartModal] = useState(false);
  const {
    state: { cartList },
  } = useStore();
  const handleCartModal = () => {
    setOpenCartModal((pre) => !pre);
  };

  const cartCount = useMemo(() => {
    return cartList.length;
  }, [cartList]);

  return (
    <>
      <Disclosure
        as="nav"
        className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
      >
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              {/* Mobile menu button*/}
              <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open main menu</span>
                <Bars3Icon
                  aria-hidden="true"
                  className="block size-6 group-data-open:hidden"
                />
                <XMarkIcon
                  aria-hidden="true"
                  className="hidden size-6 group-data-open:block"
                />
              </DisclosureButton>
            </div>
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
              <div className="flex shrink-0 items-center">
                <span>Logo</span>
              </div>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
              <button
                type="button"
                className="relative rounded-full p-1 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                onClick={handleCartModal}
              >
                <span className="absolute -inset-1.5" />
                <span className="sr-only">View cart</span>

                {/* Cart Icon */}
                <ShoppingCartIcon aria-hidden="true" className="size-6" />

                {/* Cart Count Badge */}
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </Disclosure>
      {/* CART MODAL */}
      <CartListItemsModal
        openCartModal={openCartModal}
        onHandleCartModal={handleCartModal}
      />
    </>
  );
}
