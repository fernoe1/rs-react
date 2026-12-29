import s from '@/feature/product/component/product-cart.module.css';
import { useCartStore } from '@/feature/product/store/use-cart-store';
import { getCartProducts, type CartProduct } from '@/feature/product/api/cart-api';
import { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/theme-context';

const ProductCart = () => {
  const items = useCartStore((state) => state.items);

  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    let cancelled = false;

    async function fetchCartProducts() {
      if (items.length === 0) {
        setProducts([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const cartProducts = await getCartProducts(items);

        if (!cancelled) {
          setProducts(cartProducts);
        }
      } catch {
        if (!cancelled) {
          setError('Failed to load cart products.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCartProducts();

    return () => {
      cancelled = true;
    };
  }, [items]);

  const total = products.reduce((sum, product) => sum + product.subtotal, 0);

  return (
    <>
      <button className={`${s.cartButton} ${s[theme]}`} onClick={() => setIsOpen(true)}>
        Cart ({items.reduce((sum, item) => sum + item.quantity, 0)})
      </button>

      <button
        type="button"
        className={`${s.overlay} ${isOpen ? s.overlayVisible : ''}`}
        onClick={() => setIsOpen(false)}
        aria-label="Close cart"
      />

      <aside className={`${s.cart} ${s[theme]} ${isOpen ? s.open : ''}`}>
        <div className={s.header}>
          <h2>Your Cart</h2>

          <button className={`${s.closeButton} ${s[theme]}`} onClick={() => setIsOpen(false)}>
            &times;
          </button>
        </div>

        <div className={s.items}>
          {isLoading && <p>Loading cart...</p>}

          {error && <p>{error}</p>}

          {!isLoading && !error && products.length === 0 && (
            <p className={s.empty}>Your cart is empty.</p>
          )}

          {!isLoading &&
            products.map((product) => (
              <div className={s.item} key={product.id}>
                <h3>{product.title}</h3>

                <p>Price: ${product.price.toFixed(2)}</p>

                <p>Quantity: {product.quantity}</p>

                <p>Subtotal: ${product.subtotal.toFixed(2)}</p>
              </div>
            ))}
        </div>

        {products.length > 0 && !isLoading && (
          <div className={s.footer}>
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>
        )}
      </aside>
    </>
  );
};

export default ProductCart;
