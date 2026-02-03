const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Connection Error: ${error.message}`);
        console.error('👉 Make sure your MongoDB is running or your MONGO_URI is correct.');
        process.exit(1);
    }
};

module.exports = connectDB;
