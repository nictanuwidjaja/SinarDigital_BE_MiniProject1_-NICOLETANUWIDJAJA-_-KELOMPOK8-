import express from "express";
import fs from "fs";
let products = await import("./data.json", { with: { type: "json" }}).then(module => module.default);

export default class Product{
    static getProduct(req, res){
        return res.json(products);
    }

    static createProduct(req, res){
        const newId = products[products.length - 1].productId;
        const newProduct = Object.assign({productId: newId}, req.body);
        products.push(newProduct);
        
        fs.writeFile("./data.json", JSON.stringify(products), (err, data) =>{
            if(err) return res.status(500).json(err);
            return res.json({Message: "Berhasil create", data: newProduct})
        })
    }

    static editProduct(req, res){
        const existingId = Number(req.params.id);
        const index = products.findIndex(products => products.id == existingId);
        products[index] = {id: existingId, ...req.body};
        
        fs.writeFile("./data.json", JSON.stringify(products), (err,data) => {
            if(err) return res.json(err);
            return res.json({Message: "Berhasil Edit"})
        })
    }

    static deleteProduct(req, res){
        const existingId = Number(req.params.id);
        const filtered = products.findIndex(products => products.id == existingId);
        
        if(filtered === -1) return res.status(404).json({error: "Product not found"});
        
        const deleted = products.splice(filtered, 1)[0];
        
        fs.writeFile("./data.json", JSON.stringify(products), (err, data) => {
            if(err) return res.json(err);
            return res.json({Message:  `Berhasil delete: ${filtered + 1}`})
        })
    }
}