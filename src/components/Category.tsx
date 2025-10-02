// ========================================
// Category.tsx - Responsive Category Component
// ========================================
import { getData } from "../context/DataContext"
import { useNavigate } from "react-router-dom"
import { ChevronRight } from "lucide-react"

const Category = () => {
    const { categoryOnlyData } = getData()
    const navigate = useNavigate()

    return (
        <div className="bg-gradient-to-r from-[#101828] to-[#1e293b]">
            {/* Desktop & Tablet View */}
            <div className="hidden md:block">
                <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-12">
                    <h2 className="text-white font-lato text-xl lg:text-2xl font-bold mb-6 text-center">
                        Shop by Category
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4">
                        {categoryOnlyData.map((item: string, i: number) => (
                            <button 
                                onClick={() => navigate(`/category/${item}`)} 
                                key={i} 
                                className="text-white uppercase font-lato text-sm lg:text-base rounded-lg px-5 py-2.5 lg:px-6 lg:py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 hover:scale-105 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl">
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile View - Horizontal Scroll */}
            <div className="md:hidden py-6 px-4">
                <h2 className="text-white font-lato text-lg font-bold mb-4 text-center">
                    Shop by Category
                </h2>
                <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide snap-x snap-mandatory">
                    {categoryOnlyData.map((item: string, i: number) => (
                        <button 
                            onClick={() => navigate(`/category/${item}`)} 
                            key={i} 
                            className="text-white uppercase font-lato text-xs whitespace-nowrap rounded-lg px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 cursor-pointer shadow-lg flex-shrink-0 snap-center"
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <div className="flex items-center justify-center gap-2 mt-3 text-white/60 text-xs">
                    <span>Swipe to see more</span>
                    <ChevronRight size={14} />
                </div>
            </div>

            {/* Hide scrollbar */}
            <style>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    )
}

export default Category
