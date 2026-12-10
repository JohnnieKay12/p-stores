import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

function ProductCard({ name, description, image, price, link, tag }) {
  return (
    <article className="group bg-white border border-[#E8EAE2] rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-[#294B32]/10 hover:-translate-y-1 transition-all duration-500">

      {/* Product Image */}
      <Link
        to={link}
        className="relative block bg-[#F5F6F0] p-6 sm:p-8 overflow-hidden"
      >
        {tag && (
          <span className="absolute top-5 left-5 z-10 bg-[#245532] text-white text-[10px] uppercase tracking-wider font-extrabold px-4 py-2 rounded-full">
            {tag}
          </span>
        )}

        <div className="h-64 sm:h-72 flex items-center justify-center">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="absolute bottom-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#245532] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
          <ArrowUpRight size={20} />
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-6 sm:p-8">

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-widest text-[#477B45] font-extrabold mb-2">
              P-Stores Collection
            </p>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#203C29] leading-snug">
              {name}
            </h3>
          </div>

          <ShoppingBag
            size={21}
            className="text-[#A7B9A1] mt-1 shrink-0"
          />
        </div>

        <p className="text-slate-500 text-sm leading-7 mt-4 min-h-[84px]">
          {description}
        </p>

        <div className="border-t border-[#EDF0E9] mt-5 pt-5 flex items-center justify-between gap-3">

          <div className="shrink-0">
            <p className="text-xs text-slate-400 mb-1">
              Starting from
            </p>

            <p className="text-xl font-black text-[#203C29]">
              {price}
            </p>
          </div>

          <Link
            to={link}
            className="inline-flex items-center justify-center gap-2 bg-[#245532] text-white px-4 sm:px-5 py-3.5 rounded-full text-xs sm:text-sm font-bold hover:bg-[#183D25] transition-colors duration-300"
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
