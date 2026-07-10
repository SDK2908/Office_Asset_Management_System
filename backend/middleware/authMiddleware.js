import jwt from "jsonwebtoken";

import User from "../models/User.js";

const protect = async (
  req,
  res,
  next
) => {

  let token;

  // CHECK AUTH HEADER
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith(
      "Bearer"
    )
  ) {

    try {

      token =
        req.headers.authorization.split(
          " "
        )[1];

      // VERIFY TOKEN
      const decoded =
        jwt.verify(
          token,
          process.env.JWT_SECRET
        );

      // FIND USER
      req.user =
        await User.findById(
          decoded.id
        ).select("-password");

      // USER NOT FOUND
      if (!req.user) {

        return res.status(401).json({
          message:
            "User not found",
        });
      }

      next();

    } catch (error) {

      console.log(error);

      return res.status(401).json({
        message:
          "Token failed or expired",
      });
    }
  }

  // NO TOKEN
  if (!token) {

    return res.status(401).json({
      message:
        "No token provided",
    });
  }
};

export { protect };