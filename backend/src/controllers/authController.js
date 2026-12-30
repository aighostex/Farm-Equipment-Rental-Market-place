import prisma from "../config/database.js";
import { z } from "zod";

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  phone: z.string().trim().optional(),
  preferredLanguage: z.string().default("en"),
});

export const createProfile = async (req, res) => {
  try {
    const validation = profileSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid profile information",
        errors: validation.error.flatten(),
      });
    }

    const { fullName, phone, preferredLanguage } = validation.data;

    const profile = await prisma.user.upsert({
      where: { id: req.user.id },

      update: {
        fullName,
        email: req.user.email ?? null,
        ...(phone !== undefined && { phone }),
        preferredLanguage,
      },

      create: {
        id: req.user.id,
        fullName,
        email: req.user.email ?? null,
        phone: phone ?? req.user.phone ?? null,
        preferredLanguage,
      },
    });

    return res.status(200).json({
      success: true,
      message: "User profile created successfully",
      profile,
    });
  } catch (error) {
    console.error("Profile creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create user profile",
    });
  }
};