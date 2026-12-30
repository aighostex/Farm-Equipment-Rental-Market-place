import { Router } from "express";
import authenticate from "../middleware/authMiddleware.js";
import { createProfile } from "../controllers/authController.js";
import { submitRoleApplication } from "../controllers/roleController.js";

const router = Router();

router.post('/apply-role', authenticate, submitRoleApplication)
router.post('/profile', authenticate, createProfile);
router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authenticated successfully",
    user: {
      id: req.user.id,
      email: req.user.email,
      phone: req.user.phone,
    },
  });
});

export default router;