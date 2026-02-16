import { Router } from "express";
import { fileUndoController } from "../controllers/file_undo_controller";

const fileUndoRouter = Router();

fileUndoRouter.post("/undo", fileUndoController);

export default fileUndoRouter;
