import { Router } from "express";
import { healthCheckupController } from "../controllers/health_checkup_controller";

const healthCheckupRouter = Router();

healthCheckupRouter.get("/checkup", healthCheckupController);

export default healthCheckupRouter;
