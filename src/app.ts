import express from "express";
import cors from "cors";
import healthCheckupRouter from "./routes/health_checkup_route";
import dotenv from "dotenv";
import { notFoundMiddleware } from "./middlewares/not_found_middleware";
import { errorMiddleware } from "./middlewares/error_middleware";
import fileUploadRouter from "./routes/file_upload_route";
import fileDownloadRouter from "./routes/file_download_route";
import fileDeleteRouter from "./routes/file_delete_route";
import fileFetchRouter from "./routes/file_fetch_route";
import fileEditRouter from "./routes/file_edit_route";
import fileUndoRouter from "./routes/file_undo_route";
import {
  cleanUpDeletedFiles,
  cleanUpOrphanFiles,
} from "./cleanUp/cleanUpFiles";

const app = express();

dotenv.config();

// CORS configuration
app.use(
  cors({
    origin: ["http://localhost:3001", "http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

app.use(express.json());

setInterval(async () => {
  try {
    await cleanUpDeletedFiles();
    await cleanUpOrphanFiles();
  } catch (err) {
    console.error("💥 Error in cleanup interval:", err);
  }
}, 5000);

app.use("/api/health", healthCheckupRouter);
app.use("/api/file", fileUploadRouter);
app.use("/api/file", fileDownloadRouter);
app.use("/api/file", fileDeleteRouter);
app.use("/api/file", fileFetchRouter);
app.use("/api/file", fileEditRouter);
app.use("/api/file", fileUndoRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
