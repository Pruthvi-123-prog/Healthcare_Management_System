import mongoose from 'mongoose';
let memoryServerInstance = null; // keep reference if we start a mongomemory server

const connectDB = async () => {
  // prefer an explicit env var; allow using a local mongo when testing
  const envUri = process.env.MONGODB_URI;
  const useLocal = (process.env.USE_LOCAL_MONGO || 'false').toLowerCase() === 'true';
  const localUri = process.env.LOCAL_MONGODB_URI || 'mongodb://127.0.0.1:27017/healthcare';
  const mongoURI = envUri || (useLocal ? localUri : null);

  if (!mongoURI) {
    console.error('MongoDB Connection Error: No MONGODB_URI configured. Set MONGODB_URI or enable USE_LOCAL_MONGO to use a local MongoDB instance');
    return false;
  }

  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log('MongoDB Connected Successfully');
    return true;
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    // if the URL used mongodb+srv://, try rewriting to a non-csr if local network blocks SRV
    try {
      if (mongoURI.startsWith('mongodb+srv://')) {
        const uriWithoutSSL = mongoURI.replace('mongodb+srv://', 'mongodb://');
        console.log('Retrying without SRV/SSL (mongodb://)');
        await mongoose.connect(uriWithoutSSL, {
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
        });
        console.log('MongoDB Connected Successfully (without SRV/SSL)');
        return true;
      }
      // otherwise rethrow to be handled below
      throw error;
    } catch (fallbackError) {
      console.error('Fallback connection also failed:', fallbackError.message);
      if (!useLocal) {
        console.warn('If you are using MongoDB Atlas, ensure your IP is whitelisted for access, or enable USE_LOCAL_MONGO=true and run a local MongoDB instance. See https://www.mongodb.com/docs/atlas/security-whitelist/');
      }
      // As a last resort in development, optionally start an in-memory MongoDB server
      if ((process.env.USE_MONGO_MEMORY || 'true').toLowerCase() === 'true' || (process.env.NODE_ENV || 'development') === 'development') {
        try {
          console.log('Attempting to start an in-memory MongoDB instance for development fallback...');
          const { MongoMemoryServer } = await import('mongodb-memory-server');
          const mongod = await MongoMemoryServer.create();
          memoryServerInstance = mongod; // save reference for graceful shutdown
          const memUri = mongod.getUri();
          await mongoose.connect(memUri, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
          });
          console.log('Connected to in-memory MongoDB instance for development.');
          return true;
        } catch (memErr) {
          console.error('Failed to start in-memory MongoDB fallback:', memErr.message || memErr);
          return false;
        }
      }
      return false;
    }
  }
};

export default connectDB;

// Graceful shutdown for in-memory server
async function cleanup() {
  try {
    if (memoryServerInstance) {
      await memoryServerInstance.stop();
      console.log('Stopped in-memory MongoDB server.');
    }
    await mongoose.disconnect();
    console.log('Mongoose disconnected.');
  } catch (err) {
    console.warn('Error during MongoDB cleanup', err);
  }
}

process.on('SIGINT', async () => {
  await cleanup();
  process.exit(0);
});
process.on('SIGTERM', async () => {
  await cleanup();
  process.exit(0);
});