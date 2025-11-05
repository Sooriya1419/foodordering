import React,{ useEffect, useState } from "react";
import { useParams } from "react-router";
import { hotelList } from "../../config/config";
import Card from 'react-bootstrap/Card';
import CardImgage from "../../assets/images/food.jpg";
import { Button } from "react-bootstrap";
import "./hotelview.css";
import { useSelector } from "react-redux";

function Hotelview () {
  const params =useParams();
  const [hotel,setHotel]= useState<any>({});
  const[hotelMenuItem,setHotelMenuItem] = useState([]);
  const store = useSelector((state) => state );

    console.log("store", store);

useEffect(() => {
  if (hotelList) {
    const filter = hotelList.find((item: any) => item.id == params.id);
    setHotel(filter);
    getItemForHotel();
  }
},[]);


const getItemForHotel= () => {
  let menuItems:any = localStorage.getItem('menuItem');
  if (menuItems){ let setItem = JSON.parse(menuItems).filter((item:any) => item.hotelId === params.id);
  setHotelMenuItem(setItem);}
}
const AddToCart = (menuItem: any) => {
let prev = localStorage.getItem("cartItem");

    if (prev) {
      localStorage.setItem(
        "cartItem",
        JSON.stringify([...JSON.parse(prev),menuItem])
      );
    } else {
      localStorage.setItem("cartItem",JSON.stringify([menuItem]));
     
    }
    }

  return (
    <div> 
      {hotel.id &&  <div>
        <p className='hotel-view-title'>{hotel.name}</p>
        <p>Menu Items</p>
        <div className='hotel-view'>
          {hotelMenuItem.length && hotelMenuItem.map((item:any) => {
          return(
            <Card style={{ width:'18rem' }}>
          <Card.Img variant="top" src={CardImgage}/>
      <Card.Body>
        <Card.Title>{item.item}</Card.Title>
        <Card.Text>
          {item.des}
        </Card.Text>
        <Button  className="add-cart" variant="primary" onClick={()=>{ 
          AddToCart(item);
        }}>Add To Cart</Button>
      </Card.Body>
    </Card>
    )
        })}
        </div>
        
        </div>
      }
    </div>
  );
}
export default Hotelview;