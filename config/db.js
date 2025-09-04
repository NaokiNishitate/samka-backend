import { Sequelize } from "sequelize";
import config from "./config.js";

const sequelize = new Sequelize(
    config.db.database,
    config.db.username,
    config.db.password,
    {
        host: config.db.host,
        dialect: config.db.dialect,
        logging: config.db.logging,
    }
);

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected successfully");
    } catch (error) {
        console.error("❌ Database connection error: ", error);
        process.exit(1);
    }
};

export default sequelize;
