"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const urlController_1 = require("../controllers/urlController");
const rateLimit_1 = __importDefault(require("../middleware/rateLimit"));
const router = express_1.default.Router();
// Apply rate limiting only to the create endpoint
router.post('/shorten', rateLimit_1.default, urlController_1.shortenUrl);
router.get('/:alias', urlController_1.redirectUrl);
exports.default = router;
