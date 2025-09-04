import dotenv from "dotenv";

dotenv.config();

const config = {
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 5000,
    db: {
        username: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || null,
        database: process.env.DB_NAME || "ecommerce",
        host: process.env.DB_HOST || "127.0.0.1",
        dialect: "mysql",
        logging: false,
    },
    jwt: {
        secret: process.env.JWT_SECRET || "supersecret",
        expiresIn: "7d",
    },
};

export default config;
