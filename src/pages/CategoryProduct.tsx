import { useEffect, useState } from "react";
import { ChevronLeft, LayoutGrid, List } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axiosApiV1 from "../axios/index";
import Loading from "../assets/Loading4.webm";
import ProductView from "../components/ProductView";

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

const CategoryProduct = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchData, setSearchData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const param = useParams();
  const category = param.category;
  const navigate = useNavigate();

  // Detect initial view mode based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setViewMode("grid"); // Force grid on mobile for better UX
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getFilterData = async () => {
    try {
      setLoading(true);
      const res = await axiosApiV1.get(`/products/category/${category}`);
      setSearchData(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFilterData();
  }, [category]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-12">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="bg-gradient-to-r from-gray-800 font-lato to-gray-900 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg flex gap-1 sm:gap-2 items-center font-semibold text-sm sm:text-base shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          <ChevronLeft size={18} className="sm:w-5 sm:h-5" /> 
          <span>Back</span>
        </button>

        {/* Loading state */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[400px]">
            <video muted autoPlay loop className="w-24 h-24 sm:w-32 sm:h-32 mb-4">
              <source src={Loading} type="video/webm" />
            </video>
            <p className="text-gray-600 font-lato font-semibold text-base sm:text-lg">
              Loading products...
            </p>
          </div>
        ) : (
          <>
            {/* Header + view toggle */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mt-6 sm:mt-8 mb-4 sm:mb-6">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-lato font-bold capitalize bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {category}
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1 font-lato font-medium">
                  {searchData?.length} product{searchData?.length !== 1 ? 's' : ''} found
                </p>
              </div>
              
              {/* View toggle - hidden on small mobile, shown on tablet+ */}
              <div className="hidden sm:flex gap-2 bg-white rounded-lg p-1 shadow-sm">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "grid"
                      ? "bg-gray-800 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === "list"
                      ? "bg-gray-800 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  aria-label="List view"
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Product display */}
            {searchData.length > 0 ? (
              <>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                    {searchData.map((item) => (
                      <ProductView key={item.id} product={item} viewMode="grid" />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {searchData.map((item) => (
                      <ProductView key={item.id} product={item} viewMode="list" />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-[300px] sm:h-[400px] text-gray-600">
                <p className="text-base sm:text-lg font-lato font-semibold">
                  No products found in this category.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryProduct;