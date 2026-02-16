import prisma from "../prisma";
import path from "path";
import fs from "fs/promises";

export const cleanUpDeletedFiles = async () => {
  const files = await prisma.file.findMany({
    where: { permanentDeleteRequested: true },
  });

  if (files.length) {
    for (const file of files) {
      const originalPath = path.join(
        __dirname,
        "../../uploads/files",
        path.basename(file.storedName),
      );

      const thumbnailPath = file.thumbnailPath
        ? path.join(
            __dirname,
            "../../uploads/files/thumbnails",
            path.basename(file.thumbnailPath),
          )
        : null;

      try {
        await fs.unlink(originalPath);
        console.log("File deleted successfully", originalPath);
      } catch (error) {
        console.log("Error in file delete controller", error);
      }

      try {
        if (thumbnailPath) {
          await fs.unlink(thumbnailPath);
          console.log("Thumbnail deleted successfully", thumbnailPath);
        }
      } catch (error) {
        console.log("Error in thumbnail delete controller", error);
      }
    }
  }

  await prisma.file.deleteMany({
    where: { permanentDeleteRequested: true },
  });
};

export const cleanUpOrphanFiles = async () => {
  const files = await prisma.file.findMany({
    select: { storedName: true, thumbnailPath: true }, // select both
  });

  const dbFileNames = new Set(files.map((f) => f.storedName));
  const dbThumbnailNames = new Set(
    files.map((f) => f.thumbnailPath).filter(Boolean),
  );

  const filesDir = path.join(__dirname, "../../uploads/files");
  const thumbDir = path.join(filesDir, "thumbnails");

  // --- Orphan originals ---
  const diskFiles = await fs.readdir(filesDir);
  for (const file of diskFiles) {
    if (file === "thumbnails") continue; // skip folder
    if (!dbFileNames.has(file)) {
      await fs.unlink(path.join(filesDir, file));
      console.log(`🗑 Deleted orphan file: ${file}`);
    }
  }

  // --- Orphan thumbnails ---
  const diskThumbs = await fs.readdir(thumbDir);
  for (const thumb of diskThumbs) {
    if (!dbThumbnailNames.has(thumb)) {
      await fs.unlink(path.join(thumbDir, thumb));
      console.log(`🗑 Deleted orphan thumbnail: ${thumb}`);
    }
  }
};
