import { createSlice } from "@reduxjs/toolkit";

export const dashboardSlice = createSlice({
    name:"dashboard",
    initialState:{
    isDashboard:false,
  },
    reducers:{
        updateDashboardState :(state) =>{
            state.isDashboard = !state.isDashboard
        }
    }
})