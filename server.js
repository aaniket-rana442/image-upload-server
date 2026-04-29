require("dotenv").config(); // loads .env

const express = require("express");
const multer = require("multer");
const AWS = require("aws-sdk");
const { v4: uuidv4 } = require("uuid");
const app = express();

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION,
});

const s3 = new AWS.S3();

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/png"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG and PNG allowed"), false);
  }
};

const upload = multer({
  storage: multer.memoryStorage(), // keeps file in RAM
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter,
});

app.post("/upload", upload.single("image"), async (req, res) => {
    console.log(`Handled by port ${PORT}`);
  try {
    // Step 1: Check file exists
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Step 2: Generate unique file name
    const fileName = `${uuidv4()}-${Date.now()}`;

    // Step 3: Prepare S3 upload params
    const params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
    };

    // Step 4: Upload to S3
    const result = await s3.upload(params).promise();

    // Step 5: Send response
    res.json({
      url: result.Location,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
