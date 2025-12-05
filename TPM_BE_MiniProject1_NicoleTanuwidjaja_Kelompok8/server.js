import express from "express";
import fs from "fs";
import Product from "./productController.js";

const app = express();
const port = process.env.PORT || 3000;
let products = await import("./data.json", { with: { type: "json" }}).then(module => module.default);

app.use(express.json())

app.post("/product", Product.createProduct);
app.get("/product", Product.getProduct);
app.put("/product/:id", Product.editProduct);
app.delete("/product/:id", Product.deleteProduct);

app.listen(port, () => {
    console.log(`server lagi jalan di http://localhost:${port}`);
})