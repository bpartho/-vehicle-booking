import mongoose from "mongoose";
const mongobdUrl = process.env.MONGODB_URL;

if (!mongobdUrl) {
  throw new Error("Missing MONGODB_URL environment variable");
}

let cached = global.mongooseConn;

if (!cached) {
  cached = global.mongooseConn = { conn: null, promise: null };
}

const connectDb = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongobdUrl).then((c) => c.connection);
  }

  try {
    const conn = await cached.promise;

    return conn;
  } catch (error) {
    console.log(error);
  }
};

export default connectDb;
