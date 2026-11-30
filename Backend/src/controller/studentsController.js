import Student from '../models/databsemodels.js';   

const createStudent = async (req, res) => {
  try {
    const db_res = await Student.create(req.body);
    console.log(db_res);
    res.status(201).json({
      message: "Created",
      data: db_res
    });
  } catch (error) {
    res.status(400).json({
      message: "Error",
      error: error.message
    });
  }
};

const getAllStudents = async (req, res) => {
    // Implementation for getting all students
    const db_res=await Student.find();
    console.log(db_res);
    res.status(200).json({
        "message" : "Fetched",
        "data" : db_res
    })
};

const getStudentById = async (req, res) => {
  try {
    const db_res = await Student.findOne({ studentId: Number(req.params.id) });
    console.log(db_res);
    res.status(200).json({
      message: "Fetched",
      data: db_res
    });
  } catch (error) {
    console.error("getStudentById error:", error);
    res.status(500).json({
      message: "Error fetching student",
      error: error.message
    });
  }
};

const updateStudent = async (req, res) => {
    // Implementation for updating a student
    const db_res=await Student.updateOne({studentId : Number(req.params.id)},{$set:{ marks: req.body.marks}});
    console.log(db_res);
    res.status(200).json({
        "message" : "Updated",
        "data" : db_res
    })
};

const deleteStudent = async (req, res) => {
    // Implementation for deleting a student
    const db_res = await Student.deleteOne({ studentId: Number(req.params.id) });
    console.log(db_res);
    res.status(200).json({
        "message" : "Deleted",
        "data" : db_res
    })
};

export { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };