import prisma from "../prisma";

export const fileFetchService = async (
  page: number,
  limit: number,
  fileType?: string,
  sortBy?: string,
) => {
  const skip = (page - 1) * limit;

  let where: any = {};

  where.isDeleted = false;

  if (fileType) {
    where.mimeType = { contains: fileType, mode: "insensitive" };
  }

  const [total, files] = await Promise.all([
    prisma.file.count({
      where,
    }),
    prisma.file.findMany({
      where,
      skip: skip,
      take: limit,
      select: {
        id: true,
        originalName: true,
        storedName: true,
        mimeType: true,
        size: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: sortBy ? (sortBy === "asc" ? "asc" : "desc") : "desc",
      },
    }),
  ]);

  return {
    files,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalFiles: total,
      pageSize: limit,
      hasNextPage: page < Math.ceil(total / limit),
      hasPreviousPage: page > 1,
    },
  };
};

export const fileFetchByIdService = async (fileId: string) => {
  const file = await prisma.file.findUnique({
    where: { id: fileId },
    select: {
      id: true,
      originalName: true,
      storedName: true,
      mimeType: true,
      path: true,
      size: true,
      createdAt: true,
    },
  });
  if (!file) {
    throw new Error("File not found");
  }
  return file;
};
