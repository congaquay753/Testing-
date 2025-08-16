# 🏢 Quản lý Trung tâm

Hệ thống quản lý thông tin trung tâm đào tạo được xây dựng bằng ReactJS với giao diện đẹp và responsive.

## 🚀 Tính năng chính

### 1. Quản lý trung tâm (CRUD)
- ✅ **Danh sách trung tâm**: Hiển thị tất cả trung tâm dưới dạng card đẹp mắt
- ➕ **Thêm mới trung tâm**: Form thêm trung tâm với validation
- ✏️ **Chỉnh sửa trung tâm**: Cập nhật thông tin trung tâm hiện có
- 🗑️ **Xóa trung tâm**: Xóa trung tâm với xác nhận

### 2. Thông tin trung tâm
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên trung tâm đào tạo
- 🎯 **Lĩnh vực**: Lĩnh vực hoạt động của trung tâm
- 📍 **Địa chỉ**: Địa chỉ chi tiết của trung tâm
- 📅 **Thời gian**: Thời gian tạo và cập nhật

### 3. Tính năng bổ sung
- 🔍 **Tìm kiếm**: Tìm kiếm theo tên, lĩnh vực, địa chỉ
- 🎛️ **Lọc**: Lọc theo lĩnh vực hoạt động
- 💾 **Lưu trữ**: Dữ liệu được lưu trong localStorage
- 📱 **Responsive**: Giao diện tối ưu cho mọi thiết bị

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện UI với Hooks
- **Vite 4** - Build tool nhanh và hiện đại
- **CSS3** - Styling với gradient, animation, responsive design
- **LocalStorage** - Lưu trữ dữ liệu local
- **ES6+** - JavaScript hiện đại

## 📦 Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd do_an
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy ứng dụng:
```bash
npm run dev
```

4. Mở trình duyệt và truy cập: `http://localhost:5173`

## 🏗️ Build production

```bash
npm run build
```

## 📱 Cách sử dụng

### Thêm trung tâm mới
1. Click nút **"+ Thêm trung tâm mới"**
2. Điền đầy đủ thông tin:
   - Tên trung tâm (bắt buộc)
   - Lĩnh vực hoạt động (bắt buộc)
   - Địa chỉ (bắt buộc)
3. Click **"Thêm mới"**

### Chỉnh sửa trung tâm
1. Click nút **✏️** trên card trung tâm cần sửa
2. Thay đổi thông tin trong form
3. Click **"Cập nhật"**

### Xóa trung tâm
1. Click nút **🗑️** trên card trung tâm cần xóa
2. Xác nhận xóa trong hộp thoại

### Tìm kiếm và lọc
- **Tìm kiếm**: Nhập từ khóa vào ô tìm kiếm
- **Lọc**: Chọn lĩnh vực từ dropdown để lọc kết quả

## 🎨 Giao diện

- **Header**: Gradient đẹp mắt với tiêu đề và mô tả
- **Controls**: Thanh tìm kiếm, lọc và nút thêm mới
- **Form Modal**: Form thêm/sửa trung tâm với overlay đẹp mắt
- **Center Cards**: Card design với hover effect và shadow
- **Statistics**: Hiển thị thống kê tổng quan ở cuối trang
- **Responsive**: Tự động điều chỉnh layout cho mobile và desktop

## 🔧 Cấu trúc project

```
src/
├── App.jsx          # Component chính với logic quản lý
├── App.css          # Styles cho toàn bộ ứng dụng
├── index.css        # Global styles
└── main.jsx         # Entry point
```

### Components chính:
- **App**: Component chính quản lý state và logic
- **CenterForm**: Form thêm/sửa trung tâm
- **CenterCard**: Card hiển thị thông tin trung tâm

## 📱 Responsive Design

- **Desktop**: Layout grid với nhiều cột
- **Tablet**: Layout dọc với các element được sắp xếp lại
- **Mobile**: Stack layout với full-width elements

## 🚀 Performance

- Sử dụng React hooks (useState, useEffect) hiệu quả
- Lazy loading với localStorage
- CSS animations được tối ưu hóa
- Responsive images và icons
- Debounced search và filtering

## 🔒 Tính năng bảo mật

- Validation form input
- Xác nhận trước khi xóa
- Sanitize dữ liệu trước khi lưu

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**Tác giả**: [Tên của bạn]  
**Ngày tạo**: 2024  
**Phiên bản**: 1.0.0  
**Chức năng**: Quản lý trung tâm đào tạo (CRUD)
