import type { Product } from '@/feature/product/api/product-api';
import ProductCatalog from '@/feature/product/component/product-catalog';
import ProductHeader from '@/feature/product/component/product-header';
import { useLoaderData } from 'react-router';

const ProductPage = () => {
  const products = useLoaderData() as Product[];

  return (
    <>
      <ProductHeader />
      <ProductCatalog products={products} />
    </>
  );
};

export default ProductPage;
