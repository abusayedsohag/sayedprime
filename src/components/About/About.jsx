import { useEffect } from 'react';

const About = () => {


    useEffect(() => {
        document.title = "Sayed Prime || About";
    }, []);


    return (
        <div>
            <div className="bg-purple-600 py-8 flex justify-center flex-col items-center gap-4">
                <h1 className="font-bold text-4xl text-white">About Us !</h1>
                <p className="text-white w-1/2 text-center">Last updated February 25, 2025</p>
            </div>

            <div className="md:w-4/5 mx-auto p-5 text-sm md:p-10 bg-white shadow-lg rounded-lg my-12">
                <h2 className="text-xl md:text-2xl font-bold text-center">Welcome To <span>Sayed Prime</span></h2>
                <p className="mt-4">
                    At Sayed Prime, we are passionate about helping you make smart purchasing decisions by providing honest and detailed reviews, insightful buying guides, and the latest deals on a wide variety of products. As an Amazon affiliate blog, our goal is to connect you with quality products available on Amazon while offering valuable information to make your shopping experience easier and more enjoyable.
                </p>
                <p className="mt-4">
                    We carefully research and select the best products in different categories to ensure that you get trustworthy recommendations. When you shop through the links on our site, we may earn a small commission at no extra cost to you — this helps us keep Sayed Prime running and continue to bring you quality content.
                </p>
                <p className="font-bold text-center mt-6">
                    Thank you For Visiting Our Site
                </p>
                <p className="text-blue-600 text-lg font-bold text-center">Have a great day!</p>
            </div>
        </div>


    );
};

export default About;