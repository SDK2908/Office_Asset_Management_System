import User from "../models/User.js";
import EmployeeMaster from "../models/EmployeeMaster.js";
import EmailVerification from "../models/EmailVerification.js";

import jwt from "jsonwebtoken";

// TOKEN
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// =========================
// PASSWORD VALIDATION
// =========================
const validatePassword =
  (password) => {

    // MIN 8
    if (password.length < 8) {

      return "Password must be at least 8 characters";
    }

    // UPPERCASE
    if (
      !/[A-Z]/.test(password)
    ) {

      return "Password must include at least one uppercase letter";
    }

    // LOWERCASE
    if (
      !/[a-z]/.test(password)
    ) {

      return "Password must include at least one lowercase letter";
    }

    // NUMBER
    if (
      !/[0-9]/.test(password)
    ) {

      return "Password must include at least one number";
    }

    // SPECIAL CHARACTER
    if (
      !/[!@#$%^&*(),.?":{}|<>]/.test(
        password
      )
    ) {

      return "Password must include at least one special character";
    }

    return null;
  };

// =========================
// VERIFY EMPLOYEE ID
// =========================
const verifyEmployee = async (
  req,
  res
) => {

  try {

    const { employeeId } =
      req.body;

    const employee =
      await EmployeeMaster.findOne({
        employeeId,
      });

    if (!employee) {

      return res.status(404).json({
        message:
          "Employee ID not found in company records",
      });
    }

    if (employee.isRegistered) {

      return res.status(400).json({
        message:
          "Employee already registered",
      });
    }

    res.json({
      success: true,

      employeeName:
        employee.employeeName,

      employeeEmail:
        employee.employeeEmail,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// REGISTER USER
// =========================
const registerUser = async (
  req,
  res
) => {

  try {

    const {
      employeeId,
      name,
      email,
      password,
    } = req.body;

    if (
      !employeeId ||
      !name ||
      !email ||
      !password
    ) {

      return res.status(400).json({
        message:
          "Please fill all fields",
      });
    }

    // VERIFY EMPLOYEE EXISTS
    const employee =
      await EmployeeMaster.findOne({
        employeeId,
      });

    if (!employee) {

      return res.status(400).json({
        message:
          "Invalid Employee ID",
      });
    }

    // MATCH COMPANY EMAIL
    if (
      employee.employeeEmail !==
      email
    ) {

      return res.status(400).json({
        message:
          "Email does not match company records",
      });
    }

    // ALREADY REGISTERED
    if (employee.isRegistered) {

      return res.status(400).json({
        message:
          "Employee already registered",
      });
    }

    // PASSWORD RULES
    const passwordError =
      validatePassword(
        password
      );

    if (passwordError) {

      return res.status(400).json({
        message:
          passwordError,
      });
    }

    // CHECK USER
    const userExists =
      await User.findOne({
        email,
      });

    if (userExists) {

      return res.status(400).json({
        message:
          "User already exists",
      });
    }

    // =========================
    // EMAIL VERIFICATION CHECK
    // =========================
    const verifiedEmail =
      await EmailVerification.findOne({
        email,
        employeeId,
        verified: true,
      });

    if (!verifiedEmail) {

      return res.status(400).json({
        message:
          "Please verify your email before registration",
      });
    }

    // CREATE USER
    const user =
      await User.create({
        employeeId,
        name,
        email,
        password,

        emailVerified: true,
      });

    // UPDATE MASTER
    employee.isRegistered = true;

    await employee.save();

    // CLEANUP VERIFICATION
    await EmailVerification.deleteMany({
      email,
    });

    res.status(201).json({
      _id: user._id,

      employeeId:
        user.employeeId,

      name: user.name,

      email: user.email,

      role: user.role,

      token: generateToken(
        user._id,
        user.role
      ),
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// LOGIN
// =========================
const loginUser = async (
  req,
  res
) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (
      user &&
      (await user.matchPassword(
        password
      ))
    ) {

      res.json({
        _id: user._id,

        employeeId:
          user.employeeId,

        name: user.name,

        email: user.email,

        role: user.role,

        token: generateToken(
          user._id,
          user.role
        ),
      });

    } else {

      res.status(401).json({
        message:
          "Invalid email or password",
      });
    }

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

export {
  registerUser,
  loginUser,
  verifyEmployee,
};