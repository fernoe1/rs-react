import { getProducts } from '@/feature/product/api/product-api';
import Product from '@/page/product';
import { createBrowserRouter } from 'react-router';

const Router = createBrowserRouter([
  {
    path: '/',
    element: <Product />,
    loader: async () => {
      return await getProducts();
    },
  },
]);

export default Router;
