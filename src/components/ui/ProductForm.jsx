import { useEffect, useState } from "react";
import { defaultProductValues } from "../../utils/productForm";

function ProductForm({ initialValues, loading, onSubmit, submitLabel }) {
  const [values, setValues] = useState(defaultProductValues);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!initialValues) {
      return;
    }

    setValues({
      title: initialValues.name || "",
      category: initialValues.category || "General",
      price: initialValues.price?.toString() || "",
      description: initialValues.description || "",
      stock: initialValues.stock?.toString() || "1",
      rating: initialValues.rating?.toString() || "4",
      image: null,
    });
    setPreview(initialValues.image || "");
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    if (name === "image") {
      const file = files?.[0] || null;
      setValues((current) => ({ ...current, image: file }));
      setPreview(file ? URL.createObjectURL(file) : "");
      return;
    }

    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel page-fade rounded-[32px] p-6 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-slate-700">Title</span>
          <input
            name="title"
            value={values.title}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
            placeholder="Premium wireless headphones"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Price</span>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
            placeholder="199.99"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Category</span>
          <input
            name="category"
            value={values.category}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
            placeholder="Audio"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Stock</span>
          <input
            name="stock"
            type="number"
            min="0"
            value={values.stock}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Rating</span>
          <input
            name="rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            value={values.rating}
            onChange={handleChange}
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-slate-700">
            Image {initialValues ? "(upload to replace)" : ""}
          </span>
          <input
            name="image"
            type="file"
            accept="image/*"
            onChange={handleChange}
            required={!initialValues}
            className="w-full rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3 text-slate-500 outline-none transition file:mr-4 file:rounded-full file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:border-amber-500"
          />
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-slate-700">Description</span>
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            rows="5"
            required
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
            placeholder="Write a concise product description..."
          />
        </label>
      </div>

      {preview ? (
        <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50">
          <img src={preview} alt="Preview" className="h-64 w-full object-cover" />
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
