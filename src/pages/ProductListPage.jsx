import ProductGrid from "../components/ui/ProductGrid";
import StatusView from "../components/ui/StatusView";
import { useProducts } from "../hooks/useProducts";

function ProductListPage() {
  const { products, loading, error, refreshProducts } = useProducts();

  if (loading) {
    return <StatusView title="Loading" message="Curating the latest pieces for your storefront..." />;
  }

  if (error) {
    return (
      <StatusView
        title="Something Went Wrong"
        message={error}
        action={
          <button
            type="button"
            onClick={refreshProducts}
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Try again
          </button>
        }
      />
    );
  }

  return (
    <section className="page-fade space-y-8">
      <div className="glass-panel overflow-hidden rounded-[36px] p-8 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-amber-900">
              Modern E-commerce
            </span>
            <div className="space-y-4">
              <h1 className="section-title max-w-2xl font-semibold text-slate-950">
                A clean storefront built for curated products and confident shopping.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600">
                Browse a responsive product catalog with smooth navigation, elegant details, and a minimal
                admin workflow for managing inventory.
              </p>
            </div>
          </div>

          <div className="rounded-[30px] bg-slate-950 p-6 text-white shadow-2xl shadow-slate-950/15">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Live catalog</p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-4xl font-semibold">{products.length}</p>
                <p className="mt-2 text-sm text-slate-300">Products available</p>
              </div>
              <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-200">
                Responsive across desktop, tablet, and mobile
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}

export default ProductListPage;
