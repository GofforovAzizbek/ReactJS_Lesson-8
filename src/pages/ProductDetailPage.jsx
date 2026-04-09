import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusView from "../components/ui/StatusView";
import { API_BASE_URL, productService } from "../services/api";
import { formatCurrency, normalizeImageUrl } from "../utils/formatters";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const result = await productService.getProductById(id);
        setProduct(result);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load this product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <StatusView title="Loading" message="Opening the full product view..." />;
  }

  if (error || !product) {
    return (
      <StatusView
        title="Product Missing"
        message={error || "We couldn't find the product you requested."}
        action={
          <Link
            to="/"
            className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Back to catalog
          </Link>
        }
      />
    );
  }

  return (
    <section className="page-fade grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="glass-panel overflow-hidden rounded-[36px]">
        <img
          src={normalizeImageUrl(API_BASE_URL, product.image)}
          alt={product.name}
          className="h-full min-h-[360px] w-full object-cover"
        />
      </div>

      <div className="glass-panel rounded-[36px] p-8 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900">
            {product.category}
          </span>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">{product.rating} rating</span>
        </div>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{product.name}</h1>
        <p className="mt-4 text-base leading-8 text-slate-600">{product.description}</p>

        <div className="mt-8 grid gap-4 rounded-[28px] bg-white/80 p-6 sm:grid-cols-3">
          <div>
            <p className="text-sm text-slate-500">Price</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{formatCurrency(product.price)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Stock</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{product.stock}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Shipping</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">Fast</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
          >
            Back to catalog
          </Link>
          <Link
            to="/admin"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Manage in admin
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
