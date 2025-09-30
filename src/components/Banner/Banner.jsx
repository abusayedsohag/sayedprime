import Banner2 from "./Banner2";


const Banner = () => {


    return (
        <div className="relative bg-bannerBg w-[98%] mx-auto rounded-b-2xl p-4 text-center">
            <h1 className="text-lg sm:text-3xl md:text-4xl font-bold text-white w-[90%] mx-auto">
                Upgrade Your Tech Accessories with <span className="text-black font-cooper">Sayed</span> <span className="text-[#00a8e1]">Prime</span>
            </h1>
            <p className="py-4 px-6 text-white w-[90%] mx-auto opacity-60 hidden md:flex">
                Explore the latest gadgets that will take your experience to the next level. From smart devices to the coolest accessories, we have it all!
            </p>
            <Banner2></Banner2>
        </div>
    );
};

export default Banner;