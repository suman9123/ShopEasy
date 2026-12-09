import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();


export const ProductContextProvider = ({ children }) => {

    const [product, setProduct] = useState(() => {
        const savedProducts = localStorage.getItem("products");
        return savedProducts ? JSON.parse(savedProducts) : [];
    });


    useEffect(() => {
        async function sumanApi() {
            try {
                // check if product is allready exist
                const savedProducts = localStorage.getItem("products");
                
                if (savedProducts) {
                    return;
                }

                // fetch api if local storage is empty
                const res = await fetch("https://dummyjson.com/products");

                const data = await res.json();

                //update the contextAPI
                setProduct(data.products);

                localStorage.setItem (
                    "products",
                    JSON.stringify(data.products)
                );

            } catch (error) {
                console.log(error);
            }
        }

        sumanApi();
    }, [])


    return <ProductContext.Provider value={product}>
        {children}
    </ProductContext.Provider>
}