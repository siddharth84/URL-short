"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = __importDefault(require("./config/db"));
const redis_1 = require("./config/redis");
dotenv_1.default.config();
const urlRoutes_1 = __importDefault(require("./routes/urlRoutes"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use(express_1.default.json());
app.use('/', urlRoutes_1.default);
// Basic route
app.get('/', (req, res) => {
    res.send('URL Shortener API is running');
});
const startServer = async () => {
    await (0, db_1.default)();
    await (0, redis_1.connectRedis)();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};
startServer();
