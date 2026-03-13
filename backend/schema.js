import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: String,
  course: String,
  due_date: String,
  description: String
});

const submissionSchema = new mongoose.Schema({
  student_name: String,
  assignment_id: String,
  assignment_title: String,
  answer: String,
  submission_date: { type: String, default: () => new Date().toISOString().slice(0, 10) },
  status: { type: String, default: "Submitted" },
  grade: { type: String, default: "Pending" }
});

const Assignment = mongoose.model("Assignment", assignmentSchema);
const Submission = mongoose.model("Submission", submissionSchema);

export { Assignment, Submission };
