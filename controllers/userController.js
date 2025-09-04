import User from "../models/User.js";
import { successResponse, errorResponse } from "../utils/responseHandler.js";

export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ["password"] } });
        return successResponse(res, 200, "Users fetched", users);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, { attributes: { exclude: ["password"] } });
        if (!user) return errorResponse(res, 404, "User not found");
        return successResponse(res, 200, "User found", user);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};
