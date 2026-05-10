const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/userModel");

const users = [
  {
    fullName: "John Doe",
    userName: "john",
    password: "123456",
    gender: "male",
  },
  {
    fullName: "Emma Watson",
    userName: "emma",
    password: "123456",
    gender: "female",
  },
  {
    fullName: "Alex Smith",
    userName: "alex",
    password: "123456",
    gender: "male",
  },
  {
    fullName: "Sophia Lee",
    userName: "sophia",
    password: "123456",
    gender: "female",
  },
  {
    fullName: "Michael Brown",
    userName: "michael",
    password: "123456",
    gender: "male",
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
    await User.deleteMany();

    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        const randomNumber = Math.floor(Math.random() * 99) + 1;

        return {
          fullName: user.fullName,
          userName: user.userName,
          password: hashedPassword,
          gender: user.gender,
          profilePhoto:
            user.gender === "male"
              ? `https://randomuser.me/api/portraits/men/${randomNumber}.jpg`
              : `https://randomuser.me/api/portraits/women/${randomNumber}.jpg`,
        };
      }),
    );
    await User.insertMany(hashedUsers);
    console.log("Users Seeded Successfully");

    process.exit();
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};
seedUsers();