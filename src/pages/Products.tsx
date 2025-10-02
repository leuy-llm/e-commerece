import { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductCard from "../components/ProductCard";
import Loading from "../assets/Loading4.webm";
import notFound from "../assets/image.png";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Products = () => {
  const { data, fetchProducts } = getData();

  // Filter states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string[]>(["All"]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 5000]); // ✅
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, priceRange]);

  // Filtering logic
  const filteredData =
    data?.filter((product: any) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        category.includes("All") || category.includes(product.category);
      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    }) || [];

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goToPage = (pageNumber: number) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = () => {
    const maxVisible = window.innerWidth < 640 ? 3 : 7;
    const pages: (number | string)[] = [];

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (end < totalPages - 1) pages.push("...");
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {data?.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Filter Section */}
            <FilterSection
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />

            {/* Product Grid */}
            <div className="flex-1 w-full">
              {/* Results count */}
              <div className="mb-4 text-sm text-gray-600 font-lato">
                Showing {startIndex + 1}-
                {Math.min(startIndex + itemsPerPage, filteredData.length)} of{" "}
                {filteredData.length} products
              </div>

              {paginatedData.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage}
                      variants={containerVariants}
                      initial="hidden"
                      animate="show"
                      exit="hidden"
                      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
                    >
                      {paginatedData.map((product: any, index: number) => (
                        <motion.div
                          key={product.id || index}
                          variants={itemVariants}
                          layout
                        >
                          <ProductCard product={product} />
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pagination */}
                  {/* Pagination */}
<div className="flex items-center justify-center mt-8 w-full">
  {/* Previous */}
  <button
    onClick={() => goToPage(currentPage - 1)}
    disabled={currentPage === 1}
    className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-lato font-medium"
  >
    <ChevronLeft size={16} />
    <span className="hidden sm:inline">Prev</span>
  </button>

  {/* Page Numbers */}
  <div className="flex gap-1 overflow-x-auto max-w-[60%] sm:max-w-none px-2 scrollbar-hide justify-center">
    {getPageNumbers().map((page, i) =>
      page === "..." ? (
        <span
          key={`ellipsis-${i}`}
          className="px-2 py-1 text-gray-500 flex-shrink-0 text-sm"
        >
          ...
        </span>
      ) : (
        <button
          key={page}
          onClick={() => goToPage(page as number)}
          className={`min-w-[32px] px-2.5 py-1.5 rounded-md text-sm font-medium flex-shrink-0 transition-all ${
            currentPage === page
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
          }`}
        >
          {page}
        </button>
      )
    )}
  </div>

  {/* Next */}
  <button
    onClick={() => goToPage(currentPage + 1)}
    disabled={currentPage === totalPages}
    className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-lato font-medium"
  >
    <span className="hidden sm:inline">Next</span>
    <ChevronRight size={16} />
  </button>
</div>


                </>
              ) : (
                <div className="flex flex-col font-lato font-semibold items-center justify-center h-[400px] text-gray-600 text-base sm:text-lg px-4">
                  <img
                    src={notFound}
                    className="w-40 h-40 sm:w-56 sm:h-56 object-cover aspect-square mb-4 rounded-2xl"
                    alt="No products match your filters."
                  />
                  <p className="text-center">No products match your filters.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[400px]">
            <video muted autoPlay loop className="w-24 h-24 sm:w-32 sm:h-32 mb-4">
              <source src={Loading} type="video/webm" />
            </video>
            <p className="text-gray-600 font-lato font-semibold text-base sm:text-lg">
              Loading products...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;