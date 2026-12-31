import express from "express"
import notesRoutes from './Routes/notesRoutes.js'
import { connectDB } from "./config/db.js";
import dotenv from 'dotenv'
import rateLimiter from "./Middleware/rateLimiter.js";

dotenv.config();

const app = express()
const PORT=process.env.PORT || 5001


app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes",notesRoutes);


connectDB().then(()=>{
  app.listen(PORT, (req, res) => {
  console.log("Server started on PORT:",PORT);
})
})



