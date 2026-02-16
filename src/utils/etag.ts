import fs from "fs";

/**
 * Generates a strong ETag based on file stats
 * Same file => same ETag
 * Changed file => new ETag
 */
export const generateETag = (filePath: string): string => {
  const stats = fs.statSync(filePath);

  return `"${stats.size}-${stats.mtimeMs}"`;
};
