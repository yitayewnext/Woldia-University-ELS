import express from "express";
const router = express.Router();

import { courselistit } from "../controllers/head/courselistit";

router.get("/courselistit", courselistit);


module.exports = router;