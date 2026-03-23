# Student Management REST API

Dự án xây dựng RESTful API quản lý thông tin sinh viên, tuân thủ mô hình 3 lớp (3-layer architecture).
Dữ liệu ban đầu được lưu trữ trực tiếp trong bộ nhớ nhưng đã được cải tiến ghi vào file `data.json` để bảo toàn dữ liệu mỗi khi khởi động lại server.

## Tính năng và Yêu cầu đã đáp ứng

- ✅ Mô hình 3 lớp: Controllers, Services, Repositories.
- ✅ Đầy đủ 6 CRUD Endpoints yêu cầu.
- ✅ Validation bằng **Joi** để đảm bảo tính chặt chẽ của dữ liệu (Điểm thưởng).
- ✅ Middleware xử lý lỗi toàn cục.
- ✅ Tính năng sắp xếp `GET /api/students?sort=fullName` hoặc `?sort=averageScore:desc` (Điểm thưởng).
- ✅ Cung cấp **Unit Test** với `Jest` cho tầng Service (Điểm thưởng).

## Hướng dẫn cài đặt và Chạy Server

1. **Cài đặt các gói phụ thuộc (Dependencies):**

   ```bash
   npm install
   ```

2. **Khởi động server:**
   Sử dụng lệnh dev để có thể tự động reload mỗi khi code thay đổi (dùng nodemon):

   ```bash
   npm run dev
   ```

   _(Hoặc chạy ở chế độ chuẩn bằng lệnh: `npm start`)_

   Chạy Unit Test dành cho tầng Service:

   ```bash
   npm test
   ```

Server nội bộ mặc định sẽ chạy tại địa chỉ: `http://localhost:3000`

---

## Danh sách API Endpoints

### 1. Lấy danh sách tất cả sinh viên

- **Method:** `GET`
- **Endpoint:** `/api/students`
- **Query Params (Optional):** `?sort=fullName`, `?sort=averageScore:asc`, `?sort=averageScore:desc`
- **Ví dụ Request (cURL):**
  ```bash
  curl http://localhost:3000/api/students
  ```
- **Response mẫu:**
  ```json
  {
    "students": [
      {
        "studentId": "B21DCCN001",
        "fullName": "Nguyen Van A",
        "dateOfBirth": "2003-01-01",
        "averageScore": 8.5,
        "className": "K64 CNTT-A"
      }
    ]
  }
  ```

### 2. Thêm mới sinh viên

- **Method:** `POST`
- **Endpoint:** `/api/students`
- **Ví dụ Request (cURL):**
  ```bash
  curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"studentId": "B21DCCN002", "fullName": "Tran B", "dateOfBirth": "2002-05-10", "averageScore": 9.2, "className": "K64 CNTT-B"}'
  ```
- **Response (201 Created):**
  ```json
  {
    "student": {
      "studentId": "B21DCCN002",
      "fullName": "Tran B",
      "dateOfBirth": "2002-05-10",
      "averageScore": 9.2,
      "className": "K64 CNTT-B"
    }
  }
  ```

### 3. Lấy thông tin 1 sinh viên

- **Method:** `GET`
- **Endpoint:** `/api/students/:studentId`
- **Ví dụ Request (cURL):**
  ```bash
  curl http://localhost:3000/api/students/B21DCCN001
  ```
- **Response mẫu:**
  ```json
  {
    "student": {
      "studentId": "B21DCCN001",
      "fullName": "Nguyen Van A",
      "dateOfBirth": "2003-01-01",
      "averageScore": 8.5,
      "className": "K64 CNTT-A"
    }
  }
  ```

### 4. Cập nhật sinh viên

- **Method:** `PUT`
- **Endpoint:** `/api/students/:studentId`
- **Lưu ý:** Body JSON có thể cung cấp một phần hoặc toàn bộ các trường để cập nhật.
- **Ví dụ Request (cURL):**
  ```bash
  curl -X PUT http://localhost:3000/api/students/B21DCCN001 \
  -H "Content-Type: application/json" \
  -d '{"averageScore": 9.5}'
  ```
- **Response (200 OK):**
  ```json
  {
    "student": {
      "studentId": "B21DCCN001",
      "fullName": "Nguyen Van A",
      "dateOfBirth": "2003-01-01",
      "averageScore": 9.5,
      "className": "K64 CNTT-A"
    }
  }
  ```

### 5. Xóa sinh viên

- **Method:** `DELETE`
- **Endpoint:** `/api/students/:studentId`
- **Ví dụ Request (cURL):**
  ```bash
  curl -X DELETE http://localhost:3000/api/students/B21DCCN001
  ```
- **Response:** (204 No Content) Xóa thành công, không trả về dữ liệu nội dung body.

### 6. Tìm kiếm sinh viên

- **Method:** `GET`
- **Endpoint:** `/api/students/search?q=keyword`
- **Ví dụ Request (cURL):**
  ```bash
  curl "http://localhost:3000/api/students/search?q=Nguyen"
  ```
- **Response mẫu:**
  ```json
  {
    "students": [
      {
        "studentId": "B21DCCN001",
        "fullName": "Nguyen Van A",
        "dateOfBirth": "2003-01-01",
        "averageScore": 9.5,
        "className": "K64 CNTT-A"
      }
    ]
  }
  ```

---

## Cấu trúc thư mục

```text
student-management-api/
├── src/
│   ├── controllers/      # Tầng Controller (Presentation Layer)
│   ├── middlewares/      # Nơi xử lý Error Handler
│   ├── repositories/     # Tầng tương tác Data (Data Access Layer - sinh JSON)
│   ├── routes/           # Định tuyến các Endpoint (Express Routes)
│   ├── services/         # Layer chứa Logic nghiệp vụ (Business Logic Layer)
│   └── utils/            # Thư viện ngoài, schema validator (Joi)
├── tests/                # Chứa file Test Jest của Service
├── app.js                # File Entry tạo App Express, kết nối Routes + Middleware
├── data.json             # File hệ thống tạo ra để lưu Data thay cho Database
└── package.json          # Quản lý script và Dependency
```
