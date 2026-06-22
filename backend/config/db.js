const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = 'mongodb+srv://supriyathorushe964_db_user:6rC7UMbEatGz9IpO@cluster0.knqaa6d.mongodb.net/kleEcomm?retryWrites=true&w=majority';

    if (!uri) {
        console.error('Database is not connected: MONGODB_URL is missing from .env');
        process.exit(1);
    }

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log('Database connected');
    } catch (error) {
        console.error('Database is not connected:', error.message);

        if (error.message.includes('whitelist') || error.message.includes('Could not connect to any servers')) {
            console.error(`
Fix: allow your IP in MongoDB Atlas
  1. Open https://cloud.mongodb.com
  2. Select your project -> Network Access (left sidebar)
  3. Click "Add IP Address"
  4. Choose "Add Current IP Address" (or "Allow Access from Anywhere" for local dev only)
  5. Save, wait ~1 minute, then restart the server
`);
        }

        process.exit(1);
    }
};

module.exports = connectDB;
