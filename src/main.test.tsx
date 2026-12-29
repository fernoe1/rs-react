import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContext } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getCartProducts } from '@/feature/product/api/cart-api';
import { getProductById, getProducts } from '@/feature/product/api/product-api';
import cardStyles from '@/feature/product/component/product-card.module.css';
import cartStyles from '@/feature/product/component/product-cart.module.css';
import catalogStyles from '@/feature/product/component/product-catalog.module.css';
import headerStyles from '@/feature/product/component/product-header.module.css';
import ProductCard from '@/feature/product/component/product-card';
import ProductCatalog from '@/feature/product/component/product-catalog';
import ProductHeader from '@/feature/product/component/product-header';
import { ThemeContext, ThemeContextProvider } from '@/feature/product/context/theme-context';
import { useCartStore } from '@/feature/product/store/use-cart-store';

const PRODUCTS = [
  { id: 1, title: 'Backpack', price: 10.5, image: 'https://example.com/1.png' },
  { id: 2, title: 'T-Shirt', price: 20, image: 'https://example.com/2.png' },
];

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const fakeFetch = async (input: RequestInfo | URL) => {
  const url = String(input);
  if (url.endsWith('/products')) return json(PRODUCTS);
  const product = PRODUCTS.find((p) => url.endsWith(`/products/${p.id}`));
  return product ? json(product) : json({}, 404);
};

const fetchMock = vi.fn(fakeFetch);
const cart = () => useCartStore.getState();
const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeContextProvider>{ui}</ThemeContextProvider>);

beforeEach(() => {
  fetchMock.mockReset().mockImplementation(fakeFetch);
  vi.stubGlobal('fetch', fetchMock);
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('cart store', () => {
  it('adds a new item and increments an existing one', () => {
    cart().addItem(1);
    cart().addItem(2);
    cart().addItem(1);
    expect(cart().items).toEqual([
      { id: 1, quantity: 2 },
      { id: 2, quantity: 1 },
    ]);
  });

  it('decrements, drops items at zero and ignores unknown ids', () => {
    useCartStore.setState({ items: [{ id: 1, quantity: 2 }] });
    cart().removeItem(99);
    cart().removeItem(1);
    expect(cart().items).toEqual([{ id: 1, quantity: 1 }]);
    cart().removeItem(1);
    expect(cart().items).toEqual([]);
  });

  it('deletes one item and clears the cart', () => {
    useCartStore.setState({
      items: [
        { id: 1, quantity: 3 },
        { id: 2, quantity: 1 },
      ],
    });
    cart().deleteItem(1);
    expect(cart().items).toEqual([{ id: 2, quantity: 1 }]);
    cart().clearCart();
    expect(cart().items).toEqual([]);
  });

  it('persists to localStorage and rehydrates from it', async () => {
    cart().addItem(1);
    expect(JSON.parse(localStorage.getItem('cart-storage')!).state.items).toEqual([
      { id: 1, quantity: 1 },
    ]);

    localStorage.setItem(
      'cart-storage',
      JSON.stringify({ state: { items: [{ id: 2, quantity: 4 }] }, version: 0 }),
    );
    await useCartStore.persist.rehydrate();
    expect(cart().items).toEqual([{ id: 2, quantity: 4 }]);
  });
});

describe('API', () => {
  it('returns validated products', async () => {
    await expect(getProducts()).resolves.toEqual(PRODUCTS);
    await expect(getProductById(2)).resolves.toEqual(PRODUCTS[1]);
  });

  it.each([
    ['an HTTP error', () => json({}, 500)],
    ['an invalid body', () => json({ nope: true })],
  ])('throws a 502 response on %s', async (_name, reply) => {
    fetchMock.mockImplementation(async () => reply());
    await expect(getProducts()).rejects.toMatchObject({ status: 502 });
    await expect(getProductById(1)).rejects.toMatchObject({ status: 502 });
  });

  it('computes subtotals and rejects an invalid cart', async () => {
    const [line] = await getCartProducts([{ id: 1, quantity: 3 }]);
    expect(line).toMatchObject({ quantity: 3, subtotal: 31.5 });
    await expect(getCartProducts([{ id: 1, quantity: 0 }])).rejects.toMatchObject({ status: 400 });
  });
});

describe('theme context', () => {
  const Probe = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return <button onClick={toggleTheme}>{theme}</button>;
  };

  it('starts light and toggles both ways', async () => {
    const user = userEvent.setup();
    renderWithTheme(<Probe />);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('light');
    await user.click(button);
    expect(button).toHaveTextContent('dark');
    await user.click(button);
    expect(button).toHaveTextContent('light');
  });

  it('has a safe default without a provider', async () => {
    render(<Probe />);
    await userEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveTextContent('light');
  });
});

describe('components', () => {
  it('ProductCard shows the product and changes its quantity', async () => {
    const user = userEvent.setup();
    renderWithTheme(
      <ul>
        <ProductCard {...PRODUCTS[0]} />
      </ul>,
    );
    const card = within(screen.getByRole('listitem'));

    expect(card.getByRole('img', { name: 'Backpack' })).toHaveAttribute('src', PRODUCTS[0].image);
    expect(card.getByText('$10.5')).toBeInTheDocument();

    await user.click(card.getByRole('button', { name: 'Add Backpack' }));
    await user.click(card.getByRole('button', { name: 'Add Backpack' }));
    expect(card.getByText('2')).toBeInTheDocument();

    await user.click(card.getByRole('button', { name: 'Remove Backpack' }));
    expect(card.getByText('1')).toBeInTheDocument();
  });

  it('ProductCatalog renders a card per product and follows the theme', async () => {
    const { container } = renderWithTheme(
      <>
        <ProductHeader />
        <ProductCatalog products={PRODUCTS} />
      </>,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(container.querySelector('section')).toHaveClass(catalogStyles.light);

    await userEvent.click(screen.getByRole('button', { name: 'Theme' }));
    expect(container.querySelector('section')).toHaveClass(catalogStyles.dark);
    expect(screen.getByRole('banner')).toHaveClass(headerStyles.dark);
    expect(screen.getByRole('button', { name: 'Add Backpack' })).toHaveClass(cardStyles.darkButton);
  });

  it('ProductCart opens, closes and totals the items', async () => {
    const user = userEvent.setup();
    useCartStore.setState({
      items: [
        { id: 1, quantity: 2 },
        { id: 2, quantity: 1 },
      ],
    });
    renderWithTheme(<ProductHeader />);
    const drawer = screen.getByRole('complementary');

    await user.click(screen.getByRole('button', { name: 'Cart (3)' }));
    expect(drawer).toHaveClass(cartStyles.open);
    expect(await screen.findByText('Total: $41.00')).toBeInTheDocument();
    expect(screen.getByText('Subtotal: $21.00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '×' }));
    expect(drawer).not.toHaveClass(cartStyles.open);

    await user.click(screen.getByRole('button', { name: 'Cart (3)' }));
    await user.click(document.querySelector(`.${cartStyles.overlay}`)!);
    expect(drawer).not.toHaveClass(cartStyles.open);
  });

  it('ProductCart shows the empty state, then empties after items are removed', async () => {
    renderWithTheme(<ProductHeader />);
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();

    act(() => cart().addItem(1));
    expect(await screen.findByText('Total: $10.50')).toBeInTheDocument();

    act(() => cart().removeItem(1));
    expect(await screen.findByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('ProductCart shows an error when loading fails', async () => {
    fetchMock.mockImplementation(async () => json({}, 500));
    useCartStore.setState({ items: [{ id: 1, quantity: 1 }] });
    renderWithTheme(<ProductHeader />);
    expect(await screen.findByText('Failed to load cart products.')).toBeInTheDocument();
  });
});

describe('app entry', () => {
  it('throws when #root is missing', async () => {
    await expect(import('@/main')).rejects.toThrow('Root element #root was not found');
  });

  // Keep this last: main.tsx gives no handle to unmount the app it creates.
  it('mounts, loads products through the router and renders the page', async () => {
    vi.resetModules();
    document.body.innerHTML = '<div id="root"></div>';
    await act(() => import('@/main'));
    expect(await screen.findByRole('img', { name: 'Backpack' })).toBeInTheDocument();
  });
});
