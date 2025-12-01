import express from "express";
import {
  userRegistration,
  userLogin,
  userProfile,
  userPasswordReset,
} from "../controllers/user.controllers.js";
import {
  userRegisterValidator,
  userLoginValidator,
  passwordChangeValidator,
} from "../middlewares/validator.middleware.js";
import { authMiddleWare } from "../middlewares/auth.middleware.js";

const userRoutes = express.Router();

userRoutes.get("/user", (req, res) => {
  res.send("user route welcomes you");
});

userRoutes.post("/register", userRegisterValidator, userRegistration);
userRoutes.post("/login", userLoginValidator, userLogin);
userRoutes.get("/profile", authMiddleWare, userProfile);
userRoutes.put("/profile/password", passwordChangeValidator, userPasswordReset);

export default userRoutes;
