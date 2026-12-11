const express=require("express");
const router=express.Router();

const Student=require("../models/student");
//add student
router.post("/add",async(req,res)=>{
    try{
        const student=new Student(req.body);
        await student.save();
        res.status(201).json({
            message:"student added successfully",student
        });
    }
    catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});

//Read - Get All Students
router.get("/all",async(req,res)=>{
    try{
        const students=await Student.find();
        res.json(students);
    }
        catch(error){
            res.status(500).json({message:error.message});
    }
});
module.exports = router;

//UPDATE-Update Student
router.put("/update/:id",async(req,res)=>{
    try{
        const student=await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,runValidators:true}
        );
        if(!student){
            return
            res.status(404).json({message:"Student Not Found"});
        }
        res.json({message:"Student Updated Successfully",student});
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

//DELETE - Delete Student
router.delete("/delete/:id",async(req,res)=>{
    try{
        const student=await Student.findByIdAndDelete(req.params.id);
        if(!student){
            return
            res.status(404).json({message:"Student Not Found"});
        }
        res.json({message:"Student Deleted Successfully"})
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

module.exports = router;
