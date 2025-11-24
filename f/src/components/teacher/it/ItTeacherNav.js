import React ,{useContext} from "react";
//import "./Navbar.css";
import { Menu } from "antd";
import { useNavigate, Link } from "react-router-dom";
import { TbSquareRoundedLetterW } from "react-icons/tb";
import { FaBars } from 'react-icons/fa'
import { useState } from "react";
import { ImCross } from 'react-icons/im' 
import { CgProfile } from "react-icons/cg"
import { Context } from "../../../context";
import axios from "axios";
import { toast } from "react-toastify";
const ItTeacherNav = () => {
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
          <Link to='/teacher/it'><li>HOME</li></Link>
          <Link to='/teacher/it/addcoursematerial'><li>ADD MATERIALS</li></Link>
          {/* <Link to='/coursematerial'><li>COURSE MARERIAL</li></Link> */}
          <Link to='/teacher/it/class'><li>CLASS</li></Link>
          <Link to='/teacher/it/materials'><li>Materials</li></Link>
          <Link to='/teacher/it/assignment'><li>ASSIGNMENT</li></Link>
          <Link to='/teacher/it/news'><li>News</li></Link>
          <Link to='/teacher/it/chat'><li>CHAT</li></Link>
          <Link to='/teacher/it/addnews'><li>Add News</li></Link>
        </ul>
        {teacher !== null && (
              <SubMenu
                icon={<CgProfile />}
                title={teacher && teacher.fname}
                className="float-right bg-gray-500 text-lg"
              >
                <ItemGroup>
                  <Item onClick={"/updatestudent"}>
                
                  </Item>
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

export default ItTeacherNav;
