import "./sidebar.css";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router";
import { getUserRole } from "../../utils/utils";
import {FaGripLines} from "@react-icons/all-files/fa/FaGripLines";
import { sideBarNavItems } from "../../config/config";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Sidebar({ ref }: any) {
  const userInfo = getUserRole();
    
 

  return (
    <div ref={ref} className="sidebar-container">
      <Nav className="flex-column">
        <ul className="sidear-nav- list">
        {sideBarNavItems.map((item: any) => {
          if (item.access.includes(userInfo.role)) {
            return (
              
              <Nav.Link as={Link} to={item.path}>
              <FontAwesomeIcon icon={item.icon} /> {item.title}
              </Nav.Link>
              
            );
          }
        })}
        </ul>
      </Nav>
    </div>
  );
}

export default Sidebar;
