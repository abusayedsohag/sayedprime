import { Link } from "react-router-dom";
import logo from '/footer.png'


const Footer = () => {
    return (
        <div className="pt-5 md:pt-20 bg-white">
            <footer className="footer grid-flow-col text-base-content md:p-10 p-5 justify-evenly text-xs md:text-base">
                <nav>
                    <img className="w-16 md:w-24" src={logo} alt="Main LOGO" fetchpriority="high" />
                    <p className="text-[8px] md:text-base">
                        <b>Sayed Prime</b>
                        <br />
                        Providing reliable tech since 2025
                    </p>
                </nav>
                <nav className="flex justify-center items-center flex-col gap-0 md:gap-1">
                    <h6 className="footer-title text-black opacity-100">Contact</h6>
                    <Link to="/about"><p className="link link-hover text-[8px] md:text-base">About us</p></Link>
                    <Link to="contact-us"><p className="link link-hover text-[8px] md:text-base">Contact</p></Link>
                    <p className="link link-hover text-[8px] md:text-base">Marketing</p>
                    <p className="link link-hover text-[8px] md:text-base">Email</p>
                </nav>
                <nav className="flex justify-center items-center flex-col gap-0 md:gap-1">
                    <h6 className="footer-title text-black opacity-100">Legal</h6>
                    <Link to="/terms-&-conditions"><p className="link link-hover text-[8px] md:text-base">Terms & Conditions</p></Link>
                    <Link to="privacy-policy"><p className="link link-hover text-[8px] md:text-base">Privacy Policy</p></Link>
                    <Link to="affiliate-disclosure"><p className="link link-hover text-[8px] md:text-base">Affiliate Disclosure</p></Link>
                    <Link to="contact-us"><p className="link link-hover text-[8px] md:text-base">Contact Us</p></Link>
                </nav>
            </footer>
            <p className="text-center pb-3 font-bold">As an Amazon Associate I earn from qualifying purchases.</p>
            <footer className="footer footer-center bg-base-300 text-[8px] md:text-base">
                <p className="flex">Copyright © 2025 - All right reserved by <b>Sayed Prime</b>
                    <img className="w-5 md:w-10" src={logo} alt="Footer Logo Sayedprime" fetchpriority="high" />
                </p>
            </footer>
        </div>
    );
};

export default Footer;