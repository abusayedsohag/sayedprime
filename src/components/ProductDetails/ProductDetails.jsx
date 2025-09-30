import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import shopping from '/shopping.svg'

const API = 'https://sheetdb.io/api/v1/b0vzc3ibiilju'
// const API = 'https://api.sheetbest.com/sheets/4334fdfa-ad39-4362-8e0b-da5986a3c849'


const ProductDetails = () => {

    const { productasin } = useParams();

    const [product, setProduct] = useState(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((json) => {
                setData(json);
            });
    }, []);

    useEffect(() => {
        const findProduct = data.find(productfind => productfind.asin === productasin);
        setProduct(findProduct)
    }, [data]);

    if (!product) {
        return <div className="text-center"><span className="loading loading-bars loading-lg"></span></div>
    };

    const { product_title, product_image, description, product_link, feature1, feature2, feature3, feature4, feature5, wfeature1, wfeature2, wfeature3, wfeature4, wfeature5, last_des, short_des, how_to_use, keyword } = product;



    return (
        <div className=" bg-[linear-gradient(to_bottom,#7e22ce_50%,#f6f6f6_50%)] pb-20">
            <div className="text-white text-center pt-10">
                <h1 className="font-bold text-4xl">Product Details</h1> <br />
                <p className="opacity-60 max-w-3xl mx-auto">Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!</p> <br />
            </div>

            {/* Details Section */}
            <div className="p-4 border-2 rounded-2xl md:w-10/12 mx-auto bg-white">

                <p className="text-center font-bold">As an Amazon Associate I earn from qualifying purchases.</p>

                <hr />

                <div className="grid md:grid-cols-5 gap-8 p-4">
                    <div className="md:col-span-2 md:items-start rounded-2xl flex items-center justify-center">
                        <img src={product_image} alt={keyword} fetchpriority="high" />
                    </div>
                    <div className="space-y-4 md:col-span-3">
                        <h1 className="font-semibold text-3xl">{product_title}</h1>
                        <h2>{description}</h2>


                        <div className="flex gap-4 items-center md:hidden">
                            <button className="btn bg-purple-600 text-white rounded-full">
                                <a className="flex justify-center items-center gap-2" href={product_link}><img src={shopping} className="filter invert" alt="Shopping logo" fetchpriority="high" />Buy Now</a>
                            </button>
                        </div>

                        <div className="md:flex gap-4 items-center hidden">
                            <button className="btn bg-purple-600 text-white rounded-full">
                                <a className="flex justify-center items-center gap-2" href={product_link}>Buy Now<img src={shopping} className="filter invert" fetchpriority="high" alt="Shopping Now" /></a>
                            </button>
                        </div>

                        <div className="pt-10 text-sm">
                            <h1 className="text-2xl">Main Features</h1>

                            <ul className="list-disc pl-3 pt-4">
                                <li className={`${!feature1 && "hidden"}`}>{feature1}</li>
                                <li className={`${!feature2 && "hidden"}`}>{feature2}</li>
                                <li className={`${!feature3 && "hidden"}`}>{feature3}</li>
                                <li className={`${!feature4 && "hidden"}`}>{feature4}</li>
                                <li className={`${!feature5 && "hidden"}`}>{feature5}</li>
                            </ul>
                        </div>

                        <div className="pt-10 text-sm">
                            <h1 className="text-2xl">Why Choose or not {short_des} ?</h1>

                            <ul className="list-disc pl-3 pt-4">
                                <li className={`${!wfeature1 && "hidden"}`}>{wfeature1}</li>
                                <li className={`${!wfeature2 && "hidden"}`}>{wfeature2}</li>
                                <li className={`${!wfeature3 && "hidden"}`}>{wfeature3}</li>
                                <li className={`${!wfeature4 && "hidden"}`}>{wfeature4}</li>
                                <li className={`${!wfeature5 && "hidden"}`}>{wfeature5}</li>
                            </ul>
                        </div>

                        <div className="pt-10 text-sm">
                            <h1 className="text-2xl">How to use {short_des} ?</h1>

                            <p className="pt-4">
                                {how_to_use}
                            </p>

                            <p className="pt-10">{last_des}</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetails; 