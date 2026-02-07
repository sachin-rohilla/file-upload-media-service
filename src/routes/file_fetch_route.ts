import { Router } from "express";
import { fileFetchController } from "../controllers/file_fetch_controller";

const fileFetchRouter = Router();

fileFetchRouter.get("/all-list", fileFetchController);
fileFetchRouter.get("/list-by-id/:fileId", fileFetchController);

export default fileFetchRouter;
