import express from "express"
import dotenv from "dotenv"
dotenv.config();
import productRoute from "./routes/product.route.js"

const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use("/api/products", productRoute);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})