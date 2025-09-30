import logo from '/final.png'
import { Link, useLocation } from 'react-router-dom';
const NavBar = () => {

    const location = useLocation();
    const homePage = location.pathname === "/";

    return (
        <div className={`navbar rounded-t-md md:rounded-t-2xl w-[98%] md:px-16 mx-auto ${homePage ? "bg-purple-600 text-white mt-1 md:mt-4" : ""} `}>
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow text-black">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/dashboard">Best Products</Link></li>
                        <li><Link to="/about">About</Link></li>
                    </ul>
                </div>
                <img className='w-20' src={logo} fetchpriority="high" alt="Logo SayedPrime" />
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/dashboard">Best Products</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
            </div>
            <div className="navbar-end gap-2">
                <input type="text"  placeholder="Search" className="input input-bordered w-full md:w-auto text-black font-semibold" />
            </div>
        </div>
    );
};

export default NavBar;