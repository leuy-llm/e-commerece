import { IoCartOutline } from "react-icons/io5";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; // ⬅️ import your context
import { toast } from "react-toastify";
interface Product {
  id: number; // ⬅️ Make sure id is included
  image: string;
  title: string;
  price: number;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ⬅️ grab addToCart from context
  console.log(addToCart, "addToCart");
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl overflow-hidden group cursor-pointer flex flex-col h-full"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden h-40">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain aspect-square bg-gray-100 group-hover:scale-105 transition-transform duration-300"
          onClick={() => navigate(`/products/${product.id}`)}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src =
              "https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=No+Image";
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-lato font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {product.title}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 justify-between mb-2 mt-auto">
          <span className="text-lg font-lato font-bold text-blue-600">
            $
            {typeof product.price === "number"
              ? product.price.toFixed(2)
              : product.price}
          </span>
        </div>
          <button onClick={() => {
            addToCart({ ...product, qty: 1 });
            toast.success(`${product.title} added to cart! 🛒`);
          }}
          className="bg-blue-600 sm:text-sm text-xs font-lato flex items-center justify-center gap-2 sm:py-2 hover:bg-blue-700 text-white py-2 px-2 sm:rounded-lg rounded-sm font-semibold transition-colors duration-200 transform hover:scale-105"
        >
          <IoCartOutline className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
