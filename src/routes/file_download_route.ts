import { Router } from "express";
import { fileDownloadController } from "../controllers/file_download_controller";

const fileDownloadRouter = Router();

fileDownloadRouter.get("/download/:fileId", fileDownloadController);

export default fileDownloadRouter;
