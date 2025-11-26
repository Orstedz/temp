import express from "express"
import { getSeries, createSeries, updateSeries, deleteSeries } from "../controllers/seriesController.js"
import { validate, validationSchemas } from "../middleware/validation.js"

const router = express.Router()

router.get("/", getSeries)
router.post("/", validate(validationSchemas.series.create), createSeries)
router.put("/:id", validate(validationSchemas.series.update), updateSeries)
router.delete("/:id", deleteSeries)

export default router
