import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { useEffect, useState } from 'react';

const API = 'https://sheetdb.io/api/v1/b0vzc3ibiilju'
// const API = 'https://api.sheetbest.com/sheets/4334fdfa-ad39-4362-8e0b-da5986a3c849'

const Banner2 = () => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((json) => {
                setData(json);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="text-center mt-10"><span className="loading loading-ring loading-xl"></span></div>;

    const images = data.map(product => product.product_image);
    const imagekeys = data.map(product => product.Keyword);
    const productlink = data.map(product => product.product_link);

    return (
        <div className="md:w-4/5 mx-auto border p-4 md:p-6 mt-2 md:mt-12 rounded-md md:rounded-2xl bg-transparent backdrop-blur-md">
            <div className='h-[100px] md:h-[250px] 2xl:h-[400px] xl:h-[300px] w-full'>
                <Swiper
                    spaceBetween={10}
                    modules={[Autoplay]}
                    className='h-[100px] md:h-[250px] 2xl:h-[400px] xl:h-[300px]'
                    loop={true}
                    autoplay={{
                        delay: 2000, // time between slides in ms
                        disableOnInteraction: false,
                    }}

                    breakpoints={{
                        0: {
                            slidesPerView: 2,
                        },
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                        1440: {
                            slidesPerView: 4,
                        },
                    }}
                >
                    {images.map((url, index) => (
                        <SwiperSlide key={index} className='bg-white'>
                            <a href={productlink[index]}>
                                <img
                                    className='flex w-full h-full object-contain'
                                    src={url}
                                    fetchpriority="high"
                                    alt={imagekeys[index]}
                                />
                            </a>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </div >
    );
};

export default Banner2;