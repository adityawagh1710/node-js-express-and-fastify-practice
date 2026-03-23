const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");
const morgan=require("morgan");

dotenv.config();
const app=express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/tasks",require("./routes/taskRoutes"));

module.exports=app;