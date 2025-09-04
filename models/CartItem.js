import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const CartItem = sequelize.define("CartItem", {
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
});

export default CartItem;
