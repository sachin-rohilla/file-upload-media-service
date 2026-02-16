import sharp from "sharp";
import path from "path";
import fs from "fs/promises";

export const generateThumbnail = async (
  originalPath: string,
  filename: string,
) => {
  console.log("⏳ Starting thumbnail for:", filename);

  // 👇 artificial delay
  await new Promise((resolve) => setTimeout(resolve, 30000));
  const thumbDir = path.join(__dirname, "../../uploads/files/thumbnails");

  await fs.mkdir(thumbDir, { recursive: true });

  const thumbPath = path.join(thumbDir, filename);

  await sharp(originalPath)
    .resize(300, 300, {
      fit: "inside",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 70 })
    .toFile(thumbPath);

  return thumbPath;
};
