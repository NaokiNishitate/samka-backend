import User from "./User.js";
import Product from "./Product.js";
import Category from "./Category.js";
import Cart from "./Cart.js";
import CartItem from "./CartItem.js";

// Relaciones
Category.hasMany(Product, { foreignKey: "categoryId" });
Product.belongsTo(Category, { foreignKey: "categoryId" });

User.hasOne(Cart, { foreignKey: "userId" });
Cart.belongsTo(User, { foreignKey: "userId" });

Cart.belongsToMany(Product, { through: CartItem, foreignKey: "cartId" });
Product.belongsToMany(Cart, { through: CartItem, foreignKey: "productId" });

export { User, Product, Category, Cart, CartItem };
