import {sideBarType} from "../types/types";
import {faGrip,faShoppingCart} from "@fortawesome/free-solid-svg-icons"

    export const sideBarNavItems: sideBarType[]= [
    {
      path: "/dashboard",
      access: ["HOTEL_MANAGEMENT", "CUSTOMER"],
      title: "Dashboard",
      icon: faGrip,
    },
    {
      path: "/cart",
      access: ["CUSTOMER"],
      title: "Cart",
      icon: faShoppingCart,
    },
    {
      path: "/create-order",
      title: "Create Order",
      access: ["HOTEL_MANAGEMENT"],
      icon: faGrip,
    },
    {
      path: "/total-order",
      title: "Total Order",
      access: ["HOTEL_MANAGEMENT"],
      icon: faGrip,
    },
  ];

  export const users = [
    {
        name:"Hotel Manager",
        role:"HOTEL_MANAGEMENT",
        email:"hotel@gmail.com",
        pass:123,
        mob:"8796576548",
    },

    {
        name:"customer-1",
        role:"CUSTOMER",
        email:"cus1@gmail.com",
        pass:321,
        mob:"8796579839",
    },

    {
        name:"customer-2",
        role:"CUSTOMER",
        email:"cus2@gmail.com",
        pass:312,
        mob:"8796579839",
    },

    {
        name:"customer-3",
        role:"CUSTOMER",
        email:"cus3@gmail.com",
        pass:213,
        mob:"8796579839",
    },
  
  ] 

    export const hotelList=[
      {
        id:1,
        name:"STAR BRIYANI",
        des:"",
        memuItem:[],
      },

      {
        id:2,
        name:"SS HYD-BRIYANI",
        des:"",
        memuItem:[],
      },

      {
        id:3,
        name:"GEETHAM VEG",
        des:"",
        memuItem:[],
      },

      {
        id:4,
        name:"ZAITOON",
        des:"",
        memuItem:[],
      },

      {
        id:5,
        name:"BRIYANI PRADISE",
        des:"",
        memuItem:[],
      },

      {
        id:6,
        name:"ELITE BRIYANI",
        des:"",
        memuItem:[],
      },

    ]