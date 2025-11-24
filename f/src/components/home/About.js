import React from "react";
import Footer from "./Footer";
import woldia from "../../asset/woldia.png"
import { Link } from "react-router-dom";
import Contact from "./Contact";

const About = () => {
  return (
    <div className="mt--3">
      <div className="container mx-auto py-3 h-screen">
        <div className="flex flex-col md:flex-row items-center md:space-x-10">
          <div className="w-full md:w-1/3">
            <img
              src={woldia}
              alt="University logo"
            />
          </div>
          <div className="w-full md:w-2/3 flex flex-col space-y-10">
            <p className="text-3xl font-bold">Woldiya University</p>
            <p className="text-gray-500">
              Woldia university was established through the council of ministers Regulation
              No223/2011 issued on May 26, 2011G.C. Woldia university has three campuses,
              namely, the main campus in Woldia town, Mersa campus of Agriculture 30 km far
              from main campus and Lalibela campus of Horticulture and Tourism 169 km far from
              main campus.
            </p>
            <p className="text-gray-500">
              Currently the university has: Faculty of Natural and Computational
              Science, Faculty of Educational and Behavioral Science, College of Health Science,
              College of Agriculture, Faculty of Social Science and Humanities, School of Land
              Administration, Faculty of Business and Economics.
            </p>
            <div className="flex flex-wrap items-center space-x-5 mb-2">
              <button className="px-4 py-2 font-semibold rounded-md text-white bg-blue-500 hover:bg-blue-600">
                <Link to="/services">Services</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Contact />
      <Footer />
    </div>
  );
}

export default About;