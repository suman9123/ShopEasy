
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";

function Home() {
    const product = useContext(ProductContext);

    return (
        <>
            <div>
                <Hero />

                {/* Product Section */}
                <div className="max-w-7xl mx-auto px-6 py-10">

                    <h2 className="text-3xl font-bold mb-8">
                        Our Products
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {product?.map((item) => (
                            <ProductCard
                                key={item.id}
                                item={item}
                            />
                        ))}

                    </div>
                </div>

            </div>
        </>
    );
}

export default Home;
