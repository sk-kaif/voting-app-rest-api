import jwt from "jsonwebtoken";

const generateJWT = (userData) => {
  return jwt.sign({ userData }, process.env.JWT_SECRET, {
    expiresIn: "2d",
  });
};

export { generateJWT };
