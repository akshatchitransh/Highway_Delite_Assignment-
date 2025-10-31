
import { Request, Response } from "express";
import { z } from "zod";

const zodPromoSchema = z.object({
    code: z.string({ message: "Code is required" })
})
export const validatePromo = (req: Request, res: Response) => {
    const { data, success, error } = zodPromoSchema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({ message: error.message });
    }
}