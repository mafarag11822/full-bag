export type CheckoutResponse = {
    "status": string;
    "session": {
        "url": string;
        "success_url": string;
        "cancel_url": string
    }
}
export type CheckoutAddress = {
  details: string;
  phone: string;
  city: string;
};