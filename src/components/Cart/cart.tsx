import React from 'react'
import { useEffect,useState} from "react";
import CardImgage from "../../assets/images/food.jpg";
import { Button, Card } from 'react-bootstrap';
import "./cart.css";


  function Cart (){
    const [cartItems,setCartItems] = useState([]);

    useEffect(() => {
      getCartItems();
    },[])
  
  const getCartItems= () => {
    let cartItem:any = localStorage.getItem('cartItem');
   if (cartItem) {
     setCartItems(JSON.parse(cartItem))
   }
  }

  const removeCartItems= (data:any) => {
   let cart:any =cartItems.filter((item:any) => item.id !== data.id);
   setCartItems(cart);
   localStorage.setItem('cartItem', JSON.stringify(cart));
   }

  return (
        <div className='cart-item-view'>
          {cartItems.length > 0 ? cartItems.map((item:any) => {
          return(
            <Card style={{ width:'18rem' }}>
          <Card.Img variant="top" src={CardImgage}/>
      <Card.Body>
        <Card.Title>{item.item}</Card.Title>
        <Card.Text>
          {item.des}
        </Card.Text>
        <Button className="re-move" variant="primary" onClick={()=>{ 
          removeCartItems(item);
        }}>Remove</Button>
      </Card.Body>
    </Card>
    )
        }):<div className='no-cart-items'> No Cart Items</div>}
    </div>
  )
}
export default Cart;