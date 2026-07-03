
const express=require("express");

const courseRouter=require("./routes/course_routes");
const app=express();
app.use(express.json())

app.use("/api/v1/courses",courseRouter);

app.listen(5000,()=>{
    console.log("Server Listening on part 5000"); 
});

