import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
    Bell,
    UserCircle,
    LogOut,
    LayoutDashboard,
    Upload,
    FileText,
    ShieldCheck,
} from "lucide-react";

import { getCurrentUser } from "../../services/userService";

export default function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState(null);

    useEffect(() => {

        const token = localStorage.getItem("automalx_access_token");

        if (!token) return;

        getCurrentUser()
            .then(setUser)
            .catch(console.error);

    }, []);

    function logout() {

        localStorage.removeItem("automalx_access_token");
        localStorage.removeItem("automalx_refresh_token");

        navigate("/");

    }

    const menu = [

    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
    },

    {
        title: "Upload",
        icon: Upload,
        path: "/upload",
    },

    {
        title: "History",
        icon: FileText,
        path: "/history",
    },

];

    return (

        <header className="h-16 bg-slate-900 border-b border-slate-800 flex justify-between items-center px-8">

            <Link
                to="/dashboard"
                className="flex items-center gap-3"
            >

                <ShieldCheck className="text-cyan-400"/>

                <span className="text-white font-bold text-xl">
                    AutoMalX
                </span>

            </Link>

            <div className="flex items-center gap-5">

                {menu.map((item) => {

                    const Icon = item.icon;

                    return (

                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition

                            ${
                                location.pathname === item.path

                                ? "bg-cyan-500 text-black"

                                : "text-slate-300 hover:bg-slate-800"

                            }`}
                        >

                            <Icon size={18}/>

                            {item.title}

                        </Link>

                    );

                })}

            </div>

            <div className="flex items-center gap-5">

                <Bell
                    className="text-slate-400"
                    size={22}
                />

                <div className="flex items-center gap-3">

                    <UserCircle
                        size={34}
                        className="text-cyan-400"
                    />

                    <div>

                        <p className="text-white font-semibold">

                            {user?.full_name || "User"}

                        </p>

                        <p className="text-slate-400 text-sm">

                            {user?.role}

                        </p>

                    </div>

                </div>

                <button

                    onClick={logout}

                    className="bg-red-500 hover:bg-red-400 px-3 py-2 rounded-lg flex items-center gap-2"

                >

                    <LogOut size={18}/>

                    Logout

                </button>

            </div>

        </header>

    );

}