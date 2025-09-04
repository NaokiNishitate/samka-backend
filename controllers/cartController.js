import Cart from "../models/Cart.js";
import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";
import { successResponse, errorResponse } from "../utils/responseHandler.js";

export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            where: { userId: req.user.id },
            include: { model: CartItem, include: Product },
        });

        if (!cart) return errorResponse(res, 404, "Cart not found");
        return successResponse(res, 200, "Cart fetched", cart);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ where: { userId: req.user.id } });
        if (!cart) cart = await Cart.create({ userId: req.user.id });

        let item = await CartItem.findOne({ where: { cartId: cart.id, productId } });
        if (item) {
            item.quantity += quantity;
            await item.save();
        } else {
            item = await CartItem.create({ cartId: cart.id, productId, quantity });
        }

        return successResponse(res, 200, "Item added to cart", item);
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;

        const cart = await Cart.findOne({ where: { userId: req.user.id } });
        if (!cart) return errorResponse(res, 404, "Cart not found");

        const item = await CartItem.findOne({ where: { cartId: cart.id, productId } });
        if (!item) return errorResponse(res, 404, "Item not found in cart");

        await item.destroy();
        return successResponse(res, 200, "Item removed from cart");
    } catch (error) {
        return errorResponse(res, 500, "Server error", error);
    }
};
