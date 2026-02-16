import prisma from "../prisma";
import fs from "fs/promises";
import path from "path";
import { AppError } from "../utils/app_error";

export const fileEditService = async (
  fileId: string,
  newFile: {
    originalName: string;
    storedName: string;
    size: number;
    mimeType: string;
    path: string;
    thumbnailPath: string | null;
  },
) => {
  const oldFile = await prisma.file.findUnique({
    where: { id: fileId },
  });
  if (!oldFile) {
    throw new AppError("File not found", 404);
  }
  const updatedFile = await prisma.file.update({
    where: { id: fileId },
    data: {
      originalName: newFile.originalName,
      storedName: newFile.storedName,
      size: newFile.size,
      mimeType: newFile.mimeType,
      path: newFile.path,
      thumbnailPath: newFile.thumbnailPath,
      updatedAt: new Date(),
    },
  });

  try {
    await fs.unlink(path.resolve(oldFile.path));
    if (oldFile.thumbnailPath) {
      await fs.unlink(path.resolve(oldFile.thumbnailPath));
    }
  } catch (error) {
    console.error("⚠️ Old file cleanup failed:", oldFile.path);
  }
  return updatedFile;
};
