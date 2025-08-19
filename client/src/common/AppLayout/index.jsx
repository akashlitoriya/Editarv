import { Outlet } from "react-router-dom";
import Navbar from "@common/Navbar";
import ScrollToTop from "@common/ScrollToTop";

const AppLayout = () => {
    return (
        <div className="w-screen h-screen bg-black">
            <ScrollToTop />
            <Navbar />
            <Outlet />
        </div>
    )
}

export default AppLayout;
