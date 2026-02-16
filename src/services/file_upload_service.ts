import prisma from "../prisma";

interface FileUploadService {
  originalName: string;
  storedName: string;
  size: number;
  mimeType: string;
  path: string;
  thumbnailPath: string | null;
}

export const fileUploadService = ({
  originalName,
  storedName,
  size,
  mimeType,
  path,
  thumbnailPath,
}: FileUploadService) => {
  return prisma.file.create({
    data: {
      originalName,
      storedName,
      size,
      mimeType,
      path,
      thumbnailPath,
    },
  });
};
