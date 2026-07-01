import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationsRouter from "./registrations";
import sponsorshipsRouter from "./sponsorships";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(registrationsRouter);
router.use(sponsorshipsRouter);
router.use(adminRouter);

export default router;
