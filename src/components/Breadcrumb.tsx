import { useNavigate } from "react-router-dom"

const Breadcrumb = ({title}: {title: string}) => {
    const navigate = useNavigate()
    return (
        <div className="max-w-7xl px-4 md:px-0 mx-auto my-10">
            <h1 className="text-xl font-lato font-semibold">
                <span className="cursor-pointer" onClick={() => navigate("/")}>Home </span> /
                <span className="cursor-pointer" onClick={() => navigate("/products")}> Products</span> /
                <span className="cursor-pointer">{title}</span>
            </h1> 
        </div>
    )
}

export default Breadcrumb