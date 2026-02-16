import { Router } from "express";
import {
  fileDownloadController,
  fileThumbnailDownloadController,
} from "../controllers/file_download_controller";
import {
  cacheMiddleware,
  noCacheMiddleware,
} from "../middlewares/cache_middleware";

const fileDownloadRouter = Router();

fileDownloadRouter.get(
  "/download/:fileId",
  cacheMiddleware(3600),
  fileDownloadController,
);

fileDownloadRouter.get(
  "/download/thumbnail/:fileId",
  cacheMiddleware(3600),
  fileThumbnailDownloadController,
);

export default fileDownloadRouter;
