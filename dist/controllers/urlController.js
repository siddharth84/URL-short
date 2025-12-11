"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redirectUrl = exports.shortenUrl = void 0;
const shortid_1 = __importDefault(require("shortid"));
const Url_1 = __importDefault(require("../models/Url"));
const redis_1 = __importDefault(require("../config/redis"));
const shortenUrl = async (req, res) => {
    const { originalUrl } = req.body;
    if (!originalUrl) {
        res.status(400).json({ error: 'Original URL is required' });
        return;
    }
    try {
        const alias = shortid_1.default.generate();
        const newUrl = new Url_1.default({
            originalUrl,
            alias,
        });
        await newUrl.save();
        res.json({
            originalUrl,
            shortUrl: `${req.protocol}://${req.get('host')}/${alias}`,
            alias
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};
exports.shortenUrl = shortenUrl;
const redirectUrl = async (req, res) => {
    const { alias } = req.params;
    try {
        // 1. Check Cache
        const cachedUrl = await redis_1.default.get(`url:${alias}`);
        if (cachedUrl) {
            console.log('Cache Hit');
            res.redirect(cachedUrl);
            return;
        }
        console.log('Cache Miss');
        // 2. Check Database
        const url = await Url_1.default.findOne({ alias });
        if (url) {
            // 3. Set Cache (TTL 1 hour)
            await redis_1.default.set(`url:${alias}`, url.originalUrl, {
                EX: 3600
            });
            // Increment clicks (async, don't block response)
            Url_1.default.updateOne({ _id: url._id }, { $inc: { clicks: 1 } }).exec();
            res.redirect(url.originalUrl);
        }
        else {
            res.status(404).json({ error: 'URL not found' });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};
exports.redirectUrl = redirectUrl;
