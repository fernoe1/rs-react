import s from '@/feature/product/component/product-header.module.css';
import ProductCart from '@/feature/product/component/product-cart';
import { useContext } from 'react';
import { ThemeContext } from '@/feature/product/context/theme-context';

const ProductHeader = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`${s.header} ${s[theme]}`}>
      <div className={s.actions}>
        <button onClick={toggleTheme}>Theme</button>
        <ProductCart />
      </div>
    </header>
  );
};

export default ProductHeader;
