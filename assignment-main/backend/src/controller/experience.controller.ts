import type { Request, Response } from "express";
import z from "zod";
import Experience from "../model/experience.model";
import mongoose from "mongoose";
import { BookingDate } from "../model/bookingDate.model";

export const zodExperienceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { message: "Title must be at least 3 characters long" }),

  description: z
    .string()
    .trim()
    .min(10, { message: "Description must be at least 10 characters long" }),

  about: z
    .string()
    .trim()
    .min(10, { message: "About must be at least 10 characters long" }),

  image: z
    .string()
    .url({ message: "Image must be a valid URL" }),

  location: z
    .string()
    .trim()
    .min(2, { message: "Location must be at least 2 characters long" }),

  price: z
    .number()
    .min(0, { message: "Price cannot be negative" }),
});

const experiencesData = [
  {
    "imageUrl": "https://plus.unsplash.com/premium_photo-1663950774999-8da6f0553d8c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZvcmVzdCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Kayaking",
    "location": "Udupi",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Enjoy kayaking on serene waters with a certified guide. Perfect for beginners and adventure lovers.",
    "price": 999
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvcmVzdCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Nandi Hills Sunrise",
    "location": "Bangalore",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Witness a breathtaking sunrise at Nandi Hills. Small group tour with guided support.",
    "price": 899
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1632834784573-f212a0b4586b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Zm9yZXN0JTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Coffee Trail",
    "location": "Coorg",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Explore the lush coffee plantations of Coorg with expert guides and tastings included.",
    "price": 1299
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1632834784573-f212a0b4586b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Zm9yZXN0JTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Kayaking",
    "location": "Udupi, Karnataka",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Kayak through scenic waters with a certified guide. Safety gear included for everyone.",
    "price": 999
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1632834784573-f212a0b4586b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Zm9yZXN0JTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Nandi Hills Sunrise",
    "location": "Bangalore",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Catch the sunrise at Nandi Hills with a small guided group. Perfect photo opportunity.",
    "price": 899
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvcmVzdCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    "title": "Boat Cruise",
    "location": "Sunderban",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Cruise through the Sunderbans and spot wildlife with experienced guides.",
    "price": 999
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    "title": "Bunjee Jumping",
    "location": "Manali",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Experience the thrill of bunjee jumping in Manali with full safety measures.",
    "price": 999
  },
  {
    "imageUrl": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    "title": "Coffee Trail",
    "location": "Coorg",
    "description": "Curated small‑group experience. Certified guide. Safety first with gear included.",
    "about": "Discover Coorg’s coffee plantations and enjoy guided tastings and tours.",
    "price": 1299
  }
]



export const createExperiences = async (req: Request, res: Response) => {
    try {
        const {data, success, error} = zodExperienceSchema.safeParse(req.body);
        if(!success) {
            return res.status(400).json({ message: error.message });
        }

        const experience = await Experience.create(data);
        if(!experience) {
            return res.status(500).json({ message: "Something went wrong" });
        }

        return res.status(201).json({ message: "Experience created successfully", experience });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export const createMultipleExperiences = async (req: Request, res: Response) => {
    try {
        const inserted = await Experience.insertMany(experiencesData);
        console.log(`Inserted ${inserted.length} experiences`);
        return res.status(201).json({ message: "Experiences created successfully" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export const getExperiences = async (req: Request, res: Response) => {
    try {
        const experiences = await Experience.find();
        if(!experiences) {
            return res.status(500).json({ message: "Something went wrong" });
        }

        return res.status(200).json({ message: "Experiences fetched successfully", experiences });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
export const getExperienceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Validate that ID is a valid MongoDB ObjectId
    // if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    if (typeof id !== "undefined" && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid experience ID" });
    }

    const experience = await Experience.findById(id);

    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    const bookingDates = await BookingDate.find({ experience: id })
      .sort({ date: 1 })
      .lean();

    if (!bookingDates.length)
      return res.status(404).json({ message: "No booking dates found for this activity" });

    const formatted = bookingDates.map((day) => ({
      date: day.date,
      slots: day.slots.map((slot) => ({
        slotId: slot._id,
        startTime: slot.startTime,
        capacity: slot.capacity,
        bookedCount: slot.bookedCount,
        available: slot.capacity - slot.bookedCount,
        soldOut: slot.capacity - slot.bookedCount <= 0,
      })),
    }));

    res.status(200).json({
      experience: experience,
      bookingDates: formatted,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};