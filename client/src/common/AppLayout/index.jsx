import { Outlet } from "react-router-dom";
import Navbar from "@common/Navbar";

const AppLayout = () => {
    return (
        <div className="w-screen h-screen bg-black">
            <Navbar />
            <Outlet />
        </div>
    )
}

export default AppLayout;
