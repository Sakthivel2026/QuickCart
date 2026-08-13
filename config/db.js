import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
    // Return existing live connection immediately
    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: true,               // buffer queries while connecting
            maxPoolSize: 10,                    // reuse up to 10 connections
            minPoolSize: 1,                     // keep 1 warm connection alive
            serverSelectionTimeoutMS: 10000,    // fail fast if Atlas unreachable (was 30s)
            connectTimeoutMS: 10000,            // socket connection timeout
            socketTimeoutMS: 45000,             // query execution timeout
            heartbeatFrequencyMS: 10000,        // health-check interval
        };

        const rawUri = process.env.MONGODB_URI?.trim() || '';
        if (!rawUri) {
            throw new Error('Missing required environment variable: MONGODB_URI');
        }

        const uri = rawUri.replace(/^['"]|['"]$/g, '').replace(/\/$/, '');
        let connectionString = uri;

        if (!connectionString.includes('/quickcart')) {
            if (connectionString.includes('?')) {
                const [base, query] = connectionString.split('?');
                connectionString = base.endsWith('/')
                    ? `${base}quickcart?${query}`
                    : `${base}/quickcart?${query}`;
            } else {
                connectionString = `${connectionString}/quickcart`;
            }
        }

        // Store the promise so concurrent calls share one connection attempt
        cached.promise = mongoose.connect(connectionString, opts)
            .then((m) => m)
            .catch((err) => {
                // Reset so the next call retries
                cached.promise = null;
                throw err;
            });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

export default connectDB;