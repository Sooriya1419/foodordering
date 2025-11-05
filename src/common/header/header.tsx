import { Button } from "react-bootstrap";
import"./header.css"
import { getUserRole } from "../../utils/utils";

function Header(){

    const userInfo = getUserRole();   
    
    const signOut=()=>{
        sessionStorage.removeItem("userInfo");
        window.location.reload();
    };

    return (

    <section className="header-container">
        <div className="header-items">
            <div className="top">{userInfo.role == "CUSTOMER"?"Customer":"Hotel"}</div>
        
        <Button className="log-out" variant="info"
        onClick={()=>{
            signOut();
        }}
        >
            Logout
        </Button>
        </div>
         </section>
    );
}

export default Header;
