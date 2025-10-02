import { createContext, useContext, useState, type ReactNode } from "react";
import axios from "axios";


export const DataContext = createContext<any>(null);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<any>(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products?limit=150");
    //   console.log(res.data, "Products")
      setData(res.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const getUniqueCategory = (data: any, key: string) => {
    let newVal = data?.map((i: any) => {
        return i[key]
    })
    newVal = ["All", ...new Set(newVal)]
    return newVal
}
const categoryOnlyData = getUniqueCategory(data, 'category')
const brandOnlyData = getUniqueCategory(data?.brand, 'brand')
  return (
    <DataContext.Provider value={{ data, setData, fetchProducts, categoryOnlyData, brandOnlyData }}>
      {children}
    </DataContext.Provider>
  );
};



export const getData = () => useContext(DataContext);