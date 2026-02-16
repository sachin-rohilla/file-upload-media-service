import { Router } from "express";
import {
  fileFetchController,
  fileFetchRecentDeletedController,
} from "../controllers/file_fetch_controller";
import {
  cacheMiddleware,
  noCacheMiddleware,
} from "../middlewares/cache_middleware";

const fileFetchRouter = Router();

fileFetchRouter.get("/all-list", noCacheMiddleware, fileFetchController);
fileFetchRouter.get(
  "/recent-deleted",
  noCacheMiddleware,
  fileFetchRecentDeletedController,
);
fileFetchRouter.get(
  "/list-by-id/:fileId",
  noCacheMiddleware,
  fileFetchController,
);

export default fileFetchRouter;
