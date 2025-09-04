import Category from "../models/Category.js";
import { successResponse, errorResponse } from "../utils/responseHandler.js";

export const getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        return successResponse(res, 200, "Categories fetched", categories);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const createCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        return successResponse(res, 201, "Category created", category);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};
