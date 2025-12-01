import { generateJWT } from "../middlewares/jwt.middleware.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userRegistration = async (req, res) => {
  console.log("REQ BODY => ", req.body);
  try {
    const isAlreadyUser = await User.findOne({ email: req.body.email });
    if (isAlreadyUser) {
      return res.status(409).json({
        message: "user already exist",
      });
    }

    const user = await User.create(req.body);
    const token = generateJWT(user._id);

    return res.status(201).json({
      status: "success",
      message: "User Create Success",
      data: {
        id: user.id,
        username: user.name,
        email: user.email,
        token: token,
      },
    });
  } catch (error) {
    console.log("Error in User Register Controller =>", error);

    res.status(400).json({
      status: "error",
      message: error.message,
    });
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password, adharCardNumber } = req.body;
    console.log("Login Request Body:", req.body);

    // PASSWORD SELECT KARNA HOGA
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        status: "error",
        message: "user not found",
      });
    }

    // const isMatch = await bcrypt.compare(password, user.password);
    const isMatch = await user.comparePassword(password);
    console.log(isMatch);

    if (!isMatch) {
      return res.status(400).json({
        status: "error",
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Login error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error IN LOGIN",
    });
  }
};

const userProfile = async (req, res) => {
  console.log("profile controller body", req.user);

  try {
    let user = req.user;
    return res.status(200).json({
      status: "success",
      data: user,
    });
  } catch (error) {
    console.log(error);
  }
};

// const userPasswordReset = async (req, res) => {
//   try {
//     const { email, oldPassword, newPassword } = req.body;
//     const user = await User.findOne({ email }).select("+password");

//     if (!user) {
//       return res.status(404).json({
//         status: "error",
//         message: "User not found",
//       });
//     }

//     const isMatch = await user.comparePassword(oldPassword);
// if (!isMatch) {
//   return res.status(400).json({
//     status: "error",
//     message: "Old password is incorrect",
//   });
// }

//     user.password = newPassword;
//     await user.save();

//     return res.status(200).json({
//       status: "success",
//       message: "Password updated successfully",
//     });
//   } catch (error) {
//     console.log("Password reset error:", error);
//     return res.status(500).json({
//       status: "error",
//       message: "Server error",
//     });
//   }

const userPasswordReset = async (req, res) => {
  try {
    const { email, oldpassword, newpassword } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
      });
    }

    // Old password verify
    const isMatch = await user.comparePassword(oldpassword);
    if (!isMatch) {
      return res.status(400).json({
        status: "error",
        message: "Old password is incorrect",
      });
    }

    user.password = newpassword;
    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Password updated successfully",
    });
  } catch (error) {
    console.log("Password reset error:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};

export { userRegistration, userLogin, userProfile, userPasswordReset };
