import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";




function Product() {

    const product = useContext(ProductContext);

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 mb:grid-cols-3 lg:grid-cols-5 gap-2">

                {product?.map((item) => (
                    <ProductCard key={item.id} item={item} />
                ))}
            </div>
        </>
    )
}

export default Product;