import { Router } from "express";
import {
  fileBulkDeleteController,
  fileSingleDeleteController,
} from "../controllers/file_delete_controller";
const fileDeleteRouter = Router();
fileDeleteRouter.delete("/single-delete/:fileId", fileSingleDeleteController);
fileDeleteRouter.post("/bulk-delete", fileBulkDeleteController);
export default fileDeleteRouter;
