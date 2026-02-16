import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app_error";
import {
  fileBulkDeleteService,
  filePermanentDeleteService,
  fileSingleDeleteService,
} from "../services/file_delete_service";

export const fileSingleDeleteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileId } = req.params;
    if (!fileId) {
      throw new AppError("File id is required", 400);
    }

    const deletedFile = await fileSingleDeleteService(fileId as string);
    return res.status(200).json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.log("Error in file delete controller", error);
    next(error);
  }
};

export const fileBulkDeleteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { fileIds } = req.body as { fileIds: string[] };

    if (!fileIds || !Array.isArray(fileIds) || fileIds.length === 0) {
      throw new AppError("fileIds array is required", 400);
    }

    const result = await fileBulkDeleteService(fileIds);

    res.status(200).json({
      success: true,
      message: `${result.count} files deleted successfully`,
    });
  } catch (error) {
    console.error("Error in fileBulkDeleteController", error);
    next(error);
  }
};

export const filePermanentDeleteController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileIds } = req.body as { fileIds: string[] };

    if (!fileIds || !Array.isArray(fileIds) || fileIds.length === 0) {
      throw new AppError("fileIds array is required", 400);
    }
    const result = await filePermanentDeleteService(fileIds);
    res.status(200).json({
      success: true,
      message: "File deletion process completed",
    });
  } catch (error) {
    console.log("Error in filePermanentDeleteController", error);
    next(error);
  }
};
