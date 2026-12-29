import { z } from 'zod';

const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  image: z.url(),
});

const ProductsSchema = z.array(ProductSchema);

export type Product = z.infer<typeof ProductSchema>;

export async function getProducts(): Promise<Product[]> {
  const response = await fetch('https://fakestoreapi.com/products');

  if (!response.ok) {
    throw new Response('Failed to fetch products', { status: 502 });
  }

  const json: unknown = await response.json();

  const validatedProducts = ProductsSchema.safeParse(json);

  if (!validatedProducts.success) {
    throw new Response('Invalid products format', { status: 502 });
  }

  return validatedProducts.data;
}

export async function getProductById(id: number): Promise<Product> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);

  if (!response.ok) {
    throw new Response('Failed to fetch product', { status: 502 });
  }

  const json: unknown = await response.json();

  const validatedProduct = ProductSchema.safeParse(json);

  if (!validatedProduct.success) {
    throw new Response('Invalid product format', { status: 502 });
  }

  return validatedProduct.data;
}
