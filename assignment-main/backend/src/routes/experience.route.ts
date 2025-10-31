import { Router } from "express";
import { createExperiences, createMultipleExperiences, getExperienceById, getExperiences } from "../controller/experience.controller";
const router = Router();

router.get("/experiences", getExperiences);
router.post("/experiences", createMultipleExperiences);
router.get("/experiences/:id", getExperienceById);

export default router;