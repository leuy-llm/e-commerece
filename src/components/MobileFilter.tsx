import { FaFilter } from "react-icons/fa";

const MobileFilter = ({openFilter, setOpenFilter, search, setSearch}: any) => {
    return (
        <>
        <div className="bg-gray-100 flex justify-between items-center md:hidden px-4 mt-5">
            <h2 className="text-xl font-bold font-epunda text-gray-800">Filters</h2>
                <FaFilter onClick={() => setOpenFilter(true)} className="text-gray-800" />
        </div>
        {
            openFilter ? (
                <div className="bg-gray-100 md:hidden">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search"
                        className="w-full bg-white border border-gray-300 p-2 font-lato focus:outline-none rounded-md mb-6"
                    />
                </div>
            ) : null
        }
        </>
    )
}

export default MobileFilter