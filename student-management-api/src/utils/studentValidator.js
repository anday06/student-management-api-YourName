const Joi = require("joi");

const currentDate = new Date().toISOString().split("T")[0];

const studentSchema = Joi.object({
  studentId: Joi.string().required().messages({
    "string.empty": "Mã sinh viên không được để trống.",
    "any.required": "Mã sinh viên là bắt buộc.",
  }),
  fullName: Joi.string().trim().min(1).required().messages({
    "string.empty": "Họ tên không được để trống hoặc chỉ chứa khoảng trắng.",
    "any.required": "Họ tên là bắt buộc.",
  }),
  dateOfBirth: Joi.date()
    .iso()
    .max(new Date(new Date().setFullYear(new Date().getFullYear() - 18)))
    .required()
    .messages({
      "date.format": "Ngày sinh phải đúng định dạng ISO YYYY-MM-DD.",
      "date.max":
        "Sinh viên phải từ 18 tuổi trở lên (ngày sinh không được lớn hơn 18 năm trước).",
      "any.required": "Ngày sinh là bắt buộc.",
    }),
  averageScore: Joi.number().min(0.0).max(10.0).required().messages({
    "number.min": "Điểm trung bình phải >= 0.0.",
    "number.max": "Điểm trung bình phải <= 10.0.",
    "number.base": "Điểm trung bình phải là một số.",
    "any.required": "Điểm trung bình là bắt buộc.",
  }),
  className: Joi.string().required().messages({
    "string.empty": "Tên lớp không được để trống.",
    "any.required": "Tên lớp là bắt buộc.",
  }),
});

// Update schema can keep fields optional
const updateStudentSchema = studentSchema.fork(
  ["studentId", "fullName", "dateOfBirth", "averageScore", "className"],
  (schema) => schema.optional(),
);

module.exports = { studentSchema, updateStudentSchema };
