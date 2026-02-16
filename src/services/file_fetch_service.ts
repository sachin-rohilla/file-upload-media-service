import prisma from "../prisma";

export const fileFetchService = async (
  page: number,
  limit: number,
  fileType?: string,
  sortBy?: string,
  isDeleted?: boolean,
) => {
  const skip = (page - 1) * limit;

  let where: any = {};

  where.isDeleted = isDeleted || false;
  where.permanentDeleteRequested = false;

  if (fileType && fileType !== "all") {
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
        updatedAt: true,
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
      thumbnailPath: true,
      size: true,
      createdAt: true,
      updatedAt: true,
    },
  });
  if (!file) {
    throw new Error("File not found");
  }
  return file;
};
