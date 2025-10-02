import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosApiV1 from "../axios/index";
import Loading from "../assets/Loading4.webm";
import Breadcrumb from "../components/Breadcrumb";
import { IoCartOutline } from "react-icons/io5";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

const SingleProduct = () => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [qty, setQty] = useState<number>(1);

  const handleQtyChange = (val: number | string) => {
    let newVal = typeof val === "string" ? parseInt(val.replace(/\D/g, "")) : val;
    if (!newVal || newVal < 1) newVal = 1;
    setQty(newVal);
  };
  
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: singleProduct.id,
      title: singleProduct.title,
      price: singleProduct.price,
      image: singleProduct.image,
      qty,
    });
    toast.success(`${singleProduct.title} added to cart! 🛒`);
  };
  console.log(addToCart, qty,"addToCart");

  const getSingleProduct = async () => {
    try {
      setLoading(true);
      const res = await axiosApiV1.get(`/products/${id}`);
      setSingleProduct(res.data);
    } catch (error) {
      console.error("Failed to fetch product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  const renderStars = (rate: number) => {
    const stars = [];
    const roundedRate = Math.round(rate);
    const emptyStars = 5 - roundedRate;

    for (let i = 0; i < roundedRate; i++) {
      stars.push(
        <AiFillStar key={`full-${i}`} className="text-yellow-400 w-5 h-5" />
      );
    }
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <AiOutlineStar key={`empty-${i}`} className="text-yellow-400 w-5 h-5" />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px]">
        <video muted autoPlay loop className="w-32 h-32 mb-4">
          <source src={Loading} type="video/webm" />
        </video>
        <p className="text-gray-500 font-lato">Loading product details...</p>
      </div>
    );
  }

  if (!singleProduct) {
    return (
      <div className="flex flex-col items-center justify-center h-[300px]">
        <p className="text-red-500 font-semibold">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-0 pb-10">
      <Breadcrumb title={singleProduct.title} />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
        {/* Image Section */}
        <div className="w-full flex items-center justify-center rounded-2xl p-6">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
            className="max-h-[500px] object-contain rounded-lg"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-4">
          <h1 className="md:text-3xl text-2xl text-gray-800 font-lato font-bold">
            {singleProduct.title}
          </h1>
          <span className="text-sm font-lato uppercase tracking-wide text-blue-600 font-semibold">
            {singleProduct.category}
          </span>

          <p className="text-2xl font-lato text-gray-800 font-semibold">
            ${singleProduct.price}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex">{renderStars(singleProduct.rating.rate)}</div>
            <span className="text-gray-600 font-lato text-sm">
              ({singleProduct.rating.count} reviews)
            </span>
          </div>

          <p className="text-gray-700 font-lato leading-relaxed">
            {singleProduct.description}
          </p>

          {/* Qty */}

          <div className="flex items-center gap-4 mt-2">
            <span className="font-lato font-semibold text-gray-600">Qty</span>
            <div className="flex items-center gap-2">
            <button
                onClick={() => handleQtyChange(qty - 1)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-600 font-lato font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
                >
                -
                </button>
              {/* <span className="font-lato font-semibold text-gray-600" val>{qty}</span> */}
              <input
                type="text"
                min="1"
                inputMode="numeric"
                pattern="[0-9]*"
                value={qty}
                onChange={(e) => handleQtyChange(e.target.value)}
                className="w-14 text-center py-2 px-4 focus:outline-none font-lato text-gray-800"
              />
              <button onClick={() => handleQtyChange(qty + 1)} className="bg-gray-200 hover:bg-gray-300 text-gray-600 font-lato font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
                +
              </button>
            </div>
          </div>
          

          <button onClick={handleAddToCart} className="bg-blue-600  cursor-pointer font-lato w-full md:w-auto flex items-center justify-center gap-2 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-transform transform hover:scale-105 mt-4 shadow-md">
            <IoCartOutline className="w-5 h-5" />
            Add ({qty}) to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
