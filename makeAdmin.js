const mongoose = require('mongoose');
const User = require('./server/models/User');
const dotenv = require('dotenv');
dotenv.config({ path: './server/.env' });


const connectDB = async () => {
    try {
  

        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/task1", {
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

    if (!email) {
        console.log("Please provide an email address as an argument. Usage: node scripts/makeAdmin.js <email>");
     
        const user = await User.findOne({});
        if (user) {
            console.log(`No email provided. Promoting the first user found: ${user.email} to Admin.`);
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
    process.exit();
};

makeAdmin();
