import { Router } from "express";

import * as PS from "./log.service.js";
const logRouter = Router();
// logRouter.post("/capped", PS.createCappedLogsCollection);
logRouter.post("/", PS.createLog);



export default logRouter;
