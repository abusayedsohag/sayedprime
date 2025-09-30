import { Link } from "react-router-dom";


const Product = ({ product }) => {

    const { product_image, product_title, asin ,keyword, short_des } = product;

    return (
        <div className="card bg-base-100 shadow-xl border-blue-600 border rounded-md md:rounded-2xl">
            <figure className="w-11/12 h-36 md:w-64 md:h-64 my-5 rounded-xl mx-auto">
                <img
                    src={product_image}
                    alt={keyword}
                    fetchpriority="high"
                    className="rounded-xl w-full h-full object-contain" />
            </figure>
            <div className="card-body px-2 py-1 md:p-5 items-center md:items-start">
                <h2 className="card-title md:text-2xl text-sm font-semibold">{product_title}</h2>
                <h3 className="text-start text-xs md:text-sm">{short_des}</h3>
                <div className="card-actions">
                    <Link to={`/productDetails/${asin}`}>
                        <button className="border border-blue-600 px-3 py-1 md:btn md:btn-primary md:btn-outline rounded-full text-xs">View Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Product;