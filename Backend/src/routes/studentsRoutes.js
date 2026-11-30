import { Router } from "express";   

import { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent } from "../controller/studentsController.js";  

const router = Router();

router.post('/createstudent',createStudent);
router.get('/getAllStudents',getAllStudents);
router.get('/getstudentbyid/:id',getStudentById);
router.put('/updatestudent/:id',updateStudent);
router.delete('/deletestudent/:id',deleteStudent);    


export default router;