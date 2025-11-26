import express from "express"
import { getPosts, createPost, updatePost, deletePost } from "../controllers/postController.js"
import { validate, validationSchemas } from "../middleware/validation.js"

const router = express.Router()

router.get("/", getPosts)
router.post("/", validate(validationSchemas.post.create), createPost)
router.put("/:id", validate(validationSchemas.post.update), updatePost)
router.delete("/:id", deletePost)

export default router
