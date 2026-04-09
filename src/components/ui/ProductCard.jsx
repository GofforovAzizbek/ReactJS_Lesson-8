import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../services/api";
import { formatCurrency, normalizeImageUrl } from "../../utils/formatters";

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group glass-panel page-fade overflow-hidden rounded-[28px] transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="aspect-[4/3] overflow-hidden bg-amber-50">
        <img
          src={normalizeImageUrl(API_BASE_URL, product.image)}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
            {product.category}
          </span>
          <span className="text-sm text-slate-500">{product.rating} rating</span>
        </div>

        <div>
          <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-slate-900">{product.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xl font-semibold text-slate-950">{formatCurrency(product.price)}</span>
          <span className="text-sm font-medium text-amber-700 transition group-hover:text-amber-900">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
