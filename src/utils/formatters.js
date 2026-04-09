export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value || 0);
}

export function normalizeImageUrl(baseUrl, imagePath) {
  if (!imagePath) {
    return "https://placehold.co/800x600/f3eadf/6b7280?text=Northstar";
  }

  const normalizedPath = imagePath.replace("/images/", "/Images/");
  return `${baseUrl}${normalizedPath}`;
}
