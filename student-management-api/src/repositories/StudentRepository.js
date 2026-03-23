const fs = require("fs");
const path = require("path");

// Đường dẫn file lưu trữ dữ liệu (nằm cùng cấp với thư mục src)
const dataFilePath = path.join(__dirname, "../../data.json");

class StudentRepository {
  constructor() {
    this.students = [];
    this.loadData();
  }

  // Đọc dữ liệu từ file JSON khi khởi động hoặc reset mảng
  loadData() {
    try {
      if (fs.existsSync(dataFilePath)) {
        const fileContent = fs.readFileSync(dataFilePath, "utf8");
        this.students = JSON.parse(fileContent);
      }
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu từ data.json:", error);
      this.students = [];
    }
  }

  // Lưu dữ liệu vào file dữ liệu JSON (yêu cầu điểm thưởng)
  saveData() {
    try {
      fs.writeFileSync(
        dataFilePath,
        JSON.stringify(this.students, null, 2),
        "utf8",
      );
    } catch (error) {
      console.error("Lỗi khi lưu dữ liệu:", error);
    }
  }

  findAll() {
    return this.students;
  }

  findById(studentId) {
    return this.students.find((s) => s.studentId === studentId);
  }

  create(student) {
    this.students.push(student);
    this.saveData(); // Ghi liền file JSON để đảm bảo không mất liệu
    return student;
  }

  update(studentId, updatedData) {
    const index = this.students.findIndex((s) => s.studentId === studentId);
    if (index === -1) return null;

    this.students[index] = { ...this.students[index], ...updatedData };
    this.saveData(); // Ghi file JSON
    return this.students[index];
  }

  delete(studentId) {
    const index = this.students.findIndex((s) => s.studentId === studentId);
    if (index === -1) return false;

    this.students.splice(index, 1);
    this.saveData(); // Ghi file JSON
    return true;
  }

  search(keyword) {
    const lowerKey = keyword.toLowerCase();
    return this.students.filter(
      (s) =>
        s.studentId.toLowerCase().includes(lowerKey) ||
        s.fullName.toLowerCase().includes(lowerKey),
    );
  }
}

module.exports = new StudentRepository();
