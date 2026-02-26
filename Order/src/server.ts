import express from "express";
import dotenv from "dotenv";
dotenv.config();

import orderRoute from "./routes/product.route.js";
const port = process.env.PORT || 3001;
const app = express();
app.use(express.json());

app.use("/api/orders", orderRoute);
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
