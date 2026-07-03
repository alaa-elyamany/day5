const fs=require("fs");
let courses=JSON.parse(fs.readFileSync("./data/course_data.json","utf-8"));

const getallcourses=(req,res)=>{
    res.status(200).json({
        status:"success",
        count:courses.length,
        data:{courses}
    });
}

const ctreatcourses=(req,res)=>{
    const id=courses[courses.length-1].id+1;
    const course={id,...req.body};
    courses.push(course);
    fs.writeFile("./data/course_data.json",JSON.stringify(courses,null,2),(err)=>{
        if(err){
            return res.status(500).json({message:"Error"})
        }
        res.status(201).json({
            status:"sucess",
            message:"course added",
            data:{course},
        });
    });
}
const getcourse=(req,res)=>{
    const Id= +req.params.id;
    const course=courses.find((course)=> course.id===Id);
    if(!course){
        return res.status(404).json({
            status:"error",
            message:"course not found",
        });
    }
    res.status(200).json({
        status:"success",
        data:{course},
    });

}

const updatecourse=(req,res)=>{
    const courseid= +req.params.id;
    const course=courses.find((course)=>course.id===courseid);
    const index=courses.findIndex((i)=>i.id===courseid);
    if(!course){
        return res.status(404).json({
            status:"error",
            message:"course not found"
        })
    }
    const updatedcourse=Object.assign(course,req.body);
    courses[index]=updatedcourse;
    fs.writeFile("./data/course_data.json",JSON.stringify(courses,null,2),(err)=>{
        if(err){
            return res.status(500).json({
                status:"error",
                message:"Server error"})
        }
        res.status(201).json({
            status:"sucess",
            message:"course added",
            data:{course:updatedcourse},
        });
    });

}
const deletecourse=(req,res)=>{
    const courseid= +req.params.id;
    const index=courses.findIndex((i)=>i.id===courseid);
    if(index===-1){
        return res.status(404).json({
            status:"error",
            message:"course not found"
        });
    }
    courses.splice(index,1);
    fs.writeFile("./data/course_data.json",JSON.stringify(courses,null,2),
(err)=>{
    if(err){
        return res.status(500).json({
                status:"error",
                message:"Server error"});
    }
    res.status(200).json({
            status:"sucess",
            message:"course deleted",
        });
});
}

module.exports={getallcourses,ctreatcourses,getcourse,updatecourse,deletecourse};