import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/db.connect.js";
import userRoutes from "./routes/user.route.js";
import candidateRoute from "./routes/candidate.route.js";
import votingRoute from "./routes/voting.route.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;
app.use(express.json());
app.use("/api/v1", userRoutes);
app.use("/api/v1", candidateRoute);
app.use("/api/v1", votingRoute);

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log("server start on", PORT);
    });
  })
  .catch((error) => {
    console.log("error in connectDB in server.js", error);
    process.exit(1);
  });
