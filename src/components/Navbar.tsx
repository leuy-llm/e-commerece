import { MapPin, ChevronDown, ShoppingCart, Menu, X } from "lucide-react"
import { useState } from "react";
import { Link, NavLink } from "react-router-dom"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react"
import { CgClose } from "react-icons/cg";
import { useCart } from "../context/CartContext";

interface NavbarProps {
    location: any;
    getLocation: () => void;
    openDropdown: boolean;
    setOpenDropdown: (value: boolean) => void;
}

const Navbar = ({location, getLocation, openDropdown, setOpenDropdown} : NavbarProps) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const {state} = useCart();

    const toggleDropdown = () => {
        setOpenDropdown(!openDropdown)
    }

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    }

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    }

    return (
        <div className="bg-white py-3 shadow-2xl sticky top-0 z-50">
            <div className="mx-auto max-w-7xl px-4 flex justify-between items-center">
               {/* Logo section */}
                <div className="flex items-center gap-3 md:gap-7">
                    <Link to={"/"}>
                        <h1 className="font-bold text-2xl md:text-3xl font-epunda">
                            <span className="text-red-500">E</span>commerce
                        </h1>
                    </Link>
                    
                    {/* Location - Hidden on mobile */}
                    <div className="hidden md:flex gap-1 cursor-pointer text-gray-700 items-center">
                        <MapPin className="w-5 text-red-500 h-5" />
                        <span className="font-semibold font-lato text-sm lg:text-base">
                            {location ? (
                                <div className="-space-y-2">
                                    <p>{location.country}</p>
                                    <p>{location.state}</p>
                                </div>
                            ) : "Add Address"}
                        </span>
                        <ChevronDown onClick={toggleDropdown} className="w-5 text-red-500 h-5" />
                    </div>

                    {/* Location Dropdown */}
                    {openDropdown && (
                        <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-4 md:left-60 border-2 p-5 border-gray-100 rounded-md">
                           <div className="flex justify-between mb-4 items-center">
                                <h1 className="font-semibold font-lato text-xl">Change Address</h1>
                                <span className="cursor-pointer"><CgClose onClick={toggleDropdown}/></span>
                           </div>
                           <div className="flex flex-col gap-2">
                                <button 
                                    onClick={getLocation} 
                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-400 transition-colors cursor-pointer font-lato"
                                >
                                    Detect my location
                                </button>
                           </div>
                        </div>
                    )}
               </div>

               {/* Desktop Navigation */}
               <div className="hidden lg:flex items-center gap-8">
                    <nav className="flex gap-7 items-center">
                        <ul className="flex gap-7 items-center text-base font-medium">
                            <NavLink 
                                to={"/"} 
                                className={({isActive}) => `${isActive ? "text-red-500 border-b-2 border-red-500" : "text-gray-700 hover:text-red-500"} 
                                    cursor-pointer font-lato font-semibold transition-all duration-200 pb-1`}
                            >
                                <li>Home</li>
                            </NavLink>
                            <NavLink 
                                to={"/products"} 
                                className={({isActive}) => `${isActive ? "text-red-500 font-lato border-b-2 border-red-500" : "text-gray-700 hover:text-red-500"} 
                                    cursor-pointer font-lato font-medium transition-all duration-200 pb-1`}
                            >
                                <li>Products</li>
                            </NavLink>
                            <NavLink 
                                to={"/about"} 
                                className={({isActive}) => `${isActive ? "text-red-500 font-lato  border-b-2 border-red-500" : "text-gray-700 hover:text-red-500"} 
                                    cursor-pointer font-lato font-medium transition-all duration-200 pb-1`}
                            >
                                <li>About</li>
                            </NavLink>
                            <NavLink 
                                to={"/contact"} 
                                className={({isActive}) => `${isActive ? "text-red-500 border-b-2 border-red-500" : "text-gray-700 hover:text-red-500"} 
                                    cursor-pointer font-lato font-medium transition-all duration-200 pb-1`}
                            >
                                <li>Contact</li>
                            </NavLink>
                        </ul>

                        <Link to={"/cart"} className="relative p-2 text-gray-700 hover:text-red-500 transition-colors">
                            <ShoppingCart className="w-6 h-6" />
                            {(state?.items?.length ?? 0) > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                    {state.items.length}
                                </span>
                                )}

                        </Link>

                        <div className="flex items-center gap-3">
                            <SignedOut>
                            <SignInButton mode="modal">
                                <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors cursor-pointer font-lato">
                                    Sign In
                                </button>
                                </SignInButton>
                                                            </SignedOut>
                            <SignedIn>
                                <UserButton/>
                            </SignedIn>
                        </div>
                    </nav>
                </div>

                {/* Mobile Right Side */}
                <div className="flex lg:hidden items-center gap-3">
                    <Link to={"/cart"} className="relative p-2 text-gray-700 hover:text-red-500 transition-colors">
                        <ShoppingCart className="w-6 h-6" />
                        {(state?.items?.length ?? 0) > 0 && (
  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
    {state.items.length}
  </span>
)}

                    </Link>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={toggleMobileMenu}
                        className="p-2 text-gray-700 hover:text-red-500 transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-[60px] bg-black/50 bg-opacity-50 backdrop-blur-md z-40" onClick={closeMobileMenu}>
                    <div 
                        className="bg-white w-[280px] h-full shadow-2xl p-6 animate-slide-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Mobile Location */}
                        <div className="flex gap-2 cursor-pointer text-gray-700 items-center mb-6 pb-4 border-b">
                            <MapPin className="w-5 text-red-500 h-5" />
                            <span className="font-semibold font-lato text-sm">
                                {location ? (
                                    <div className="-space-y-1">
                                        <p>{location.country}</p>
                                        <p className="text-xs text-gray-500">{location.state}</p>
                                    </div>
                                ) : "Add Address"}
                            </span>
                            <ChevronDown onClick={toggleDropdown} className="w-5 text-red-500 h-5 ml-auto" />
                        </div>

                        {/* Mobile Navigation Links */}
                        <nav className="flex flex-col gap-1 mb-6">
                            <NavLink 
                                to={"/"} 
                                onClick={closeMobileMenu}
                                className={({isActive}) => `${isActive ? "text-red-500 bg-red-50" : "text-gray-700 hover:bg-gray-50"} 
                                    px-4 py-3 rounded-md font-lato font-medium transition-all duration-200`}
                            >
                                Home
                            </NavLink>
                            <NavLink 
                                to={"/products"} 
                                onClick={closeMobileMenu}
                                className={({isActive}) => `${isActive ? "text-red-500 bg-red-50" : "text-gray-700 hover:bg-gray-50"} 
                                    px-4 py-3 rounded-md font-lato font-medium transition-all duration-200`}
                            >
                                Products
                            </NavLink>
                            <NavLink 
                                to={"/about"} 
                                onClick={closeMobileMenu}
                                className={({isActive}) => `${isActive ? "text-red-500 bg-red-50" : "text-gray-700 hover:bg-gray-50"} 
                                    px-4 py-3 rounded-md font-lato font-medium transition-all duration-200`}
                            >
                                About
                            </NavLink>
                            <NavLink 
                                to={"/contact"} 
                                onClick={closeMobileMenu}
                                className={({isActive}) => `${isActive ? "text-red-500 bg-red-50" : "text-gray-700 hover:bg-gray-50"} 
                                    px-4 py-3 rounded-md font-lato font-medium transition-all duration-200`}
                            >
                                Contact
                            </NavLink>
                        </nav>

                        {/* Mobile Profile Section */}
                        <div className="pt-4 border-t">
                            <SignedOut>
                            <SignInButton mode="modal">
                                <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors cursor-pointer font-lato">
                                    Sign In
                                </button>
                                </SignInButton>
                            </SignedOut>
                            <SignedIn>
                                <div className="flex items-center gap-3">
                                    <UserButton/>
                                    <span className="text-gray-700 font-lato font-medium">My Account</span>
                                </div>
                            </SignedIn>
                        </div>
                    </div>
                </div>
            )}

            {/* Add animation styles */}
            <style>{`
                @keyframes slide-in {
                    from {
                        transform: translateX(-100%);
                    }
                    to {
                        transform: translateX(0);
                    }
                }
                .animate-slide-in {
                    animation: slide-in 0.3s ease-out;
                }
            `}</style>
        </div>
    )
}

export default Navbar