import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { env } from './env';

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 2000 });
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.log(`⚠️ Local MongoDB not found. Starting in-memory MongoDB...`);
    const fs = require('fs');
    const path = require('path');
    const dbPath = path.join(process.cwd(), '.mongo-data');
    if (!fs.existsSync(dbPath)) fs.mkdirSync(dbPath);

    // Prevent hanging by deleting orphaned lock files from abrupt process terminations
    try {
      const lockFile = path.join(dbPath, 'mongod.lock');
      if (fs.existsSync(lockFile)) fs.unlinkSync(lockFile);
      const wtLockFile = path.join(dbPath, 'WiredTiger.lock');
      if (fs.existsSync(wtLockFile)) fs.unlinkSync(wtLockFile);
    } catch (e) {
      // ignore
    }

    const mongoServer = await MongoMemoryServer.create({
      instance: {
        dbPath,
        port: 27018, // Use a specific port
      }
    });
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    console.log(`✅ Auto-managed MongoDB started and connected: ${mongoose.connection.host} (Data saved to .mongo-data)`);
  }
};
