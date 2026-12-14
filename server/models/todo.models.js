import mongoose, { Schema } from "mongoose";

const createTodos = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);
export default mongoose.model("Todo",createTodos)

