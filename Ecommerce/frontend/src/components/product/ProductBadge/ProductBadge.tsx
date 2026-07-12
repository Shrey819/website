import type { ReactNode } from "react";

type ProductBadgeProps = {
  children: ReactNode;
  tone?: "sale" | "stock" | "muted";
};

const ProductBadge = ({ children, tone = "muted" }: ProductBadgeProps) => {
  return <span className={`product-badge product-badge--${tone}`}>{children}</span>;
};

export default ProductBadge;

