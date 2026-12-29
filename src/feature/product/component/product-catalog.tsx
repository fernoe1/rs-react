import s from '@/feature/product/component/product-catalog.module.css';
import type { Product } from '../api/product-api';
import ProductCard from './product-card';
import { useContext } from 'react';
import { ThemeContext } from '../context/theme-context';

const ProductCatalog = ({ products }: { products: Product[] }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <section className={`${s.catalog} ${s[theme]}`}>
      <ul className={s.list}>
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </ul>
    </section>
  );
};

export default ProductCatalog;
