import express from "express";
const router = express.Router();

import { addcourseit } from "../controllers/head/itcourse";

router.post("/addcourseit", addcourseit);


module.exports = router;