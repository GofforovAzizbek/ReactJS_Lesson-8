export const defaultProductValues = {
  title: "",
  category: "General",
  price: "",
  description: "",
  stock: "1",
  rating: "4",
  image: null,
};

export function createProductFormData(values) {
  const formData = new FormData();
  formData.append("name", values.title);
  formData.append("category", values.category || "General");
  formData.append("price", values.price);
  formData.append("description", values.description);
  formData.append("stock", values.stock || "1");
  formData.append("rating", values.rating || "4");

  if (values.image instanceof File) {
    formData.append("image", values.image);
  }

  return formData;
}
