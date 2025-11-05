import { configureStore } from "@reduxjs/toolkit";
import Dashboard from "../../components/dashboard/dashboard";
import { dashboardSlice } from "../dsahboarSlice";
import { hotelViewSlice } from "../hotelview";

export const store = configureStore ({
    reducer:{
        dashboard:dashboardSlice.reducer,
        hotel: hotelViewSlice.reducer,
    }
})