import { Router } from "express";
import { fileEditController } from "../controllers/file_edit_controller";
import { upload } from "../middlewares/upload_middleware";

const fileEditRouter = Router();

fileEditRouter.put("/edit/:fileId", upload.single("file"), fileEditController);

export default fileEditRouter;
