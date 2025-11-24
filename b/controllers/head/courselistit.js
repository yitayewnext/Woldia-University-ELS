import Itcourse from "../../models/itcourse";

export const courselistit = async (req, res) => {
    try {
      const courses = await Itcourse.find({}) ;
     res.send({ status: "ok",data: courses});
    } catch (error) {
      console.log(error);
   }};