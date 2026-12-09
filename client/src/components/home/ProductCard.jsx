
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

function ProductCard({ name, description, image, price, link, tag }) {
  return (
    <article className="group bg-white border border-gray-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-gray-200/70 hover:-translate-y-1 transition-all duration-500">

      {/* Product Image */}
      <Link
        to={link}
        className="relative block bg-[#f7f7f7] p-7 sm:p-9 overflow-hidden"
      >
        {tag && (
          <span className="absolute top-5 left-5 z-10 bg-orange-600 text-white text-[10px] uppercase tracking-wider font-bold px-4 py-2 rounded-full">
            {tag}
          </span>
        )}

        <div className="h-64 sm:h-72 flex items-center justify-center">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
          />
        </div>

        <div className="absolute bottom-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
          <ArrowUpRight size={20} />
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-6 sm:p-8">

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-orange-600 font-bold mb-2">
              P-Stores Collection
            </p>

            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              {name}
            </h3>
          </div>

          <ShoppingBag size={21} className="text-gray-300 mt-1 shrink-0" />
        </div>

        <p className="text-gray-500 text-sm leading-7 mt-4 min-h-[84px]">
          {description}
        </p>

        <div className="border-t border-gray-100 mt-5 pt-5 flex items-center justify-between gap-4">

          <div>
            <p className="text-xs text-gray-400 mb-1">
              Starting from
            </p>
            <p className="text-xl font-black text-gray-900">
              {price}
            </p>
          </div>

          <Link
            to={link}
            className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-3.5 rounded-full text-sm font-bold hover:bg-orange-600 transition-colors duration-300"
          >
            View Product
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </div>
    </article>
  );
}

export default ProductCard;
