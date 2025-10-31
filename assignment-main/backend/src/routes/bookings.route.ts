import { Router } from "express";
import { addBookingDate } from "../controller/bookingDate.controller";
import { confirmBooking } from "../controller/bookings.controller";

const router = Router();

router.post("/bookings/:experienceId", addBookingDate);
router.post("/bookings", confirmBooking);

export default router;