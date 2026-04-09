import { Link, useNavigate } from "react-router-dom";
import StatusView from "../../components/ui/StatusView";
import { useProducts } from "../../hooks/useProducts";
import { productService } from "../../services/api";
import { formatCurrency } from "../../utils/formatters";

function AdminProductsPage() {
  const navigate = useNavigate();
  const { products, loading, error, refreshProducts } = useProducts();

  const handleDelete = async (productId, productName) => {
    const shouldDelete = window.confirm(`Delete "${productName}"?`);

    if (!shouldDelete) {
      return;
    }

    try {
      await productService.deleteProduct(productId);
      await refreshProducts();
    } catch (err) {
      window.alert(err.response?.data?.message || "Unable to delete this product.");
    }
  };

  if (loading) {
    return <StatusView title="Loading" message="Opening product management..." />;
  }

  if (error) {
    return (
      <StatusView
        title="Unable To Load Admin Data"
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
    <section className="page-fade space-y-6">
      <div className="glass-panel flex flex-col gap-5 rounded-[36px] p-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-amber-700">Admin panel</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Product management</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Create new items, update catalog details, and remove products with a simple protected workflow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/create")}
          className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
        >
          Create product
        </button>
      </div>

      <div className="glass-panel overflow-hidden rounded-[32px]">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-950 text-left text-sm text-white">
              <tr>
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Stock</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white/65">
              {products.map((product) => (
                <tr key={product.id} className="text-sm text-slate-700">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <p className="mt-1 max-w-sm text-slate-500 line-clamp-1">{product.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">{formatCurrency(product.price)}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/admin/edit/${product.id}`}
                        className="rounded-full border border-slate-200 px-4 py-2 font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(product.id, product.name)}
                        className="rounded-full bg-red-50 px-4 py-2 font-medium text-red-700 transition hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminProductsPage;
