import express from "express";
import {
  adminMiddleWare,
  authMiddleWare,
} from "../middlewares/auth.middleware.js";
import {
  candidateList,
  candidateRegistration,
  candidateRemove,
  candidateUpdate,
} from "../controllers/candidate.controllers.js";
import { candidateRegisterValidator } from "../middlewares/validator.middleware.js";

const candidateRoute = express.Router();

candidateRoute.get("/candidate", candidateList);

candidateRoute.post(
  "/candidate",
  authMiddleWare,
  adminMiddleWare,
  candidateRegisterValidator,
  candidateRegistration
);

candidateRoute.put(
  "/candidate/:id",
  authMiddleWare,
  adminMiddleWare,
  candidateUpdate
);

candidateRoute.delete(
  "/candidate/:id",
  authMiddleWare,
  adminMiddleWare,
  candidateRemove
);

export default candidateRoute;
