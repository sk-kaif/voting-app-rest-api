import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.MONDOURI);

const connectDb = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("database connected successfully", mongoose.connection.host);
    }),
      mongoose.connection.on("disconnect", () => {
        console.log("disconnected to database", mongoose.connection.host);
      }),
      mongoose.connection.on("error", (err) => {
        console.log("database connection error", mongoose.connection.host, err);
      });

    await mongoose.connect(process.env.MONDOURI);
  } catch (error) {
    console.log("mongo connect error", error);
    process.exit(1);
  }
};

export default connectDb;
