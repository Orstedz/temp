import express from "express"
import { getCategories, createCategory, updateCategory, deleteCategory } from "../controllers/categoryController.js"
import { validate, validationSchemas } from "../middleware/validation.js"

const router = express.Router()

router.get("/", getCategories)
router.post("/", validate(validationSchemas.category.create), createCategory)
router.put("/:id", validate(validationSchemas.category.update), updateCategory)
router.delete("/:id", deleteCategory)

export default router
