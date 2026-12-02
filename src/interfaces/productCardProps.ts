import { CategoryI } from "./category";

export interface ProductCardProps {
  title: string;
  price: number;
  priceAfterDiscount: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  images: string[];
  imageCover: string;
  category: CategoryI;
  _id: string;
}
