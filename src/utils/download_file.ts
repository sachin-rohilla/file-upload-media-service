// export const fileDownloadNormalController = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { fileId } = req.params;

//     if (!fileId) {
//       throw new AppError("File id is required", 400);
//     }

//     const file = await fileDownloadService(fileId as string);

//     res.setHeader(
//       "Content-Disposition",
//       `attachment; filename="${file.originalName}"`,
//     );
//     res.setHeader("Content-Type", file.mimeType);

//     // ❌ POORI FILE RAM ME
//     const fileBuffer = fs.readFileSync(path.resolve(file.path));

//     res.send(fileBuffer);
//   } catch (error) {
//     next(error);
//   }
// };
