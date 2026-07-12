import type { ReactNode } from "react";

type ProductGridProps = {
  children: ReactNode;
};

const ProductGrid = ({ children }: ProductGridProps) => {
  return <div className="product-grid">{children}</div>;
};

export default ProductGrid;

