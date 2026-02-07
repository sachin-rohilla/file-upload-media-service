import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app_error";
import { fileUploadService } from "../services/file_upload_service";

export const fileUploadController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.file) {
      throw new AppError("File is required", 400);
    }

    const { originalname, filename, size, mimetype, path } = req.file;

    const file = await fileUploadService({
      originalName: originalname,
      storedName: filename,
      size: size,
      mimeType: mimetype,
      path: path,
    });
    res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      data: {
        id: file.id,
        originalName: file.originalName,
        storedName: file.storedName,
        size: file.size,
        mimeType: file.mimeType,
        createdAt: file.createdAt,
        path: file.path,
      },
    });
  } catch (error) {
    console.log("Error in file upload controller", error);
    next(error);
  }
};
