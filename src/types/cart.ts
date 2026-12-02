import { cartProductI } from "@/interfaces/cartProduct";

export type CartResponse = {
  status: string;
  message: string;
  numOfCartItems: number;
  cartId: string;
  data: Cart;
  statusMsg: string;
};

export type Cart = {
  _id: string;
  cartOwner: string;
  products: CartProduct[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
};

type CartProduct = {
  count: number;
  _id: string;
  product: cartProductI;
  price: number;
};
