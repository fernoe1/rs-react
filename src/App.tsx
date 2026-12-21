import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '@/ui/layout';
import { characterDetailLoader, characterListLoader } from '@/features/character/loaders';
import { AboutPage } from '@/pages/about';
import { CharacterDetailPage } from '@/pages/character-detail';
import { CharacterListPage } from '@/pages/character-list';
import { NotFoundPage } from '@/pages/not-found';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, loader: characterListLoader, element: <CharacterListPage /> },
      { path: 'character/:id', loader: characterDetailLoader, element: <CharacterDetailPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
