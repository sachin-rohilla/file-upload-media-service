import { Router } from "express";
import {
  fileBulkDeleteController,
  filePermanentDeleteController,
  fileSingleDeleteController,
} from "../controllers/file_delete_controller";
const fileDeleteRouter = Router();
fileDeleteRouter.delete("/single-delete/:fileId", fileSingleDeleteController);
fileDeleteRouter.post("/bulk-delete", fileBulkDeleteController);
fileDeleteRouter.post("/permanent-delete", filePermanentDeleteController);
export default fileDeleteRouter;
