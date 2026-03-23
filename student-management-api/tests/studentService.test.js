const studentService = require("../src/services/StudentService");
const studentRepository = require("../src/repositories/StudentRepository");

// Mock Data
const mockStudent = {
  studentId: "B21DCCN001",
  fullName: "Nguyen Van A",
  dateOfBirth: "2000-01-01",
  averageScore: 8.5,
  className: "K64-CNTT-A",
};

describe("StudentService Unit Tests (Jest)", () => {
  beforeEach(() => {
    // Reset data
    studentRepository.students = [];
    studentRepository.create(mockStudent);
  });

  describe("getAllStudents", () => {
    it("Should return all students", () => {
      const students = studentService.getAllStudents();
      expect(students).toHaveLength(1);
      expect(students[0].studentId).toBe("B21DCCN001");
    });

    it("Should sort students by fullName", () => {
      // Add a secondary student to test sort
      studentRepository.create({
        studentId: "B21DCCN002",
        fullName: "Le Van B",
        dateOfBirth: "2000-01-01",
        averageScore: 9.0,
        className: "K64-CNTT-A",
      });

      const sorted = studentService.getAllStudents("fullName");
      expect(sorted[0].fullName).toBe("Le Van B"); // L before N
      expect(sorted[1].fullName).toBe("Nguyen Van A");
    });
  });

  describe("getStudentById", () => {
    it("Should return a student when id exists", () => {
      const student = studentService.getStudentById("B21DCCN001");
      expect(student).toBeDefined();
      expect(student.studentId).toBe("B21DCCN001");
    });

    it("Should throw 404 error when id does not exist", () => {
      expect(() => {
        studentService.getStudentById("NOT_FOUND");
      }).toThrow();
    });
  });

  describe("createStudent", () => {
    it("Should throw error if validation fails (empty string or missing)", () => {
      expect(() => {
        studentService.createStudent({
          ...mockStudent,
          fullName: "", // Invalid
          studentId: "B21DCCN009",
        });
      }).toThrow();
    });

    it("Should throw error if student ID exists", () => {
      expect(() => {
        studentService.createStudent(mockStudent); // The same ID exists
      }).toThrow("Mã sinh viên đã tồn tại.");
    });

    it("Should create a student successfully when inputs are valid", () => {
      const insertStudent = {
        studentId: "B21DXX009",
        fullName: "Hello World",
        dateOfBirth: "2001-01-01",
        averageScore: 9.0,
        className: "KXD-A",
      };

      const result = studentService.createStudent(insertStudent);
      expect(result.studentId).toBe(insertStudent.studentId);
      expect(studentRepository.students).toHaveLength(2);
    });
  });
});
