import { BrandI } from "./brand";
import { CategoryI } from "./category";
import { SubcategoryI } from "./subcategory";

export interface cartProductI {
    subcategory: SubcategoryI[];
    _id: string;
    title: string;
    slug: string;
    quantity: number;
    imageCover: string;
    category: CategoryI;
    brand: BrandI;
    ratingsAverage: number;
    id: string;
};