import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";

const Root = () => {
    return (
        <div className="px-[135px]">
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;