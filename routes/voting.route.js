import express from "express";
import { authMiddleWare } from "../middlewares/auth.middleware.js";
import {
  voteOfCandidate,
  voteCount,
} from "../controllers/voting.controllers.js";

const votingRoute = express.Router();

votingRoute.get("/voting", (req, res) => {
  res.send("voting route welcomes you");
});

votingRoute.post("/voting/:id", authMiddleWare, voteOfCandidate);
votingRoute.get("/voting/result", authMiddleWare, voteCount);

export default votingRoute;
