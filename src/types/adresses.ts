import { CheckoutAddress } from "./checkOut";

export type AddressInput = CheckoutAddress & { name: string };
export type SavedAddress = AddressInput & { _id: string };
