import { useEffect, useState } from "react";
import Product from "./Product";
import Compare from "../Compare/Compare";
const API = 'https://sheetdb.io/api/v1/b0vzc3ibiilju'
// const API = 'https://api.sheetbest.com/sheets/4334fdfa-ad39-4362-8e0b-da5986a3c849'


const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((json) => {
                setProducts(json);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-10"><span className="loading loading-ring loading-xl"></span></div>;

    const grouped = {};

    products.forEach(product => {
        if (!grouped[product.category]) {
            grouped[product.category] = [];
        }
        grouped[product.category].push(product);
    });


    return (
        <div>
            {
                products.length < 1 ? <h1 className='text-center text-6xl h-[320px] flex justify-center items-center'> Not  Product Found</h1> :

                    <div className="grid lg:grid-cols-3 2xl:grid-cols-4 grid-cols-2 md:gap-6  gap-3">
                        {
                            products.map(product => <Product key={product.asin} product={product}></Product>)
                        }
                    </div>
            }

            <div className="py-6">
                <h1 className="font-bold text-2xl py-4">Compare Products</h1>

                <div  className="grid lg:grid-cols-3 2xl:grid-cols-4 grid-cols-2 md:gap-6 gap-3" >
                    {Object.entries(grouped).map(([category, items]) => {
                        const firstProduct = items[0];
                        if (!firstProduct) return null; // skip if no product

                        return (
                            <div key={category}>
                                <Compare product={firstProduct}></Compare>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Products;