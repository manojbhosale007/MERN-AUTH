import express from "express";
import "dotenv/config";
import { dbConnection } from "./database/db.js";
import userRoute from "./routes/userRoute.js";
import authRoute from "./routes/authRoute.js";
import cors from "cors";
import "./config/passport.js";

const app = express();

const port = process.env.PORT || 3000;
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// ** middleware
app.use(express.json());
// routers
app.use("/auth", authRoute);
app.use("/user", userRoute);

// http://localhost:5000/user/register

app.listen(port, () => {
  dbConnection();
  console.log(`Server is listening at port ${port}`);
});
