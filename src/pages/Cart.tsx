import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useUser } from "@clerk/clerk-react";
import emptyCart from "../assets/empty-cart.png";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Cart = ({ location, getLocation }: any) => {
  const { state, updateQty, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const user = useUser();

  // Cart totals
  const subtotal = state.items.reduce((total, item) => total + item.price * item.qty, 0);
  const delivery = 0;
  const handling = 5;
  const total = subtotal + delivery + handling;

  const [formData, setFormData] = useState({
    name: user.isSignedIn ? user.user?.fullName || "" : "",
    county: location?.county || "",
    state: location?.state || "",
    postcode: location?.postcode || "",
    country: location?.country || "",
    phone: "",
  });
  

  const [loading, setLoading] = useState(false);

  // Handle form input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle checkout
  const handleCheckout = async () => {
    if (
      !formData.name ||
      !formData.county ||
      !formData.state ||
      !formData.postcode ||
      !formData.country ||
      !formData.phone
    ) {
      toast.error("Please fill all the fields");
      return;
    }
  
    try {
      setLoading(true);
  
      const orderData = {
        orderId: Math.floor(Math.random() * 1000000).toString(), // Generate random order ID
        userId: user.user?.id,
        items: state.items,
        delivery: formData,
        subtotal,
        handling,
        total,
        status: "confirmed" // Initial status for live tracking
      };
  
      console.log("Order submitted:", orderData);
  
      localStorage.setItem("lastOrder", JSON.stringify(orderData));
  
      await new Promise((res) => setTimeout(res, 2000));
  
      toast.success("Order placed successfully 🎉");
  
      clearCart();
      navigate("/order-success", { state: { orderData } });
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  

  // Quantity management
  const handleQtyChange = (id: number, val: string) => {
    let newVal = parseInt(val.replace(/\D/g, ""));
    if (!newVal || newVal < 1) newVal = 1;
    updateQty(id, newVal);
    toast.success("Quantity updated");
  };

  const increaseQty = (id: number, currentQty: number) => {
    updateQty(id, currentQty + 1);
    toast.success("Quantity increased");
  };

  const decreaseQty = (id: number, currentQty: number) => {
    if (currentQty > 1) {
      updateQty(id, currentQty - 1);
      toast.success("Quantity decreased");
    }
  };

  const removeItem = (id: number) => {
    removeFromCart(id);
    toast.success("Item removed from Cart");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-lato sm:text-3xl lg:text-4xl font-bold text-slate-900">
            My Cart ({state.items.length})
          </h1>
        </div>

        {/* Empty cart */}
        {state.items.length === 0 ? (
          <div className="flex flex-col gap-4 justify-center items-center py-12 sm:py-16">
            <h1 className="text-red-500 font-lato text-xl sm:text-2xl lg:text-3xl font-bold text-center px-4">
              Your cart is empty.
            </h1>
            <img src={emptyCart} alt="Empty cart" className="w-48 sm:w-64 lg:w-80 h-auto" />
            <button
              onClick={() => navigate("/products")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6 lg:space-y-8">
            {/* Cart Items */}
            <div className="space-y-3 sm:space-y-4">
              <AnimatePresence>
                {state.items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      {/* Image + Info */}
                      <div className="flex items-center gap-3 sm:gap-4 flex-1 w-full sm:w-auto">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-contain bg-slate-50 rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h2 className="font-lato font-semibold text-sm sm:text-base text-slate-900 line-clamp-2">
                            {item.title}
                          </h2>
                          <p className="text-lg sm:text-xl font-bold text-red-500 font-lato mt-1">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* Quantity + Delete */}
                      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 w-full sm:w-auto">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => decreaseQty(item.id, item.qty)}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold w-8 h-8 sm:w-10 sm:h-10 rounded-lg transition-colors duration-200 flex items-center justify-center"
                          >
                            -
                          </button>

                          <input
                            type="text"
                            name="qty"
                            value={item.qty}
                            onChange={(e) => handleQtyChange(item.id, e.target.value)}
                            className="w-12 font-lato sm:w-14 text-center py-2 px-2 rounded-lg focus:outline-none text-slate-800 font-semibold"
                            inputMode="numeric"
                            pattern="[0-9]*"
                          />

                          <button
                            onClick={() => increaseQty(item.id, item.qty)}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold w-8 h-8 sm:w-10 sm:h-10 rounded-lg transition-colors duration-200 flex items-center justify-center"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all duration-200"
                        >
                          <Trash2 className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Delivery Info + Bill */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Delivery Info */}
              <div className="bg-gray-100 p-6 sm:p-8 rounded-xl shadow-md">
                <h2 className="text-xl font-lato sm:text-2xl font-bold text-slate-900 mb-6">
                  Delivery Info
                </h2>
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <label className="font-semibold font-lato text-slate-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-semibold font-lato text-slate-700 mb-2">Address</label>
                    <input
                      type="text"
                      name="county"
                      placeholder="Address"
                      value={formData.county}
                      onChange={handleChange}
                      className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="font-semibold font-lato text-slate-700 mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="State"
                        className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="font-semibold font-lato text-slate-700 mb-2">Post Code</label>
                      <input
                        type="text"
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleChange}
                        placeholder="Zip Code"
                        className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-semibold font-lato text-slate-700 mb-2">Country</label>
                    <input
                      type="text"
                      name="country"
                      placeholder="Country"
                      value={formData.country}
                      onChange={handleChange}
                      className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-semibold font-lato text-slate-700 mb-2">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="p-2 font-lato border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <button
                    onClick={getLocation}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
                  >
                    Detect Location
                  </button>
                </div>
              </div>

              {/* Bill Details */}
              <div className="bg-gray-100 p-6 sm:p-8 rounded-xl shadow-md">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Bill Details</h2>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold font-lato text-slate-700">Subtotal</p>
                    <p className="font-semibold font-lato text-slate-900">${subtotal.toFixed(2)}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="font-semibold font-lato text-slate-700">Delivery charge</p>
                    <p className="font-semibold font-lato">
                      <span className="text-slate-400 line-through mr-2">$25</span>
                      <span className="text-green-600">Free</span>
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="font-semibold font-lato text-slate-700">Handling charge</p>
                    <p className="font-semibold font-lato text-red-600">$5.00</p>
                  </div>

                  <div className="flex justify-between items-center border-t border-slate-300 pt-4">
                    <p className="font-bold font-lato text-slate-900 text-lg">Grand Total</p>
                    <p className="font-bold text-2xl text-slate-900 font-lato">${total.toFixed(2)}</p>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className={`w-full bg-red-700 font-lato text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105 mt-4 ${
                      loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg hover:shadow-purple-500/50"
                    }`}
                  >
                    {loading ? "Processing..." : "Proceed to Checkout"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
