import jwt from "jsonwebtoken";
import config from "../config/config.js";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
        const decoded = jwt.verify(token, config.jwt.secret);
        req.user = await User.findByPk(decoded.id, { attributes: ["id", "name", "email"] });
        next();
    } catch (error) {
        res.status(401).json({ message: "Not authorized, token failed" });
    }
};
