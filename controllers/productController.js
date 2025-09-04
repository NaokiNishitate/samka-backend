import Product from "../models/Product.js";
import Category from "../models/Category.js";
import { successResponse, errorResponse } from "../utils/responseHandler.js";

export const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll({ include: Category });
        return successResponse(res, 200, "Products fetched", products);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, { include: Category });
        if (!product) return errorResponse(res, 404, "Product not found");
        return successResponse(res, 200, "Product found", product);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        return successResponse(res, 201, "Product created", product);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return errorResponse(res, 404, "Product not found");

        await product.update(req.body);
        return successResponse(res, 200, "Product updated", product);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return errorResponse(res, 404, "Product not found");

        await product.destroy();
        return successResponse(res, 200, "Product deleted");
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};
