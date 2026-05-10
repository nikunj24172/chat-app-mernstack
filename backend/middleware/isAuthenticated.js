const jwt = require("jsonwebtoken");

const isAuthenticated = async (request, response, next) => {
  try {
    const token = request.cookies.token;
    if (!token) {
      return response.status(401).json({ message: "User not authenticated.." });
    }
    const decoded = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decoded)
      return response.status(401).json({ message: "Invalid Token" });
    request.id = decoded.userId;
    console.log("decoded", decoded)
    next();
  } catch (error) {
    console.log(error);
  }
};

module.exports = isAuthenticated;
