import express from "express"
import { getUsers, createUser, updateUser, deleteUser } from "../controllers/userController.js"
import { validate, validationSchemas } from "../middleware/validation.js"

const router = express.Router()

router.get("/", getUsers)
router.post("/", validate(validationSchemas.user.create), createUser)
router.put("/:id", validate(validationSchemas.user.update), updateUser)
router.delete("/:id", deleteUser)

export default router
