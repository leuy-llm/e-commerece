import { motion } from "framer-motion";
import { CheckCircle, Package, MapPin, Clock } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Order data from state or localStorage
  const orderData =
    location.state?.orderData ||
    JSON.parse(localStorage.getItem("lastOrder") || "{}");

  const confettiVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: [0, 1, 0],
      y: [0, 100],
      x: [0, Math.random() * 100 - 50],
      transition: {
        delay: i * 0.1,
        duration: 2,
        repeat: Infinity,
        repeatDelay: 1,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Confetti */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={confettiVariants}
          initial="hidden"
          animate="visible"
          className="absolute top-0 w-2 h-2 rounded-full"
          style={{
            left: `${(i * 5) % 100}%`,
            backgroundColor: ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b"][i % 4],
          }}
        />
      ))}

      {/* Main Content */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative z-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
          className="mb-6 inline-block"
        >
          <CheckCircle className="w-24 h-24 text-green-500 drop-shadow-lg" />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-4xl md:text-5xl font-epunda font-bold text-gray-800 mb-3"
      >
        Order Confirmed!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-gray-600 text-lg font-lato mb-8"
      >
        Thank you,{" "}
        <span className="font-semibold text-center font-lato text-gray-800">
          {orderData.delivery?.name || "Customer"}
        </span>
        ! 🎉
      </motion.p>

      {/* Order Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full"
      >
        {/* Status Steps */}
        <div className="flex items-center justify-between mb-8">
          {[
            { icon: CheckCircle, label: "Confirmed", active: true },
            { icon: Package, label: "Preparing", active: false },
            { icon: MapPin, label: "On the way", active: false },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  step.active
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                <step.icon className="w-6 h-6" />
              </div>
              <span className="text-xs mt-2 text-gray-600">{step.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Order Items */}
        <div className="border-t border-b border-gray-200 py-6 mb-6">
          <h3 className="font-semibold text-gray-800 font-epunda mb-4 flex items-center">
            <Package className="w-5 h-5 mr-2 text-gray-600" />
            Order Summary
          </h3>
          <div className="space-y-3">
            {orderData.items?.map((item: any, index: number) => (
              <motion.div
                key={item.id || index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 font-lato bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {item.qty}×
                  </div>
                  <span className="text-gray-700 font-lato">{item.title}</span>
                </div>
                <span className="font-semibold text-gray-800 font-lato">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Total */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center justify-between bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-xl"
        >
          <span className="text-lg font-semibold font-lato">Total Amount</span>
          <span className="text-2xl font-bold font-lato">
            ${orderData.total?.toFixed(2) || "0.00"}
          </span>
        </motion.div>

        {/* Estimated Time */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 flex items-center justify-center gap-2 text-gray-600"
        >
          <Clock className="w-5 h-5" />
          <span className="font-lato">
            Estimated delivery: 25-35 minutes
          </span>
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="mt-8 flex gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/track-order")}
          className="px-6 py-3 font-lato bg-white text-gray-700 rounded-lg shadow-lg font-semibold hover:shadow-xl transition-shadow"
        >
          Track Order
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg cursor-pointer shadow-lg font-semibold hover:shadow-xl transition-shadow"
        >
          Back to Home
        </motion.button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
