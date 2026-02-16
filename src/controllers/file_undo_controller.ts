import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app_error";
import { fileUndoService } from "../services/file_undo_service";

export const fileUndoController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileIds } = req.body as { fileIds: string[] };

    if (!fileIds || !Array.isArray(fileIds) || fileIds.length === 0) {
      throw new AppError("fileIds array is required", 400);
    }
    await fileUndoService(fileIds);
    return res.status(200).json({
      success: true,
      message: "Files undone successfully",
    });
  } catch (error) {
    console.log("Error in file undo controller", error);
    next(error);
  }
};
