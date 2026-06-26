import { Router } from "express";
import { validate } from "../middleware/validation.middleware.js";
import {
  createUserSchema,
  updateUserSchema,
  replaceUserSchema,
  userIdSchema,
} from "../validators/user.validator.js";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  replaceUser,
  deleteUser,
} from "../controllers/user.controller.js";

const router = Router();

router.get("/users", getUsers);
router.get("/users/:id", validate(userIdSchema), getUserById);
router.post("/users", validate(createUserSchema), createUser);
router.patch("/users/:id", validate(userIdSchema), validate(updateUserSchema), updateUser);
router.put("/users/:id", validate(userIdSchema), validate(replaceUserSchema), replaceUser);
router.delete("/users/:id", validate(userIdSchema), deleteUser);

export default router;