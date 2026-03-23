const studentService = require("../services/StudentService");

class StudentController {
  getAllStudents = (req, res, next) => {
    try {
      const { sort } = req.query;
      const students = studentService.getAllStudents(sort);
      res.status(200).json({ students });
    } catch (err) {
      next(err);
    }
  };

  getStudentById = (req, res, next) => {
    try {
      const { studentId } = req.params;
      const student = studentService.getStudentById(studentId);
      res.status(200).json({ student });
    } catch (err) {
      next(err);
    }
  };

  createStudent = (req, res, next) => {
    try {
      const newStudent = studentService.createStudent(req.body);
      res.status(201).json({ student: newStudent });
    } catch (err) {
      next(err);
    }
  };

  updateStudent = (req, res, next) => {
    try {
      const { studentId } = req.params;
      const updatedStudent = studentService.updateStudent(studentId, req.body);
      res.status(200).json({ student: updatedStudent });
    } catch (err) {
      next(err);
    }
  };

  deleteStudent = (req, res, next) => {
    try {
      const { studentId } = req.params;
      studentService.deleteStudent(studentId);
      res.status(204).send(); // 204 No Content typically doesn't send JSON
    } catch (err) {
      next(err);
    }
  };

  searchStudents = (req, res, next) => {
    try {
      const { q } = req.query;
      const students = studentService.searchStudents(q);
      res.status(200).json({ students });
    } catch (err) {
      next(err);
    }
  };
}

module.exports = new StudentController();
