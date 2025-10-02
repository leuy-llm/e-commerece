const MidBanner = () => {
    return (
      <div className="bg-gray-100 md:py-24">
        <div
          className="relative md:rounded-2xl bg-cover bg-center h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] max-w-7xl mx-auto"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1170&q=80')",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: window.innerWidth >= 768 ? "fixed" : "scroll", // fixed only on desktop
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 md:rounded-2xl flex items-center justify-center px-4">
            <div className="text-center text-white max-w-3xl">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                Next-Gen Electronics at Your Fingertips
              </h1>
              <p className="text-sm sm:text-base md:text-xl mb-6">
                Discover the latest in innovation with unbeatable prices and free shipping on all orders
              </p>
              <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-medium transition-all duration-300">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default MidBanner;
  