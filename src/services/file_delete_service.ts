import prisma from "../prisma";
import { AppError } from "../utils/app_error";
import fs from "fs/promises";
import path from "path";

export const fileSingleDeleteService = async (fileId: string) => {
  const file = await prisma.file.findUnique({
    where: { id: fileId },
  });
  if (!file) {
    throw new AppError("File not found", 404);
  }
  return prisma.file.update({
    where: { id: fileId },
    data: { isDeleted: true },
  });
};

export const fileBulkDeleteService = async (fileId: string[]) => {
  return prisma.file.updateMany({
    where: { isDeleted: false, id: { in: fileId } },
    data: { isDeleted: true },
  });
};

export const filePermanentDeleteService = async (fileId: string[]) => {
  return prisma.file.updateMany({
    where: { id: { in: fileId } },
    data: { permanentDeleteRequested: true },
  });
};
