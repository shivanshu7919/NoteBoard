import mongoose, { Schema } from "mongoose";

const noteSchema = new Schema(
  {
    title: {
      type: String,
      require: true
    },
    description: {
      type:String,
    }
  },
  {timestamps:true} //createdAt, UpdatedAt
)

const Note=mongoose.model("Note",noteSchema);

export default Note;