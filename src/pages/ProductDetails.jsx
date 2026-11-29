import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Failed to fetch product details");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="py-16 text-center text-lg font-semibold text-gray-600">Loading product...</p>;
  }

  if (error) {
    return (
      <div className="py-16 text-center">
        <p className="font-semibold text-red-600">{error}</p>
        <button onClick={() => navigate(-1)} className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-white">
          Go Back
        </button>
      </div>
    );
  }

  if (!product || !product.id) {
    return <p className="py-16 text-center text-gray-600">Product not found.</p>;
  }

  return (
    <section>
      <button
        onClick={() => navigate(-1)}
        className="mb-8 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
      >
        ← Back
      </button>

      <div className="grid gap-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="flex min-h-80 items-center justify-center rounded-2xl bg-gray-50 p-8">
          <img src={product.image} alt={product.title} className="max-h-96 max-w-full object-contain" />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">{product.category}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900">{product.title}</h1>
          <p className="mt-5 leading-7 text-gray-600">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-3xl font-extrabold text-gray-900">${product.price}</span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
              ★ {product.rating?.rate ?? "N/A"} ({product.rating?.count ?? 0} reviews)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;