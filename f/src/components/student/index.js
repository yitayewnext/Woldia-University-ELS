 import { useEffect, useState, useContext } from "react";
 import { Context } from "../../context";
 import axios from "axios";

 const StudentIndex = () => {
   // state
   const [hidden, setHidden] = useState(true);

   const {
     state: { student },
   } = useContext(Context);

   useEffect(() => {
     fetchStudent();
   }, []);

  const fetchStudent = async () => {
    try {
      const { data } = await axios.get(`http://localhost:8000/api/student`);
      console.log(data);
      setHidden(false); 
    } catch (err) {
      console.log(err);
      setHidden(true);
    }
  };

  return (
    <>
      {!hidden && (
        <h1 className="jumbotron text-center square">
          <pre>{JSON.stringify(student, null, 4)}</pre>
        </h1>
      )}
    </>
  );
 };
 export default StudentIndex;
