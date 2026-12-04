import mongoose from 'mongoose';

export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error('MONGODB_URI (or MONGO_URI) is not configured in environment variables');
    }

    let retries = 5;
    while (retries) {
        try {
            await mongoose.connect(mongoUri);
            console.log('MongoDB connected successfully');
            break;
        } catch (error) {
            console.error(`MongoDB connection failed. Retries left: ${retries - 1}`);
            retries -= 1;
            if (retries === 0) throw error;
            await new Promise(res => setTimeout(res, 5000));
        }
    }
};
