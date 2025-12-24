import mongoose from "mongoose";

const coursesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    instructorName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        default: "Other"
    },
    enrolledStudents: {
        type: Number,
        default: 0
    }
});

export default mongoose.model("Courses", coursesSchema);
 coursesSchema