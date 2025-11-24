import React, { useState } from "react";
import "./App.css";
import { Toaster } from 'react-hot-toast'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/home/Navbar";

import { Provider } from "./context";

import { BrowserRouter as Router, } from "react-router-dom"
//home
import About from "./components/home/About";
import Services from "./components/home/Services";
import Contact from "./components/home/Contact";
import MainHome from "./components/home/MainHome";
import LoginChoice from "./components/home/LoginChoice";


//student component
import Department from "./components/student/Department"
import StudentIndex from "./components/student";
import Class from "./components/student/Class"
import StudentHome from "./components/student/StudentHome"
import Exam from "./components/student/Exam"

import StudentSignup from "./components/student/StudentSignup"
import StudentNavbar from "./components/student/StudentNavbar"
import CourseMaterial from "./components/student/CourseMaterial"
import StudentLogin from "./components/student/StudentLogin"
import StudentCourselistit from "./components/student/It/StudentCourselistit"

//admin
import AdminLogin from "./components/registrar/AdminLogin";
import StudentsList from "./components/registrar/StudentsList";
import Admin from "./components/registrar/AdminNavbar"
import TeachersList from "./components/registrar/TeachersList";

import Headlist from "./components/registrar/Headlist";
//head
import HeadLogin from "./components/depthead/HeadLogin";
import AddCourse from "./components/depthead/AddCourse";
import DeptHome from "./components/depthead/DeptHome"
import HeadSignup from "./components/depthead/HeadSignup";
import Newh from "./components/depthead/News";
import Newslisth from "./components/depthead/Newst";

//teacher component
import TeacherSignup from "./components/teacher/TeacherSignup";

import Text from "./components/teacher/Text";

import TeachersHome from "./components/teacher/TeachersHome";
import TeachersLogin from "./components/teacher/TeachersLogin";
import AdminSignup from "./components/registrar/AdminSignup";
import TClass from "./components/teacher/TClass";
import LiveChat from "./components/teacher/LiveChat";
import StudentLiveChat from "./components/student/StudentLiveChat";
import Addnewstudent from "./components/registrar/Addnewstudent";
import Addnewhead from "./components/registrar/Addnewhead";
import Addnewteacher from "./components/registrar/Addnewteacher";
import Addnewadmin from "./components/registrar/Addnewadmin";
import Adminlist from "./components/registrar/Adminlist";
import LoggedinNavbar from "./components/student/LoggedinNavbar";
import HomeL from "./components/student/logedinstudent/HomeL";
import Courselist from "./components/depthead/Courselist";
import CourselistStudent from "./components/student/CourselistStudent";
import Itfile from "./components/teacher/Itfile";
import Cmaterialit from "./components/student/Cmaterialit";

import Teacherhomeit from "./components/teacher/it/Teacherhomeit";
import THome from "./components/teacher/THome";
import TDepartment from "./components/teacher/TDepartment";
import HDepartment from "./components/depthead/HDepartment";
import HeadHOMECS from "./components/depthead/HeadHOMECS";
import Depthomeit from "./components/depthead/it/Dpthomeit";
import AddCourseit from "./components/depthead/it/AddCourseit";
import CourselistIT from "./components/depthead/it/CourselistIT";
import Studentcourselistit from "./components/student/StudentcourselistIT";
import CSmaterialforteacher from "./components/teacher/CSmaterialforteacher";

import AssignmentIt from "./components/teacher/it/AssignmentIt";
import AssignmentCs from "./components/teacher/AssignmentCs";
import ITassStud from "./components/student/It/ITassStud";
import CSassStud from "./components/student/CSassStud";
import LiveChatIT from "./components/teacher/it/LiveChatIT";
import StudentLiveChatIT from "./components/student/It/StudentLiveChatIT";
import CSmaterialforteacherIT from "./components/teacher/it/CSmaterialforteacherIT";
import SubmitAss from "./components/student/SubmitAss";
import SubmitAssIT from "./components/student/It/SubmitAssIT";

import ClassIt from "./components/student/It/ClassIt";
import TClassIt from "./components/teacher/it/TClassIt";

import NewsPageTCS from "./components/teacher/Newst";
import AddNewsTCS from "./components/teacher/News";
import NewsPageTIT from "./components/teacher/it/Newst";
import AddNewsADMIN from "./components/registrar/News";
import NewsPageADMIN from "./components/registrar/Newst"
import NewsPageSIT from "./components/student/It/Newst";
import NewsPageSCS from "./components/student/Newst";
import AddNewsTI from "./components/teacher/it/News";

import LiveChatA from "./components/registrar/LiveChat";
import LiveChatdpit from "./components/depthead/it/LiveChat";
import LiveChathdcs from "./components/depthead/LiveChat";
import AdminHome from "./components/registrar/AdminHome";
// import ITstudentHome from "./components/student/It/ITstudentHome";
import UploadassResult from "./components/teacher/UploadassResult";
import AssResult from "./components/student/AssResult";
import UploadassResultIT from "./components/teacher/it/UploadassResultIT";
import AssResultIT from "./components/student/It/AssResultIT";
import Addinf from "./components/depthead/it/News";
import Addinfo from "./components/depthead/it/thenew"
import Homei from "./components/student/It/Homei"


function App() {

  return (
    <Provider>

      <Toaster position="top-center" reverseOrder={false} />
      <ToastContainer position="top-center" />

      <Routes>

        {/*        
       
        <Route path="/loginchoice" element={<LoginChoice />} />
        <Route path="/student" element={<StudentIndex />} />
         */}
        {/* student */}

        <Route path="/" element={<Navbar />}>

          <Route index element={<MainHome />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="/studentsignup" element={<StudentSignup />} />
        <Route path="/studentlogin" element={<StudentLogin />} />
        <Route path="/student/cs/coursematerial" element={<CourseMaterial />} />
        <Route path="/student" element={<StudentHome />} />
        <Route path="/student/cs" element={<HomeL />} />
        <Route path="/student/cs/class" element={<Class />} />
        <Route path="/student/it/class" element={<ClassIt />} />
        {/* <Route path="/exam" element={<Exam />} /> */}
        <Route path="/student/cs/submitassignment" element={<SubmitAss />} />
        <Route path="/student/it/submitassignment" element={<SubmitAssIT />} />

        <Route path="/student/department" element={<Department />} />
        <Route path="/student/cs/chat" element={<StudentLiveChat />} />
        <Route path="/student/course" element={<CourselistStudent />} />


        <Route path="/student/it/assignment" element={<ITassStud />} />
        <Route path="/student/cs/assignment" element={<CSassStud />} />
        <Route path="/student/it/chat" element={<StudentLiveChatIT />} />
        <Route path="/student/it" element={<Homei />} />
        <Route path="/student/it/coursematerial" element={<Cmaterialit />} />
        <Route path="/student/it/mycourse" element={<Studentcourselistit />} />
        {/* admin */}
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/adminsignup" element={<AdminSignup />} />
        <Route path="/admin/studentslist" element={<StudentsList />} />
        <Route path="/admin/teacherslist" element={<TeachersList />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/addnews" element={<AddNewsADMIN />} />
        <Route path="/admin/news" element={<NewsPageADMIN />} />

        <Route path="/admin/studentslist/addnewstudent" element={<Addnewstudent />} />
        <Route path="/admin/headlist" element={<Headlist />} />
        <Route path="/admin/headlist/addnewhead" element={<Addnewhead />} />
        <Route path="/admin/teacherslist/addnewteacher" element={<Addnewteacher />} />
        <Route path="/admin/adminlist" element={<Adminlist />} />
        <Route path="/admin/adminlist/addnewadmin" element={<Addnewadmin />} />
        <Route path="/admin/livechat/" element={<LiveChatA />} />


        {/* head */}
        <Route path="/headlogin" element={<HeadLogin />} />
        <Route path="/head/cs/addcourse" element={<AddCourse />} />
        <Route path="/head" element={<DeptHome />} />
        <Route path="/head/cs/courses" element={<Courselist />} />
        <Route path="/head/it/courses" element={<CourselistIT />} />
        <Route path="/head/department" element={<HDepartment />} />
        <Route path="/head/cs" element={<HeadHOMECS />} />
        <Route path="/head/it" element={<Depthomeit />} />
        <Route path="/head/it/addcourse" element={<AddCourseit />} />
        <Route path="/head/cs/news" element={<Newslisth />} />
        <Route path="/head/cs/addnews" element={<Newh />} />

        <Route path="/head/it/chat" element={<LiveChatdpit />} />
        <Route path="/head/cs/chat" element={<LiveChathdcs />} />

        <Route path="/headsignup" element={<HeadSignup />} />
        {/* //teacher */}
        <Route path="/teacherssignup" element={<TeacherSignup />} />

        <Route path="/teacher/cs/addcoursematerial" element={<Text />} />

        <Route path="/teacher/cs" element={<TeachersHome />} />
        <Route path="/teacher/it/addcoursematerial" element={<Itfile />} />
        <Route path="/teacher/it/" element={<Teacherhomeit />} />
        <Route path="/teacher/" element={<THome />} />
        <Route path="/teacher/department" element={<TDepartment />} />
        <Route path="/teacher/cs/materials" element={<CSmaterialforteacher />} />
        <Route path="/teacher/it/assignment" element={<AssignmentIt />} />
        <Route path="/teacher/cs/assignment" element={<AssignmentCs />} />
        <Route path="/teacher/it/chat" element={<LiveChatIT />} />
        <Route path="/teacher/it/materials" element={<CSmaterialforteacherIT />} />


        <Route path="/teacherslogin" element={<TeachersLogin />} />
        <Route path="/teacher/cs/class" element={<TClass />} />
        <Route path="/teacher/it/class" element={<TClassIt />} />
        <Route path="/teacher/cs/chat" element={<LiveChat />} />
        <Route path="/teacher/it/news" element={<NewsPageTIT />} />
        <Route path="/teacher/cs/addnews" element={<AddNewsTCS />} />
        <Route path="/teacher/cs/news" element={<NewsPageTCS />} />

        <Route path="/student/it/news" element={<NewsPageSIT />} />
        <Route path="/student/cs/news" element={<NewsPageSCS />} />
        <Route path="/head/it/addnews" element={<Addinfo />} />
        <Route path="/head/it/news" element={<Addinf />} />
        <Route path="/teacher/it/addnews" element={<AddNewsTI />} />

        {/* <Route path="/admin/news" element={<NewsPageADMIN />} /> */}

        <Route path="/teacher/cs/uploadassignmentresult" element={<UploadassResult />} />
        <Route path="/teacher/it/uploadassignmentresult" element={<UploadassResultIT />} />
        <Route path="/student/cs/assignmentresult" element={<AssResult />} />
        <Route path="/student/it/assignmentresult" element={<AssResultIT />} />



      </Routes>


    </Provider>
  );
}
export default App