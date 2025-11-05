import { Route,Routes } from "react-router";
import Dashboard from "../components/dashboard/dashboard";
import Cart from "../components/Cart/cart";
import Createorder from "../components/createorder/createorder";
import Hotelview from "../components/hotelview/hotelview";
import Totalorder from "../components/totalorder/totalorder";
import Unauthorized from "../common/unauthorized/unauthorized";
import path from "path";
import { getUserRole } from "../utils/utils";

function Router() {
    const userInfo=getUserRole();
    const Routerlink = [
        {
            path:"/dashboard",
            Component:<Dashboard/>,
            access:["HOTEL_MANAGEMENT","CUSTOMER"],
        },

        {
            path:"/hotel-view/:id",
            Component:<Hotelview/>,
            access:["CUSTOMER"],
        },

        {
            path:"/cart",
            Component:<Cart/>,
            access:["CUSTOMER"],
        },
        
        {
            path:"/create-order",
            Component:<Createorder/>,
            access:["HOTEL_MANAGEMENT"],
        },

        {
            path:"/total-order",
            Component:<Totalorder/>,
            access:["HOTEL_MANAGEMENT"],
        },

        {
            path:"/*",
            Component:<Unauthorized></Unauthorized>,
            access:[],
        },
    ];
    

    return (
        <div>
            <Routes>
            {Routerlink.map((item) => {
                if (item.access.includes(userInfo.role)) {
                    return <Route path={item.path} element={item.Component}></Route>;
                } else {
                    return (
                         <Route path={item.path} element={<div>Unauthorized</div>}></Route>
                );
                }
                })}
            </Routes>  
    </div>
        
    );
}

export default Router;