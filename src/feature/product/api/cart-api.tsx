import { z } from 'zod';
import { getProductById } from '@/feature/product/api/product-api';

const CartItemSchema = z.object({
  id: z.number(),
  quantity: z.number().int().positive(),
});

const CartProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  image: z.url(),
  quantity: z.number().int().positive(),
  subtotal: z.number(),
});

export const CartItemsSchema = z.array(CartItemSchema);

export type CartItem = z.infer<typeof CartItemSchema>;

export type CartProduct = z.infer<typeof CartProductSchema>;

export async function getCartProducts(items: CartItem[]): Promise<CartProduct[]> {
  const validatedItems = CartItemsSchema.safeParse(items);

  if (!validatedItems.success) {
    throw new Response('Invalid cart format', { status: 400 });
  }

  const cartProducts = await Promise.all(
    validatedItems.data.map(async (item) => {
      const product = await getProductById(item.id);

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      };
    }),
  );

  const validatedProducts = z.array(CartProductSchema).safeParse(cartProducts);

  if (!validatedProducts.success) {
    throw new Response('Invalid cart products format', { status: 502 });
  }

  return validatedProducts.data;
}
