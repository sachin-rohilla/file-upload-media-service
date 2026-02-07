import { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import { AppError } from "../utils/app_error";
import { fileDownloadService } from "../services/file_download_service";

interface File {
  path: string;
  originalName: string;
  mimeType: string;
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

    downLoadFile(res, file);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

export const downLoadFile = (res: Response, file: File) => {
  const filePath = path.resolve(file.path);

  if (!fs.existsSync(filePath)) {
    throw new AppError("File not found on server", 404);
  }

  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${file.originalName}"`,
  );
  res.setHeader("Content-Type", file.mimeType);

  const fileStream = fs.createReadStream(filePath);

  fileStream.on("error", (err) => {
    console.error("File stream error:", err);
    if (!res.headersSent) res.status(500).send("Error reading file");
  });

  fileStream.pipe(res);
};
