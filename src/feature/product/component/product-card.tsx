import s from '@/feature/product/component/product-card.module.css';
import type { Product } from '@/feature/product/api/product-api';
import { useCartStore } from '@/feature/product/store/use-cart-store';
import { useContext } from 'react';
import { ThemeContext } from '../context/theme-context';

const ProductCard = (product: Product) => {
  const { theme } = useContext(ThemeContext);

  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const quantity = useCartStore(
    (state) => state.items.find((item) => item.id === product.id)?.quantity ?? 0,
  );

  return (
    <li className={s.card}>
      <img className={s.image} src={product.image} alt={product.title} />

      <div className={s.info}>
        <span className={s.title}>{product.title}</span>

        <span className={s.price}>${product.price}</span>
      </div>

      <div className={s.actions}>
        <button
          className={theme === 'dark' ? s.darkButton : ''}
          onClick={() => removeItem(product.id)}
          aria-label={`Remove ${product.title}`}
        >
          -
        </button>

        <span className={s.quantity}>{quantity}</span>

        <button
          className={theme === 'dark' ? s.darkButton : ''}
          onClick={() => addItem(product.id)}
          aria-label={`Add ${product.title}`}
        >
          +
        </button>
      </div>
    </li>
  );
};

export default ProductCard;
