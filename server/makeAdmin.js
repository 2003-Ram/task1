const mongoose = require('mongoose');
const User = require('./models/User');

const MONGO_URI = "mongodb://127.0.0.1:27017/mern-task1";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB Connected");
    } catch (err) {
        console.error("Connection Error:", err);
        process.exit(1);
    }
};

const makeAdmin = async () => {
    await connectDB();

    const email = process.argv[2];

    try {
        if (!email) {
            console.log("No email provided. Searching for any user...");
            const user = await User.findOne({});
            if (user) {
                console.log(`Found user: ${user.email}. Promoting to Admin.`);
                user.role = 'Admin';
                await user.save();
                console.log("Success! User is now Admin.");
            } else {
                console.log("No users found in database. Please register a user via the app first.");
            }
        } else {
            const user = await User.findOne({ email });
            if (!user) {
                console.log(`User with email ${email} not found.`);
            } else {
                user.role = 'Admin';
                await user.save();
                console.log(`Success! User ${email} is now Admin.`);
            }
        }
    } catch (error) {
        console.error("Error promoting user:", error);
    }

    setTimeout(() => process.exit(), 1000);
};

makeAdmin();
