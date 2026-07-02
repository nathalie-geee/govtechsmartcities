import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationsRouter from "./registrations";
import sponsorshipsRouter from "./sponsorships";
import adminRouter from "./admin";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(registrationsRouter);
router.use(sponsorshipsRouter);
router.use(adminRouter);
router.use(storageRouter);

export default router;
