import { Star, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductViewProps {
  product: Product;
  viewMode: "grid" | "list";
}

const ProductView: React.FC<ProductViewProps> = ({ product, viewMode }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ ...product, qty: 1 });
    toast.success(`${product.title} added to cart! 🛒`);
  };

  return viewMode === "grid" ? (
    // GRID VIEW
    <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 p-4 sm:p-6 flex flex-col items-center group cursor-pointer border border-gray-100 hover:border-gray-300 hover:-translate-y-1">
      <div className="w-full h-48 sm:h-56 lg:h-64 flex items-center justify-center overflow-hidden rounded-lg bg-gray-50 mb-3 sm:mb-4">
        <img
          onClick={() => navigate(`/products/${product.id}`)}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300 cursor-pointer"
          src={product.image}
          alt={product.title}
        />
      </div>
      
      <h1 className="text-sm sm:text-base font-semibold font-lato text-center line-clamp-2 text-gray-800 mb-2 min-h-[2.5rem] sm:min-h-[3rem] px-1 sm:px-2">
        {product.title}
      </h1>
      
      <div className="flex items-center gap-1 font-lato mb-2 sm:mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={12}
            className={`sm:w-3.5 sm:h-3.5 ${
              i < Math.floor(product.rating.rate)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
        <span className="text-xs sm:text-sm text-gray-600 ml-1">
          ({product.rating.count})
        </span>
      </div>
      
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 mt-auto pt-3 sm:pt-4 border-t border-gray-100">
        <p className="text-xl sm:text-2xl font-bold font-lato text-gray-800">
          ${product.price}
        </p>
        <button
          onClick={handleAddToCart}
          className="w-full sm:w-auto bg-blue-500 font-lato font-medium cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-200 flex items-center justify-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-105"
        >
          <ShoppingCart size={16} />
          <span className="text-sm sm:text-base">Add</span>
        </button>
      </div>
    </div>
  ) : (
    // LIST VIEW
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 group cursor-pointer border border-gray-100 hover:border-gray-300">
      <div className="w-full sm:w-32 md:w-40 h-40 sm:h-36 md:h-44 flex-shrink-0 p-2 flex items-center justify-center overflow-hidden rounded-lg bg-gray-100 mx-auto sm:mx-0">
        <img
          onClick={() => navigate(`/products/${product.id}`)}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300 cursor-pointer"
          src={product.image}
          alt={product.title}
        />
      </div>
      
      <div className="flex-1 flex flex-col justify-between w-full sm:min-h-[140px] md:min-h-[160px]">
        <div>
          <h1 className="text-base sm:text-lg font-semibold font-lato line-clamp-2 text-gray-800 mb-2">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-1 font-lato mb-2 sm:mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(product.rating.rate)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
            <span className="text-xs sm:text-sm text-gray-600 ml-1">
              ({product.rating.count})
            </span>
          </div>
          
          <p className="text-sm sm:text-base text-gray-600 line-clamp-2 sm:line-clamp-3 font-lato leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold font-lato text-gray-800">
            ${product.price}
          </p>
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto bg-blue-500 cursor-pointer text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-blue-600 font-lato font-medium transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105"
          >
            <ShoppingCart size={16} className="sm:w-[18px] sm:h-[18px]" />
            <span className="text-sm sm:text-base">Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductView;