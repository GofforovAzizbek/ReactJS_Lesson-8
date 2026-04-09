import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductForm from "../../components/ui/ProductForm";
import StatusView from "../../components/ui/StatusView";
import { productService } from "../../services/api";
import { createProductFormData } from "../../utils/productForm";

function AdminProductFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode !== "edit") {
      return;
    }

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
  }, [id, mode]);

  const handleSubmit = async (values) => {
    try {
      setSaving(true);
      setError("");
      const payload = createProductFormData(values);

      if (mode === "edit") {
        await productService.updateProduct(id, payload);
      } else {
        await productService.createProduct(payload);
      }

      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save this product.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <StatusView title="Loading" message="Preparing the product editor..." />;
  }

  if (error && mode === "edit" && !product) {
    return (
      <StatusView
        title="Editor Unavailable"
        message={error}
        action={
          <Link
            to="/admin"
            className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Back to admin
          </Link>
        }
      />
    );
  }

  return (
    <section className="space-y-6">
      <div className="glass-panel page-fade rounded-[36px] p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-700">
          {mode === "edit" ? "Update product" : "Create product"}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
          {mode === "edit" ? "Edit product details" : "Add a new catalog item"}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          Keep the form minimal, clear, and aligned with the backend fields required by the mock API.
        </p>
      </div>

      {error && product ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : null}

      <ProductForm
        initialValues={product}
        loading={saving}
        onSubmit={handleSubmit}
        submitLabel={mode === "edit" ? "Update product" : "Create product"}
      />
    </section>
  );
}

export default AdminProductFormPage;
