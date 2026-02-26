import type { Request, Response } from "express";
import { pool } from "../config/db.js";

export const createProduct = async (req: Request, res: Response) => {
    console.log("Req.body : ",req.body);
    try {
        const { name, price } = req.body;
        if (!name || !price) {
          return res
            .status(400)
            .json({ message: "Name and price are required" });
        }
        const result = await pool.query(
          "INSERT INTO products(name, price) VALUES($1, $2) RETURNING *",
          [name, price],
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}
export const getProduct = async(req: Request, res: Response) => {
    const id = req.params.id;
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    if (!result) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(result.rows[0]);
}

