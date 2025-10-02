import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Products from "./pages/Products"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Cart from "./pages/Cart"
import Navbar from "./components/Navbar"
import { useEffect, useState } from "react"
import axiosApiV1 from "axios"
import Footer from "./components/Footer"
import SingleProduct from "./pages/SignleProduct"
import CategoryProduct from "./pages/CategoryProduct"
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute"
import OrderSuccess from "./pages/OrderSuccess"
import TrackOrder from "./pages/TrackOrder"

const App = () => {
    const [location, setLocation] = useState()
    const [openDropdown, setOpenDropdown] = useState(false);
    const getLocation = async () => {
        await navigator.geolocation.getCurrentPosition(async (position) => {
            const {latitude, longitude} = position.coords
            console.log(latitude, longitude)
            
            const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            try {
                const res = await axiosApiV1.get(url)
                const data = await res.data;
                
                const extractLocation = data.address;
                setLocation(extractLocation)
                setOpenDropdown(false)
            } catch (error) {
                console.log(error)
            }
        })
    }

    useEffect(() => {
        getLocation()
    }, [])
    return (
        <BrowserRouter>
            <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<SingleProduct />} />
                <Route path="/category/:category" element={<CategoryProduct  />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/cart" element={
                    <ProtectedRoute>
                        <Cart location={location} getLocation={getLocation} />
                    </ProtectedRoute>}  />
                <Route path="/order-success" element={<OrderSuccess />} />  
                <Route path="/track-order" element={<TrackOrder />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}

export default App
