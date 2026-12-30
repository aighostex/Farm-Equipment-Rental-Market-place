import prisma from "../config/database.js";
import { z } from "zod";

const applicationSchema = z.object({ role: z.enum(["PROVIDER", "AGENT"])});
export const submitRoleApplication = async (req, res) => {
  try {
    const validation = applicationSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Select a valid role: PROVIDER or AGENT",
      });
    }

    const { role } = validation.data;
    const userId = req.user.id;

    // Ensure the user has an application profile.
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User profile not found. Create your profile first.",
      });
    }

    // Check whether the user already has this approved role.
    const existingRole = await prisma.userRole.findUnique({
      where: {
        userId_role: { userId, role },
      },
    });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: `You are already an approved ${role.toLowerCase()}.`,
      });
    }

    // Prevent multiple pending applications for the same role.
    const pendingApplication = await prisma.roleApplication.findFirst({
      where: {
        userId,
        role,
        status: {
          in: ["PENDING", "UNDER_REVIEW"],
        },
      },
    });

    if (pendingApplication) {
      return res.status(409).json({
        success: false,
        message: "You already have an active application for this role.",
        applicationId: pendingApplication.id,
      });
    }

    const application = await prisma.roleApplication.create({
      data: {
        userId,
        role,
      },
    });

    return res.status(201).json({
      success: true,
      message: `${role} application submitted successfully.`,
      application,
    });
  } catch (error) {
    console.error("Role application error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit role application.",
    });
  }
};
