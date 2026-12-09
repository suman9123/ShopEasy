
import { NavLink } from "react-router-dom";

function Header() {
    return (
        <div className="w-full">

            <nav className="flex flex-col md:flex-row items-center justify-between bg-gray-900 px-6 py-3 text-white gap-4">

        
                <h1 className="text-xl font-bold tracking-wide">
                    Shop<span className="text-amber-500">Ease</span>
                </h1>

            
                <ul className="flex gap-6 uppercase items-center text-sm font-medium">

                    <NavLink to="/" className={({ isActive }) =>
                        isActive
                            ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                            : "text-gray-300 hover:text-amber-400 transition-colors duration-300"
                    }>
                        Home
                    </NavLink>

                    <NavLink to="/about" className={({ isActive }) =>
                        isActive
                            ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                            : "text-gray-300 hover:text-amber-400 transition-colors duration-300"
                    }>
                        About
                    </NavLink>

                    <NavLink to="/product" className={({ isActive }) =>
                        isActive
                            ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                            : "text-gray-300 hover:text-amber-400 transition-colors duration-300"
                    }>
                        Product
                    </NavLink>

                    <NavLink to="/contact" className={({ isActive }) =>
                        isActive
                            ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                            : "text-gray-300 hover:text-amber-400 transition-colors duration-300"
                    }>
                        Contact
                    </NavLink>

                </ul>


                <div className="flex gap-2">

                    <button className="border border-amber-500 text-amber-400 px-4 py-1.5 rounded-lg text-sm hover:bg-amber-500 hover:text-gray-900 transition">
                        Sign In
                    </button>

                    <button className="bg-amber-500 text-gray-900 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-amber-400 transition">
                        Log In
                    </button>

                </div>

            </nav>
        </div>
    );
}

export default Header;
