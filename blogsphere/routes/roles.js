import express from "express"
import { getRoles, createRole, updateRole, deleteRole } from "../controllers/roleController.js"
import { validate, validationSchemas } from "../middleware/validation.js"

const router = express.Router()

router.get("/", getRoles)
router.post("/", validate(validationSchemas.role.create), createRole)
router.put("/:id", validate(validationSchemas.role.update), updateRole)
router.delete("/:id", deleteRole)

export default router
