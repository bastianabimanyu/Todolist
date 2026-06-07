import { NavLink } from "react-router-dom";

export default function Navbar() {
    const active =
        "text-violet-600 border-b-2 border-violet-600";

    return (
        <nav className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
                <h1 className="font-bold text-xl">
                To Do List
                </h1>
                <div className="flex gap-8">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                    isActive ? active : ""
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/data"
                    className={({ isActive }) =>
                    isActive ? active : ""
                    }
                >
                    Data
                </NavLink>
                </div>
            </div>
        </nav>
    );
}