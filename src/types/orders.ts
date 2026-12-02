import { cartProductI } from "@/interfaces/cartProduct";

export type Order = {
    _id: string;
    id: number;
    createdAt: string;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;
    cartItems: {
        _id: string;
        count: number;
        price: number;
        product: Pick<cartProductI, "title"> | null;
    }[];
};