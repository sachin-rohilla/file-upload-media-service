import { Request, Response, NextFunction } from "express";
import {
  fileFetchByIdService,
  fileFetchService,
} from "../services/file_fetch_service";
import { AppError } from "../utils/app_error";
import { downLoadFile } from "./file_download_controller";

export const fileFetchController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const fileType = req.query.fileType as string;
    const sortBy = req.query.sortBy as string;
    const result = await fileFetchService(page, limit, fileType, sortBy);
    res.status(200).json({
      success: true,
      message: "Files fetched successfully",
      data: result.files,
      pagination: result.pagination,
    });
  } catch (error) {
    console.log("Error in fileFetchController", error);
    next(error);
  }
};

export const fileFetchRecentDeletedController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const fileType = req.query.fileType as string;
    const sortBy = req.query.sortBy as string;
    const result = await fileFetchService(page, limit, fileType, sortBy, true);
    res.status(200).json({
      success: true,
      message: "Files fetched successfully",
      data: result.files,
      pagination: result.pagination,
    });
  } catch (error) {
    console.log("Error in fileFetchController", error);
    next(error);
  }
};

export const fileFetchByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fileId } = req.params;
    if (!fileId) {
      throw new AppError("File ID is required", 400);
    }
    const file = await fileFetchByIdService(fileId as string);
    downLoadFile(req, res, file, false);
  } catch (error) {
    console.log("Error in fileFetchByIdController", error);
    next(error);
  }
};
