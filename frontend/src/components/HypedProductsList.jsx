export function HypedProductsList({ products, loading, error }) {
  if (loading) {
    return <p>Loading hype data…</p>;
  }

  if (error) {
    return <p className="error">Unable to load products: {error}</p>;
  }

  if (!products.length) {
    return <p>No products are ranked yet.</p>;
  }

  return (
    <ol className="hype-list">
      {products.map((product) => (
        <li key={product.id} className="hype-list-item">
          <div className="rank-badge">#{product.rank}</div>
          <div className="product-details">
            <a href={product.homepageUrl} target="_blank" rel="noreferrer">
              {product.name}
            </a>
            <p>{product.tagline}</p>
            <small>
              Hype score: {product.hypeScore} · Mentions: {product.mentionCount}
            </small>
          </div>
        </li>
      ))}
    </ol>
  );
}
