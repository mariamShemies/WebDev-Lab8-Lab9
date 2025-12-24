import express, { response } from "express";
import Courses from "./coursesSchema.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const courses = await Courses.find();
    console.log("All Courses:", courses);
    res.end();
});

router.get("/:id", async (req, res) => {
    try {
        const course = await Courses.findById(req.params.id);

        if (!course) {
            console.log("Error: Course not found");
            return;
        }

        console.log("Course Found:", course);
    } catch (err) {
        console.log("Error: Invalid ID format");
    }
    res.end();
});

router.post("/", async (req, res) => {
    try {
        const course = await Courses.create(req.body);
        console.log("Course Created:", course);
    } catch (err) {
        console.log("Create Error:", err.message);
    }
    res.end();
});

router.put("/:id", async (req, res) => {
    try {
        const course = await Courses.findByIdAndUpdate(
            req.params.id,
            req.body
        );

        if (!course) {
            console.log("Error: Course not found for update");
            return;
        }

        console.log("Course Updated:", course);
    } catch (err) {
        console.log("Update Error: Invalid ID format");
    }
    res.end();
});

router.delete("/:id", async (req, res) => {
    try {
        const course = await Courses.findByIdAndDelete(req.params.id);

        if (!course) {
            console.log("Error: Course not found for deletion");
            return;
        }

        console.log("Course Deleted:", course);
    } catch (err) {
        console.log("Delete Error: Invalid ID format");
    }
    res.end();
});

export default router;