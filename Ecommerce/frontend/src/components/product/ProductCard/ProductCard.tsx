import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import type { Product } from "../../../types/product";
import ProductBadge from "../ProductBadge";

type ProductCardProps = {
  product: Product;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="product-card">
      <div className="product-card__media" aria-label={`${product.name} image placeholder`}>
        <span>{product.image}</span>
        {product.discountPercentage ? (
          <ProductBadge tone="sale">-{product.discountPercentage}%</ProductBadge>
        ) : null}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.brand}</span>
          <span>{product.sku}</span>
        </div>
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p>{product.shortDescription}</p>

        <div className="product-card__rating" aria-label={`${product.rating} out of 5 rating placeholder`}>
          <FaStar aria-hidden="true" />
          <span>{product.rating.toFixed(1)}</span>
          <small>({product.reviewCount})</small>
        </div>

        <div className="product-card__price-row">
          <strong>{formatPrice(product.price)}</strong>
          {product.originalPrice ? <s>{formatPrice(product.originalPrice)}</s> : null}
        </div>

        <div className="product-card__status">
          <ProductBadge tone={product.inStock ? "stock" : "muted"}>
            {product.inStock ? "In stock" : "Backorder"}
          </ProductBadge>
          <span>Rating placeholder</span>
        </div>
      </div>

      <div className="product-card__actions">
        <Link to={`/product/${product.id}`} className="button button--ghost">
          View Product
        </Link>
        <button type="button" className="button button--primary">
          <FaShoppingCart aria-hidden="true" />
          Add
        </button>
        <button type="button" className="button button--icon" aria-label={`Add ${product.name} to wishlist`}>
          <FaHeart aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

