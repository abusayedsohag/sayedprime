import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = 'https://sheetdb.io/api/v1/b0vzc3ibiilju'
// const API = 'https://api.sheetbest.com/sheets/4334fdfa-ad39-4362-8e0b-da5986a3c849'


const Compares = () => {

    const { mcategory } = useParams();

    const [product, setProduct] = useState([]);
    const [data, setData] = useState([]);

    // console.log(product)

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((json) => {
                setData(json);
            });
    }, []);

    useEffect(() => {
        const findProduct = data.filter(productfind => productfind.category === mcategory);
        setProduct(findProduct)
    }, [data]);

    if (!product) {
        return <div className="text-center"><span className="loading loading-bars loading-lg"></span></div>
    };

    return (
        <>
            <div className="w-full">

                {
                    product.map((com, index) =>
                        <div key={index} className="md:flex m-3 rounded-md">
                            {index % 2 === 0 ? (
                                <>
                                    <div className="md:h-64 md:w-11/12 h-64">
                                        <img
                                            className="border border-blue-500 object-contain bg-white w-full h-full"
                                            src={com.product_image}
                                            alt={com.keyword}
                                            fetchpriority="high"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-between border bg-white p-4 md:ml-3">
                                        <h1 className="text-xl font-semibold pb-2">{com.product_title}</h1>
                                        <h1 className="text-xs md:text-sm">{com.description}</h1>
                                        <p className="font-semibold text-red-500">As an Amazon Associate I earn from qualifying purchases.</p>
                                        <a href={com.product_link} className="border p-2 flex justify-center bg-blue-500 text-white rounded-md">Buy At Amazon</a>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="border bg-white p-4 text-right flex flex-col justify-between">
                                        <h1 className="text-xl font-semibold pb-2">{com.product_title}</h1>
                                        <h1 className="text-xs md:text-sm">{com.description}</h1>
                                        <p className="font-semibold text-red-500">As an Amazon Associate I earn from qualifying purchases.</p>
                                        <a href={com.product_link} className="border p-2 flex justify-center bg-yellow-500 text-white rounded-md">Buy At Amazon</a>
                                    </div>
                                    <div className="md:h-64 md:w-11/12 h-64 md:ml-3 ">
                                        <img
                                            className="border border-blue-500 object-contain bg-white w-full h-full"
                                            src={com.product_image}
                                            alt={com.keyword}
                                            fetchpriority="high"
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    )
                }

            </div>
        </>
    );
};

export default Compares;