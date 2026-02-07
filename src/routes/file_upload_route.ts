import { Router } from "express";
import { upload } from "../middlewares/upload_middleware";
import { fileUploadController } from "../controllers/file_upload_controller";

const fileUploadRouter = Router();

fileUploadRouter.post("/upload", upload.single("file"), fileUploadController);

export default fileUploadRouter;
