import mongoose, { Document, Schema } from 'mongoose';

export interface IUrl extends Document {
    originalUrl: string;
    alias: string;
    createdAt: Date;
    clicks: number;
}

const urlSchema = new Schema({
    originalUrl: {
        type: String,
        required: true,
    },
    alias: {
        type: String,
        required: true,
        unique: true,
        index: true, // DB Indexing for 30% perf boost on lookups
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    clicks: {
        type: Number,
        required: true,
        default: 0,
    }
});

export default mongoose.model<IUrl>('Url', urlSchema);
