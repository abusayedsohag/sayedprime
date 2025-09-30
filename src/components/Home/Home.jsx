import { useEffect } from "react";
import Banner from "../Banner/Banner";
import { Outlet } from "react-router-dom";

const Home = () => {

    useEffect(() => {
        document.title = "Sayed Prime";
    }, []);

    return (
        <>
            <Banner></Banner>
            <div className="text-center md:mt-24 mt-10">
                <h1 className="md:text-4xl text-lg font-semibold">Explore Gadgets</h1>
                <div className="w-11/12 mx-auto mb-24 mt-12 grid grid-cols-5 gap-6">
                    <div className="col-span-5">
                        <Outlet></Outlet>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;