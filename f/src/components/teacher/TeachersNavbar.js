import React ,{useContext,useState} from "react";
//import "./Navbar.css";
import { Menu } from "antd";
import { Context } from "../../context";
import { useNavigate, Link } from "react-router-dom";
import { TbSquareRoundedLetterW } from "react-icons/tb";
import { FaBars } from 'react-icons/fa'
import axios from "axios";
import { toast } from "react-toastify";
import { ImCross } from 'react-icons/im' 
import { CgProfile } from "react-icons/cg"
const Navbar = () => {
  const [Mobile ,setMobile] = useState(false)
  const { Item, SubMenu, ItemGroup } = Menu;

  const { state, dispatch } = useContext(Context);
  const { teacher } = state;
  const navigate = useNavigate();

  const teacherslogout = async () => {
    dispatch({ type: "LOGOUT_TEACHER" });
    window.localStorage.removeItem("teacher");
    const { data } = await axios.get(`http://localhost:8000/api/teacherslogout`);
    toast(data.message);
    navigate("/teacherslogin");
  };
  return (
    <Menu>
    <nav className='navbar'>
      <div className='container'>
      <TbSquareRoundedLetterW className="logo-icon"  size={55}/>        
      <h3 className='logo'>
          WDUELS</h3>
        <ul className= {Mobile? "nav-links-mobile" : 'nav-links'} onClick={() =>setMobile(false)}>
          <Link to='/teacher/cs'><li>HOME</li></Link>
          <Link to='/teacher/cs/addcoursematerial'><li>ADD MATERIALS</li></Link>
          {/* <Link to='/coursematerial'><li>COURSE MARERIAL</li></Link> */}
          <Link to='/teacher/cs/class'><li>CLASS</li></Link>
          
          <Link to='/teacher/cs/materials'><li> MATERIALS</li></Link>
          <Link to='/teacher/cs/assignment'><li> ASSIGNMENT</li></Link>
          <Link to='/teacher/cs/chat'><li>CHAT</li></Link>
          <Link to='/teacher/cs/addnews'><li>ADD NEWS</li></Link>
          <Link to='/teacher/cs/news'><li>NEWS</li></Link>
        
        </ul>
        {teacher !== null && (
              <SubMenu
                icon={<CgProfile />}
                title={teacher && teacher.fname}
                className="float-right bg-gray-500 text-lg"
              >
                <ItemGroup>
                 
                  <Item onClick={teacherslogout} className="float-right">
                    Logout
                  </Item>
                </ItemGroup>
              </SubMenu>
            )}
        <button className='mobile-menu-icon' onClick={() => setMobile(!Mobile)} >
          {Mobile? <ImCross/> : <FaBars />}
         

        </button>
      </div> 
    </nav>
    </Menu>
  )
}

export default Navbar;
