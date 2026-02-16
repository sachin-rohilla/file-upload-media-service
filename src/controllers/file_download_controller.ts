import { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import { AppError } from "../utils/app_error";
import { fileDownloadService } from "../services/file_download_service";
import { generateETag } from "../utils/etag";

interface File {
  path: string;
  originalName: string;
  mimeType: string;
  thumbnailPath: string | null;
}

export const fileDownloadController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileId } = req.params;

    if (!fileId) {
      throw new AppError("File id is required", 400);
    }

    const file = await fileDownloadService(fileId as string);

    if (!file) {
      throw new AppError("File not found", 404);
    }

    downLoadFile(req, res, file);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const fileThumbnailDownloadController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileId } = req.params;

    if (!fileId) {
      throw new AppError("File id is required", 400);
    }

    const file = await fileDownloadService(fileId as string);

    if (!file) {
      throw new AppError("File not found", 404);
    }

    downLoadFile(req, res, file, true);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const downLoadFile = (
  req: Request,
  res: Response,
  file: File,
  isThumbnail?: boolean,
) => {
  let filePath;
  if (isThumbnail && file.thumbnailPath) {
    filePath = path.resolve(file.thumbnailPath);
  } else {
    filePath = path.resolve(file.path);
  }

  if (!filePath) {
    throw new AppError("File path not available", 404);
  }

  if (!fs.existsSync(filePath)) {
    throw new AppError("File not found on server", 404);
  }

  const eTag = generateETag(filePath);

  // Compare with client ETag
  const clientETag = req.headers["if-none-match"];
  if (clientETag === eTag) {
    return res.status(304).end();
  }

  // Set headers
  res.setHeader("ETag", eTag);
  res.setHeader("Content-Type", file.mimeType);
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${file.originalName}"`,
  );

  // Stream the file
  const fileStream = fs.createReadStream(filePath);
  fileStream.on("error", (err) => {
    console.error("File stream error:", err);
    if (!res.headersSent) res.status(500).send("Error reading file");
  });

  fileStream.pipe(res);
};
