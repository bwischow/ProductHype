import { useEffect, useState } from "react";
import { HypedProductsList } from "./components/HypedProductsList.jsx";

export default function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products/hyped-today");
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const payload = await response.json();
        setProducts(payload.products ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load products.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="page">
      <h1>Product Hype</h1>
      <p className="subtitle">Top trending launches for today.</p>
      <HypedProductsList products={products} loading={loading} error={error} />
    </main>
  );
}
