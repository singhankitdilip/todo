import express from "express";
import connectDB from "./db/db";
import todoRoutes from "./routes/todo.routes"
import cors from "cors"

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json())

connectDB()
  .then(() => (
    app.listen(PORT, () => {
      console.log(`working on port ${PORT}`);
    })
  ))
  .catch((error) => {
    console.log(error);
  });

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todos", todoRoutes);