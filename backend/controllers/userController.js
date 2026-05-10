const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (request, response) => {
  try {
    const { fullName, userName, password, confirmPassword, gender } =
      request.body;
    if (!fullName || !userName || !password || !confirmPassword || !gender) {
      return response.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return response.status(400).json({ message: "Password do not match" });
    }

    const user = await User.findOne({ userName });

    if (user) {
      return response
        .status(400)
        .json({ message: "Username already exit try different" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const randomNumber = Math.floor(Math.random() * 99) + 1;
    const maleProfilePhoto = `https://randomuser.me/api/portraits/men/${randomNumber}.jpg`;
    const femaleProfilePhoto = `https://randomuser.me/api/portraits/women/${randomNumber}.jpg`;

    await User.create({
      fullName,
      userName,
      password: hashedPassword,
      profilePhoto: gender === "male" ? maleProfilePhoto : femaleProfilePhoto,
      gender,
    });
    return response.status(201).json({
      message: "Account created successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

const loginUser = async (request, response) => {
  try {
    const { userName, password } = request.body;
    if (!userName || !password) {
      return response.status(400).json({ message: "All Fields Are Required" });
    }
    const user = await User.findOne({ userName });

    if (!user) {
      return response.status(400).json({
        message: "Incorrect username or password",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return response.status(400).json({
        message: "Incorrect username or password",
        success: false,
      });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });

    response.cookie("token", token, {
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
    });

    response.status(200).json({
      success: true,
      message: "Login Success",
      user: {
        _id: user._id,
        userName: user.userName,
        fullName: user.fullName,
        profilePhoto: user.profilePhoto,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const getMyProfile = async (request, response) => {
  try {
    const userId = request.id;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return response.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return response.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const logout = async (request, response) => {
  try {
    return response.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "logged out successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

const getOtherUsers = async (request, response) => {
  try {
    const loggedInUserId = request.id;
    const otherUsers = await User.find({ _id: { $ne: loggedInUserId } }).select(
      "-password",
    );
    return response.status(200).json(otherUsers);
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  registerUser,
  loginUser,
  getMyProfile,
  logout,
  getOtherUsers,
};
