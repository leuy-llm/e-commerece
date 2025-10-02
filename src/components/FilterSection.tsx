import React, { useState } from "react";
import { getData } from "../context/DataContext";
import { FaFilter } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

interface FilterSectionProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  category: string[];
  setCategory: React.Dispatch<React.SetStateAction<string[]>>;
  priceRange?: number[];
  setPriceRange?: React.Dispatch<React.SetStateAction<number[]>>;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  search,
  setSearch,
  category,
  setCategory,
  priceRange,
  setPriceRange,
}) => {
  const { categoryOnlyData } = getData();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Toggle category
  function handleCategoryChange(cat: string) {
    if (cat === "All") {
      setCategory(["All"]);
    } else {
      const newCategories = category.includes(cat)
        ? category.filter((c) => c !== cat)
        : [...category.filter((c) => c !== "All"), cat];
      setCategory(newCategories.length ? newCategories : ["All"]);
    }
  }

  const clearFilters = () => {
    setCategory(["All"]);
    setSearch("");
    if(setPriceRange){
      setPriceRange([0, 5000]);
    }
  };

  return (
    <>
      {/* Desktop Filter Sidebar */}
      <div className="hidden lg:block w-64 bg-gray-100 rounded-md shadow-md p-6 h-max sticky top-4">
        <h2 className="text-xl font-bold font-epunda text-gray-800 mb-6">
          Filters
        </h2>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search.."
          className="w-full bg-white border border-gray-300 p-2.5 font-lato focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-md mb-6"
        />

        {/* Categories */}
        <div className="mb-6">
          <h3 className="text-lg font-epunda font-semibold text-gray-700 mb-3">
            Category
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {[...categoryOnlyData].map((cat, i) => (
              <label key={i} className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  name="category"
                  value={cat}
                  checked={category.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500 cursor-pointer rounded"
                />
                <span className="ml-3 cursor-pointer uppercase text-sm text-gray-700 group-hover:text-red-600 transition-colors">
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        { priceRange && setPriceRange && (
        <div className="mb-6">
          <h3 className="text-lg font-epunda font-semibold text-gray-700 mb-3">
            Price Range
          </h3>
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], Number(e.target.value)])
              }
              className="w-full h-2 bg-gray-200 rounded-lg focus:outline-none appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-base font-medium text-gray-600">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>
        )}
        {/* Clear Filters */}
        <button
          onClick={clearFilters}
          className="w-full bg-blue-600 cursor-pointer focus:outline-none hover:bg-blue-700 text-white py-2.5 px-4 rounded-sm font-medium transition-colors duration-200"
        >
          <span className="font-epunda">Clear Filters</span>
        </button>
      </div>

      {/* Mobile Dropdown Filter */}
      <div className="lg:hidden w-full mb-6">
        {/* Filter Header - Collapsible */}
        <button
    onClick={() => setIsFilterOpen(!isFilterOpen)}
    className="w-full px-4 py-2 flex items-center justify-between shadow-sm rounded-sm hover:shadow-md transition-shadow"
  >
    <span className="font-bold text-lg font-epunda text-gray-800">
      Filters
    </span>
    <motion.div
      animate={{ rotate: isFilterOpen ? 180 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <FaFilter className="text-gray-600" />
    </motion.div>
  </button>

        {/* Collapsible Filter Content */}
        <AnimatePresence>
    {isFilterOpen && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="rounded-sm p-4 shadow-md overflow-hidden"
      >
        {/* Inner content - fade & slide */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {/* Search */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search.."
            className="w-full bg-gray-50 border border-gray-300 p-2.5 font-lato focus:outline-none focus:ring-1 focus:ring-red-500 rounded-md mb-4"
          />

          {/* Categories */}
          <div className="mb-4">
            <h3 className="text-base font-bold font-epunda text-gray-800 mb-3">
              Category
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {[...categoryOnlyData].map((cat, i) => (
                <label
                  key={i}
                  className="flex items-center cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    name="category"
                    value={cat}
                    checked={category.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                    className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500 cursor-pointer rounded"
                  />
                  <span className="ml-3 cursor-pointer uppercase text-sm text-gray-700 group-hover:text-red-600 transition-colors">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          {priceRange && setPriceRange && (
          <div className="mb-4">
            <h3 className="text-base font-bold font-epunda text-gray-800 mb-3">
              Price Range
            </h3>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="5000"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], Number(e.target.value)])
                }
                className="w-full h-2 bg-gray-200 rounded-lg focus:outline-none appearance-none cursor-pointer accent-red-600"
              />
              <div className="flex justify-between text-sm font-medium text-gray-600">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>
          )}
          {/* Clear Filters */}
          <button
            onClick={() => {
              clearFilters();
              setIsFilterOpen(false);
            }}
            className="w-full bg-blue-600 cursor-pointer focus:outline-none hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors duration-200"
          >
            <span className="font-epunda">Clear Filters</span>
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>

      </div>
    </>
  );
};

export default FilterSection;