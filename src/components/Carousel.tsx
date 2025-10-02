import { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { useSwipeable } from "react-swipeable";
import { useNavigate } from "react-router-dom";
import Loading from "../assets/Loading4.webm";

const Carousel = () => {
  const navigate = useNavigate()
  const { data, fetchProducts } = getData();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const displayedData = data?.slice(0, 7) || [];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % displayedData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + displayedData.length) % displayedData.length);
  };

  // Auto-play
  useEffect(() => {
    if (isPaused || displayedData.length === 0) return;

    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [displayedData.length, isPaused, currentSlide]);

  // Swipe handlers
  const handlers = useSwipeable({
    onSwipedLeft: () => nextSlide(),
    onSwipedRight: () => prevSlide(),
    trackMouse: true, // optional: allows drag with mouse too
  });

  if (!data || data.length === 0) {
    return (
      <div className="h-[400px] sm:h-[500px] md:h-screen flex-col bg-gradient-to-r from-slate-900 to-slate-700 flex items-center justify-center">
         <video muted autoPlay loop className="w-24 h-24 sm:w-32 sm:h-32 mb-4">
              <source src={Loading} type="video/webm" />
            </video>
        <div className="text-white font-lato text-base sm:text-lg lg:text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Carousel container */}
      <div
        {...handlers} // <-- attach swipe handlers here
        className=" relative h-[400px] sm:h-[500px] md:h-screen overflow-hidden group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides */}
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {displayedData.map((item: any, index: any) => (
            <div
              key={index}
              className="min-w-full h-full bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 relative"
            >
              {/* Slide content remains the same */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-0"></div>
              <div className="relative z-10 h-full flex items-center justify-center py-4 sm:py-6 lg:py-8">
                <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-12 items-center justify-between px-4 sm:px-6 lg:px-12">
                  <div className="flex-1 space-y-2 sm:space-y-3 lg:space-y-5 text-center lg:text-left max-w-xl order-2 lg:order-1">
                    <h1 className="text-lg font-lato sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold uppercase text-white leading-tight line-clamp-2">
                      {item.title}
                    </h1>
                    <p className="text-gray-300 text-xs font-lato sm:text-sm md:text-base leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {item.description}
                    </p>
                    {item.price && (
                      <div className="flex  items-center justify-center lg:justify-start gap-2 pt-2">
                        <span className="text-xl font-lato sm:text-2xl md:text-3xl lg:text-4xl font-bold text-green-400">
                          ${item.price}
                        </span>
                        {item.originalPrice && (
                          <span className="text-sm font-lato sm:text-base lg:text-lg text-gray-400 line-through">
                            ${item.originalPrice}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="flex  flex-col sm:flex-row gap-2 sm:gap-3 items-center justify-center lg:justify-start pt-2">
                      <button onClick={() => navigate('/products')} className="w-full sm:w-auto bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 text-sm font-lato sm:text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                        <ShoppingCart size={18} /> Shop Now
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center items-center w-full max-w-[200px] sm:max-w-xs lg:max-w-md xl:max-w-lg order-1 lg:order-2 h-full">
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Background glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-red-400/20 to-pink-400/20 rounded-full blur-2xl lg:blur-3xl"></div>
                    
                    {/* Product image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="
                        relative z-10
                        w-auto h-40 sm:h-56 md:h-72 lg:h-80 xl:h-[32rem]
                        max-w-full
                        object-contain
                        hover:scale-110
                        transition-transform duration-700
                        drop-shadow-2xl
                        mx-auto
                      "
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://via.placeholder.com/400x300/6366f1/ffffff?text=Product+Image";
                      }}
                    />
                  </div>
                </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation arrows remain the same */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 lg:p-3 rounded-full z-20 transition-all duration-200 hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} className="lg:w-6 lg:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 lg:p-3 rounded-full z-20 transition-all duration-200 hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight size={20} className="lg:w-6 lg:h-6" />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
