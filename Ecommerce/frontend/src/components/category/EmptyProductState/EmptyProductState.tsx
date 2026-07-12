type EmptyProductStateProps = {
  onReset: () => void;
};

const EmptyProductState = ({ onReset }: EmptyProductStateProps) => {
  return (
    <section className="empty-product-state" aria-live="polite">
      <h2>No products match these filters</h2>
      <p>Try clearing filters or widening the price and rating range.</p>
      <button type="button" className="button button--primary" onClick={onReset}>Reset Filters</button>
    </section>
  );
};

export default EmptyProductState;

