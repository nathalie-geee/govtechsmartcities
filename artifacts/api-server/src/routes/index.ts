import { Router, type IRouter } from "express";
import healthRouter from "./health";
import registrationsRouter from "./registrations";
import sponsorshipsRouter from "./sponsorships";
import adminRouter from "./admin";
import storageRouter from "./storage";
import newsletterRouter from "./newsletter";
import speakersRouter from "./speakers";
import stripeRouter from "./stripe";

const router: IRouter = Router();

router.use(healthRouter);
router.use(registrationsRouter);
router.use(sponsorshipsRouter);
router.use(adminRouter);
router.use(storageRouter);
router.use(newsletterRouter);
router.use(speakersRouter);
router.use(stripeRouter);

export default router;
