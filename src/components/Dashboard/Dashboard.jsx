import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';


const Dashboard = () => {


    useEffect(() => {
        document.title = "Sayed Prime || Best Products";
    }, []);

    return (
        <div>
            {/* Banner */}
            <div className="bg-purple-600 py-8 flex justify-center flex-col items-center gap-4">
                <h1 className="font-bold text-4xl text-white">Best Products</h1>
                <p className="text-white w-11/12 text-xs md:text-sm md:w-3/4 text-center">Discover the best products handpicked just for you! From top-rated gadgets to home essentials, we review and recommend only what’s worth your money. Compare features, read honest reviews, and shop smarter with our expert-backed selections. Your one-stop destination for the best Amazon deals and finds!</p>
            </div>

            <div className='w-11/12 mx-auto py-8'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Dashboard;