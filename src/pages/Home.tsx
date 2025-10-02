import Carousel from "../components/Carousel"
import MidBanner from "../components/MidBanner"
import Features from "../components/Features"
import Category from "../components/Category"

const Home = () => {
    return (
        <>
            <Carousel />
            <Category />    
            <MidBanner />
            <Features />
        </>
    )
}

export default Home