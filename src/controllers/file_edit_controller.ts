import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app_error";
import { fileEditService } from "../services/file_edit_service";
import { generateThumbnail } from "../utils/thumbnail_generator";

export const fileEditController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileId } = req.params;

    if (!fileId) {
      throw new AppError("File id is required", 400);
    }

    if (!req.file) {
      throw new AppError("File is required", 400);
    }

    const { originalname, filename, size, mimetype, path } = req.file;

    let thumbnailPath: string | null = null;

    if (mimetype.startsWith("image/")) {
      thumbnailPath = await generateThumbnail(path, filename);
    }
    await fileEditService(Array.isArray(fileId) ? fileId[0] : fileId, {
      originalName: originalname,
      storedName: filename,
      size,
      mimeType: mimetype,
      path,
      thumbnailPath,
    });
    res.status(200).json({
      success: true,
      message: "File edited successfully",
    });
  } catch (error) {
    console.log("Error in file edit controller", error);
    next(error);
  }
};
