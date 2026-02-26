import { pool } from "../config/db.js";
import axios from "axios";
import type { Request, Response } from "express";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.body;
    await axios.get(`http://user-service:4001/api/users/${userId}`);
    await axios.get(`http://product-service:4002/api/products/${productId}`);

    const result = await pool.query(
      "INSERT INTO orders(user_id, product_id) VALUES($1, $2) RETURNING *",
      [userId, productId],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(400).json({
      message: "Invalid userId or productId",
    });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
    if (!result) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
