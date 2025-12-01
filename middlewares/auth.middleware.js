import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const authMiddleWare = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "No token, access denied",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decode.id).select("-password");
    if (!user) {
      // ADDED: User not found check
      return res.status(401).json({
        status: "error",
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Token Error:", error);
    res.status(401).json({
      status: "error",
      message: "Invalid token",
    });
  }
};

const adminMiddleWare = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        status: "error",
        message: "Access denied. Please login first.",
      });
    }

    const { role } = req.user;
    if (role !== "admin") {
      return res.status(403).json({
        // 403 = Forbidden
        status: "error",
        message: "Admin access required.",
      });
    }

    console.log(role);
    // res.send("candidate");
    next();
  } catch (error) {
    console.error("Admin Middleware Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error in adminMiddleWare",
    });
  }
};

export { authMiddleWare, adminMiddleWare };
