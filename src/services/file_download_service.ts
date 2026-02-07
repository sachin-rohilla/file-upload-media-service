import prisma from "../prisma";
import { AppError } from "../utils/app_error";

export const fileDownloadService = async (fileID: string) => {
  const file = await prisma.file.findUnique({ where: { id: fileID } });

  if (!file) {
    throw new AppError("File not found", 404);
  }

  return file;
};
