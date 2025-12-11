import { Request, Response } from 'express';
import shortid from 'shortid';
import Url from '../models/Url';
import redisClient from '../config/redis';

export const shortenUrl = async (req: Request, res: Response): Promise<void> => {
    const { originalUrl } = req.body;

    if (!originalUrl) {
        res.status(400).json({ error: 'Original URL is required' });
        return;
    }

    try {
        const alias = shortid.generate();
        const newUrl = new Url({
            originalUrl,
            alias,
        });

        await newUrl.save();

        res.json({
            originalUrl,
            shortUrl: `${req.protocol}://${req.get('host')}/${alias}`,
            alias
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const redirectUrl = async (req: Request, res: Response): Promise<void> => {
    const { alias } = req.params;

    try {
        // 1. Check Cache
        const cachedUrl = await redisClient.get(`url:${alias}`);

        if (cachedUrl) {
            console.log('Cache Hit');
            res.redirect(cachedUrl);
            return;
        }

        console.log('Cache Miss');
        // 2. Check Database
        const url = await Url.findOne({ alias });

        if (url) {
            // 3. Set Cache (TTL 1 hour)
            await redisClient.set(`url:${alias}`, url.originalUrl, {
                EX: 3600
            });

            // Increment clicks (async, don't block response)
            Url.updateOne({ _id: url._id }, { $inc: { clicks: 1 } }).exec();

            res.redirect(url.originalUrl);
        } else {
            res.status(404).json({ error: 'URL not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};
