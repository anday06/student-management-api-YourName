const studentRepository = require("../repositories/StudentRepository");
const {
  studentSchema,
  updateStudentSchema,
} = require("../utils/studentValidator");

class StudentService {
  /**
   * Lấy danh sách tất cả sinh viên
   * Có hỗ trợ sắp xếp theo tên hoặc điểm số
   * @param {string} sort - Tiêu chí sắp xếp ('fullName', 'averageScore:desc', 'averageScore:asc')
   * @returns {Array} Mảng các sinh viên đã sắp xếp
   */
  getAllStudents(sort) {
    let students = studentRepository.findAll();

    if (sort) {
      if (sort === "fullName") {
        students = [...students].sort((a, b) =>
          a.fullName.localeCompare(b.fullName),
        );
      } else if (sort === "averageScore:desc") {
        students = [...students].sort(
          (a, b) => b.averageScore - a.averageScore,
        );
      } else if (sort === "averageScore:asc") {
        students = [...students].sort(
          (a, b) => a.averageScore - b.averageScore,
        );
      }
    }
    return students;
  }

  /**
   * Lấy thông tin sinh viên theo mã (studentId)
   * @param {string} studentId
   * @throws 404 nếu không tìm thấy
   * @returns {Object} Sinh viên tìm được
   */
  getStudentById(studentId) {
    const student = studentRepository.findById(studentId);
    if (!student) {
      throw { status: 404, message: "Sinh viên không tồn tại" };
    }
    return student;
  }

  /**
   * Tạo sinh viên mới với các bước validation
   * Kiểm tra định dạng dữ liệu, độ tuổi và sự tồn tại của studentId.
   * @param {Object} studentData Dữ liệu cần thiết
   * @throws 400 nếu dữ liệu không hợp lệ hoặc studentId trùng lặp
   * @returns {Object} Dữ liệu sinh viên được thêm mới
   */
  createStudent(studentData) {
    const { error, value } = studentSchema.validate(studentData);
    if (error) {
      throw { status: 400, message: error.details[0].message };
    }

    const exists = studentRepository.findById(value.studentId);
    if (exists) {
      throw { status: 400, message: "Mã sinh viên đã tồn tại." };
    }

    // Convert date object from Joi if any to ISO string
    if (value.dateOfBirth instanceof Date) {
      value.dateOfBirth = value.dateOfBirth.toISOString().split("T")[0];
    }

    return studentRepository.create(value);
  }

  /**
   * Cập nhật thông tin sinh viên theo mã (studentId)
   * Kiểm tra thông tin cập nhật hợp lệ (dùng updateSchema).
   * @param {string} studentId Mã sinh viên gốc
   * @param {Object} updatedData Các trường cần cập nhật
   * @throws 400 nếu dữ liệu cập nhật không hợp lệ
   * @throws 404 nếu không tìm thấy sinh viên
   * @returns {Object} Sinh viên với dữ liệu được cập nhật
   */
  updateStudent(studentId, updatedData) {
    const { error, value } = updateStudentSchema.validate(updatedData);
    if (error) {
      throw { status: 400, message: error.details[0].message };
    }

    // Check if updating to a new studentId that already exists
    if (value.studentId && value.studentId !== studentId) {
      const checkExists = studentRepository.findById(value.studentId);
      if (checkExists) {
        throw { status: 400, message: "Mã sinh viên mới đã tồn tại." };
      }
    }

    // Convert date
    if (value.dateOfBirth instanceof Date) {
      value.dateOfBirth = value.dateOfBirth.toISOString().split("T")[0];
    }

    const updatedStudent = studentRepository.update(studentId, value);
    if (!updatedStudent) {
      throw { status: 404, message: "Sinh viên không tồn tại" };
    }
    return updatedStudent;
  }

  /**
   * Xóa sinh viên đang tồn tại theo Id
   * @param {string} studentId
   * @throws 404 nếu không tìm thấy
   * @returns {boolean} Kết quả xóa
   */
  deleteStudent(studentId) {
    const success = studentRepository.delete(studentId);
    if (!success) {
      throw { status: 404, message: "Sinh viên không tồn tại" };
    }
    return true;
  }

  /**
   * Tìm kiếm sinh viên theo từ khóa (khớp studentId hoặc fullName)
   * @param {string} keyword Từ khóa tìm kiếm
   * @throws 400 nếu keyword rỗng
   * @returns {Array} Kết quả tìm kiếm
   */
  searchStudents(keyword) {
    if (!keyword || keyword.trim() === "") {
      throw { status: 400, message: "Từ khóa tìm kiếm không hợp lệ." };
    }
    return studentRepository.search(keyword);
  }
}

module.exports = new StudentService();
