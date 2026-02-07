import multer from "multer";
import path from "path";
import { Request } from "express";
import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE } from "../constants/constants";
import { AppError } from "../utils/app_error";

const storage = multer.diskStorage({
  destination: (req: Request, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads/files"));
  },

  filename: (req: Request, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const fileFilter: multer.Options["fileFilter"] = (req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(
      new AppError("Invalid file type. Only images and PDF allowed.", 400),
    );
  }
  cb(null, true);
};

export const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter,
});
