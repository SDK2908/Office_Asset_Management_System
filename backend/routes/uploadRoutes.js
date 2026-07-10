import express from "express";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/",
  upload.single("file"),
  async (req, res) => {

    try {

      console.log(
        "FULL FILE:",
        req.file
      );

      if (!req.file) {

        return res.status(400).json({
          success: false,
          message:
            "No file uploaded",
        });
      }

      res.status(200).json({
        success: true,
        file: req.file,
        fileUrl: req.file.path,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

export default router;