import prisma from "../prisma";

export const fileUndoService = (fileIds: string[]) => {
  return prisma.file.updateMany({
    where: { isDeleted: true, id: { in: fileIds } },
    data: { isDeleted: false },
  });
};
