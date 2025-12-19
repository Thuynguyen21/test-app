'use client';
import { PRODUCT_LIST } from '@/constants';
import { useStore } from '@/contexts/cart';
import { addItemToCart } from '@/contexts/cart/actions';
import { TProduct } from '@/types/product';

export default function Home() {
  const { dispatch } = useStore();

  const handleAddCartItem = (item: TProduct) => () => {
    dispatch(addItemToCart({ ...item, quantity: 1 }));
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Customers also purchased
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {PRODUCT_LIST.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-lg border bg-white p-3 shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={product.imgSrc}
                  alt={product.imageAlt}
                  className="aspect-square w-full rounded-md object-cover"
                />

                {/* Rx Badge */}
                {product.isPrescription && (
                  <span className="absolute top-2 left-2 rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">
                    Rx
                  </span>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 opacity-0 group-hover:opacity-100 transition">
                  <button
                    className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    onClick={handleAddCartItem(product)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {product.category}
                  </p>
                </div>

                <p className="text-sm font-semibold text-gray-900">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
