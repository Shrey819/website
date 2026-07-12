import type { Product, ProductGalleryItem, ProductGalleryVariant } from "@/types/product";

const variantLabels: Record<Product["categorySlug"], Record<ProductGalleryVariant, { label: string; description: string }>> = {
  sensors: {
    front: {
      label: "Detection face",
      description: "Illustrative front view showing the sensing face and body style placeholder.",
    },
    detail: {
      label: "Connection detail",
      description: "Illustrative connection and output detail for wiring context.",
    },
    context: {
      label: "Signal range context",
      description: "Illustrative application view showing signal range in an automation cell.",
    },
  },
  plcs: {
    front: {
      label: "Controller front",
      description: "Illustrative controller front view with display and status indicators.",
    },
    detail: {
      label: "I/O terminal detail",
      description: "Illustrative terminal view for inputs, outputs, and field wiring.",
    },
    context: {
      label: "Control-panel context",
      description: "Illustrative control-panel placement view for cabinet planning.",
    },
  },
  drives: {
    front: {
      label: "Display panel",
      description: "Illustrative drive display and control-panel front view.",
    },
    detail: {
      label: "Terminal detail",
      description: "Illustrative terminal view for motor and control wiring.",
    },
    context: {
      label: "Motor-control context",
      description: "Illustrative motor-control application view for drive usage.",
    },
  },
};

const fallbackLabels: Record<ProductGalleryVariant, { label: string; description: string }> = {
  front: {
    label: "Front view",
    description: "Illustrative product front view placeholder.",
  },
  detail: {
    label: "Detail view",
    description: "Illustrative product detail placeholder.",
  },
  context: {
    label: "Application context",
    description: "Illustrative product application placeholder.",
  },
};

export const getProductGallery = (product: Product): ProductGalleryItem[] => {
  const labels = variantLabels[product.categorySlug] ?? fallbackLabels;

  return (["front", "detail", "context"] as const).map((variant) => ({
    key: `${product.id}-${variant}`,
    variant,
    label: labels[variant].label,
    description: `${labels[variant].description} Real product photography can replace this placeholder later for ${product.sku}.`,
  }));
};
