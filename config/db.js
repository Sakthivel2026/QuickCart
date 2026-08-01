import mongoose from "mongoose";

let cached = global.mongoose

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB() {

    if (cached.conn) {
        return cached.conn
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false
        }
        const rawUri = process.env.MONGODB_URI?.trim() || ''
        if (!rawUri) {
            throw new Error('Missing required environment variable: MONGODB_URI')
        }
        const uri = rawUri.replace(/^['"]|['"]$/g, '').replace(/\/$/, '')
        const connectionString = `${uri}/quickcart`
        // store the promise (do NOT await here) so concurrent calls share the same promise
      
        cached.promise = mongoose.connect(connectionString, opts).then((mongooseInstance) => {
            return mongooseInstance;
        });
    }

    cached.conn = await cached.promise
    return cached.conn
}
export default connectDB