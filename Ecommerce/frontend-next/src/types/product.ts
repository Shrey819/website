export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  image: string;
  shortDescription: string;
  createdAt: string;
};

export type ProductGalleryVariant = "front" | "detail" | "context";

export type ProductGalleryItem = {
  key: string;
  label: string;
  description: string;
  variant: ProductGalleryVariant;
  futureImagePath?: string;
};
