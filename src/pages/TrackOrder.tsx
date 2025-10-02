import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Package, MapPin, Clock } from "lucide-react";
import axios from "axios";
import VehicleMap from "../components/VehicleMap"; // <-- path to VehicleMap.tsx

const TRACKING_STATUSES = ["confirmed", "preparing", "on the way", "delivered"];

const TrackOrder = () => {
  // Get last order from localStorage
  const [orderData, _setOrderData] = useState<any>(() => {
    const stored = localStorage.getItem("lastOrder");
    return stored ? JSON.parse(stored) : null;
  });

  const [statusIndex, setStatusIndex] = useState(0);
  const [path, setPath] = useState<{ lat: number; lng: number }[]>([]);
  const [stops, setStops] = useState<{ lat: number; lng: number; id: string }[]>([]);

  // Fetch path & stops from mock API
  useEffect(() => {
    axios
      .get("https://61a4a0604c822c0017041d33.mockapi.io/shuttle/v1/path")
      .then((res) => {
        setPath(res.data);
        console.log('Fetched path:', res.data); // Debug: Check in console
      })
      .catch(console.error);

    axios
      .get("https://61a4a0604c822c0017041d33.mockapi.io/shuttle/v1/stops")
      .then((res) => {
        setStops(res.data.data); // Fix: Extract the 'data' array from the response object
        console.log('Fetched stops:', res.data.data); // Debug: Check in console
      })
      .catch(console.error);
  }, []);

  // Simulate live status updates every 5 seconds
  useEffect(() => {
    if (!orderData) return;

    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev < TRACKING_STATUSES.length - 1 ? prev + 1 : prev));
    }, 5000);

    return () => clearInterval(interval);
  }, [orderData]);

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-700 font-lato p-4 text-base sm:text-lg">
        No Order Found
      </div>
    );
  }

  // Debug: Log lengths to confirm condition
  console.log('Render check - Path length:', path.length, 'Stops length:', stops.length);

  return (
    <div className="min-h-screen py-4 px-3 sm:py-6 sm:px-4 lg:px-6 flex flex-col items-center mt-12 sm:mt-14 lg:mt-16">
      {/* Page Title - Mobile Friendly */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl mb-4 sm:mb-6"
      >
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 font-lato">
          Track Your Order
        </h1>
      </motion.div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 w-full max-w-6xl">
        
        {/* Delivery Info & Live Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-lg sm:shadow-xl rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 w-full min-h-[350px] sm:min-h-[400px]"
        >
          {/* Header */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 font-lato">
            Delivery Info & Live Updates
          </h2>
  
          {/* Order Details */}
          <div className="space-y-2 mb-4 sm:mb-6">
            <p className="font-lato text-gray-700 text-sm sm:text-base">
              <span className="font-semibold">Order ID:</span> {orderData.orderId}
            </p>
            <p className="font-lato text-gray-700 text-sm sm:text-base">
              <span className="font-semibold">Recipient:</span> {orderData.delivery?.name}
            </p>
            <p className="font-lato text-gray-700 text-sm sm:text-base">
              <span className="font-semibold">Total:</span> ${orderData.total?.toFixed(2)}
            </p>
          </div>
  
          {/* Live Status Steps - Responsive */}
          <div className="flex flex-wrap justify-between gap-2 sm:gap-3 mb-4">
            {TRACKING_STATUSES.map((status, i) => (
              <div key={i} className="flex flex-col items-center flex-1 min-w-[60px] sm:min-w-[70px]">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-1.5 sm:mb-2 transition-all duration-300 ${
                    i <= statusIndex ? "bg-green-500 text-white shadow-lg" : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {i === 0 && <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
                  {i === 1 && <Package className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
                  {i === 2 && <MapPin className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
                  {i === 3 && <Clock className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />}
                </div>
                <span className="text-[10px] sm:text-xs md:text-sm text-gray-600 capitalize text-center leading-tight font-lato">
                  {status}
                </span>
              </div>
            ))}
          </div>

          {/* Connecting Lines */}
          <div className="relative h-1 bg-gray-200 rounded-full mb-4 sm:mb-6 mx-8 sm:mx-12">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(statusIndex / (TRACKING_STATUSES.length - 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="absolute top-0 left-0 h-full bg-green-500 rounded-full"
            />
          </div>
  
          {/* Status Message */}
          <motion.p
            key={statusIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 sm:mt-4 text-center text-gray-700 font-lato text-sm sm:text-base md:text-lg font-semibold"
          >
            {statusIndex < TRACKING_STATUSES.length - 1
              ? "Your order is on the way..."
              : "🎉 Order Delivered!"}
          </motion.p>

          {/* Estimated Time - Mobile Friendly */}
          <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 rounded-lg">
            <p className="text-xs sm:text-sm text-gray-600 text-center font-lato">
              <span className="font-semibold">Estimated Delivery:</span> 25-30 minutes
            </p>
          </div>
        </motion.div>
  
        {/* Vehicle Tracking Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-lg sm:shadow-xl rounded-xl sm:rounded-2xl w-full h-[350px] sm:h-96 md:h-[450px] lg:h-[500px] overflow-hidden"
        >
          {path.length > 0 && stops.length > 0 ? (
            <VehicleMap
              paths={path}
              stops={stops}
              apiKey="AIzaSyAAbT0_GhyzrRqG7dMSatd-MTybx23gVuU"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-4">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-500 mb-3 sm:mb-4"></div>
              <p className="text-sm sm:text-base text-center font-lato">
                Loading map data...
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-2 text-center">
                (Path: {path.length}, Stops: {stops.length})
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Order Items Section - Mobile Friendly */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-6xl mt-4 sm:mt-6 bg-white shadow-lg sm:shadow-xl rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 font-lato">
          Order Items ({orderData.items?.length || 0})
        </h2>
        
        <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
          {orderData.items?.map((item: any, index: number) => (
            <div
              key={index}
              className="flex items-center gap-2.5 sm:gap-3 md:gap-4 p-2.5 sm:p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain bg-white rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-lato font-semibold text-xs sm:text-sm md:text-base text-gray-800 line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5 font-lato">
                  Qty: {item.qty}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm sm:text-base md:text-lg text-green-600 font-lato">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="mt-4 sm:mt-5 md:mt-6 pt-3 sm:pt-4 border-t border-gray-200 space-y-2">
          <div className="flex justify-between text-sm sm:text-base font-lato">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-semibold text-gray-800">${orderData.subtotal?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm sm:text-base font-lato">
            <span className="text-gray-600">Handling:</span>
            <span className="font-semibold text-gray-800">${orderData.handling?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base sm:text-lg md:text-xl font-lato pt-2 border-t border-gray-200">
            <span className="font-bold text-gray-800">Total:</span>
            <span className="font-bold text-green-600">${orderData.total?.toFixed(2)}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TrackOrder;