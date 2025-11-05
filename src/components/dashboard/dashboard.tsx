import { hotelList } from "../../config/config";
import { getUserRole } from "../../utils/utils";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import CardImgage from "../../assets/images/food.jpg"
import "./dashboard.css";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { dashboardSlice } from "../../redux/dsahboarSlice";

function Dashboard () {
    const dispatch = useDispatch();
    const userInformation = getUserRole();
    const navigate = useNavigate();
    const store = useSelector((state) =>state );

    console.log("store",store);

    useEffect(() => {
       console.log("Hook Called !")
       dispatch(dashboardSlice.actions.updateDashboardState());
    },[])

    const navigateToHotel =(hotelId: any) => {
    navigate(`/hotel-view/${hotelId}`);
  }

     if(userInformation.role === "CUSTOMER") {
        return(
            <section className="dashboard-cus-hotel-list">
              {hotelList.map((item) => {
                return (
                    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={CardImgage}/>
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>
          {item.des}
        </Card.Text>
        <Button variant="primary" onClick={()=>{
         navigateToHotel(item.id);
        }}
        >View</Button>
      </Card.Body>
    </Card>
                )
            })}
            </section>
        )
     }

     return(
     <div>
        Dashboard
        </div>
     );

}
export default Dashboard;