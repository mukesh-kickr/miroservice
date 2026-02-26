import { connectDB } from "./config/db.js";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

import userRoute from "./routes/user.routes.js";
const port = process.env.PORT || 3001;
connectDB();
const app = express();
app.use(express.json());
app.get("/test", (req, res) => {
    res.json({ message: "Hello World" });
})
app.use("/api/users", userRoute);
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})

