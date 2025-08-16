# 🏢 Quản lý Trung tâm & Dự án

Hệ thống quản lý thông tin trung tâm đào tạo và dự án được xây dựng bằng ReactJS với giao diện đẹp và responsive.

## 🚀 Tính năng chính

### 1. Quản lý trung tâm (CRUD)
- ✅ **Danh sách trung tâm**: Hiển thị tất cả trung tâm dưới dạng card đẹp mắt
- ➕ **Thêm mới trung tâm**: Form thêm trung tâm với validation
- ✏️ **Chỉnh sửa trung tâm**: Cập nhật thông tin trung tâm hiện có
- 🗑️ **Xóa trung tâm**: Xóa trung tâm với xác nhận (kiểm tra ràng buộc dự án)

### 2. Quản lý dự án (CRUD)
- ✅ **Danh sách dự án**: Hiển thị tất cả dự án với thông tin chi tiết
- ➕ **Thêm mới dự án**: Form thêm dự án với liên kết đến trung tâm
- ✏️ **Chỉnh sửa dự án**: Cập nhật thông tin dự án hiện có
- 🗑️ **Xóa dự án**: Xóa dự án với xác nhận

### 3. Thông tin trung tâm
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên trung tâm đào tạo
- 🎯 **Lĩnh vực**: Lĩnh vực hoạt động của trung tâm
- 📍 **Địa chỉ**: Địa chỉ chi tiết của trung tâm
- 📅 **Thời gian**: Thời gian tạo và cập nhật

### 4. Thông tin dự án
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên dự án
- 📝 **Mô tả**: Mô tả chi tiết về dự án
- 🏢 **ID trung tâm**: Liên kết đến trung tâm quản lý
- 📊 **Trạng thái**: Trạng thái dự án (Chưa bắt đầu, Đang thực hiện, Hoàn thành, Tạm dừng, Hủy bỏ)
- 📅 **Thời gian**: Thời gian tạo và cập nhật

### 5. Tính năng bổ sung
- 🔍 **Tìm kiếm**: Tìm kiếm theo tên, lĩnh vực, địa chỉ (trung tâm) hoặc tên, mô tả (dự án)
- 🎛️ **Lọc**: Lọc trung tâm theo lĩnh vực, lọc dự án theo trạng thái
- 🏷️ **Tab Navigation**: Chuyển đổi giữa quản lý trung tâm và dự án
- 🔗 **Liên kết dữ liệu**: Dự án liên kết với trung tâm, không thể xóa trung tâm có dự án
- 💾 **Lưu trữ**: Dữ liệu được lưu trong localStorage
- 📱 **Responsive**: Giao diện tối ưu cho mọi thiết bị

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện UI với Hooks (useState, useEffect)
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

### Quản lý trung tâm
1. **Chuyển tab**: Click vào tab "🏢 Trung tâm"
2. **Thêm trung tâm**: Click nút **"+ Thêm trung tâm mới"**
3. **Chỉnh sửa**: Click nút **✏️** trên card trung tâm
4. **Xóa**: Click nút **🗑️** trên card trung tâm (kiểm tra ràng buộc)

### Quản lý dự án
1. **Chuyển tab**: Click vào tab "📋 Dự án"
2. **Thêm dự án**: Click nút **"+ Thêm dự án mới"**
   - Chọn trung tâm từ dropdown
   - Chọn trạng thái dự án
3. **Chỉnh sửa**: Click nút **✏️** trên card dự án
4. **Xóa**: Click nút **🗑️** trên card dự án

### Tìm kiếm và lọc
- **Tìm kiếm**: Nhập từ khóa vào ô tìm kiếm
- **Lọc trung tâm**: Chọn lĩnh vực từ dropdown
- **Lọc dự án**: Chọn trạng thái từ dropdown

## 🎨 Giao diện

- **Header**: Gradient đẹp mắt với tiêu đề và mô tả
- **Tab Navigation**: Chuyển đổi giữa quản lý trung tâm và dự án
- **Controls**: Thanh tìm kiếm, lọc và nút thêm mới
- **Form Modal**: Form thêm/sửa với overlay đẹp mắt
- **Center/Project Cards**: Card design với hover effect và shadow
- **Status Badges**: Hiển thị trạng thái dự án với màu sắc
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
- **ProjectForm**: Form thêm/sửa dự án
- **CenterCard**: Card hiển thị thông tin trung tâm
- **ProjectCard**: Card hiển thị thông tin dự án
- **CentersList**: Danh sách trung tâm
- **ProjectsList**: Danh sách dự án

## 🔗 Liên kết dữ liệu

- **Dự án → Trung tâm**: Mỗi dự án phải thuộc về một trung tâm
- **Ràng buộc xóa**: Không thể xóa trung tâm có dự án đang liên kết
- **Dropdown liên kết**: Form dự án hiển thị danh sách trung tâm có sẵn
- **Hiển thị tên**: Card dự án hiển thị tên trung tâm thay vì ID

## 📱 Responsive Design

- **Desktop**: Layout grid với nhiều cột
- **Tablet**: Layout dọc với các element được sắp xếp lại
- **Mobile**: Stack layout với full-width elements
- **Tab Navigation**: Responsive cho mọi kích thước màn hình

## 🚀 Performance

- Sử dụng React hooks (useState, useEffect) hiệu quả
- Lazy loading với localStorage
- CSS animations được tối ưu hóa
- Responsive images và icons
- Debounced search và filtering
- Component separation cho tái sử dụng

## 🔒 Tính năng bảo mật

- Validation form input
- Xác nhận trước khi xóa
- Sanitize dữ liệu trước khi lưu
- Kiểm tra ràng buộc dữ liệu
- Bảo vệ dữ liệu liên kết

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**Tác giả**: [Tên của bạn]  
**Ngày tạo**: 2024  
**Phiên bản**: 2.0.0  
**Chức năng**: Quản lý trung tâm đào tạo và dự án (CRUD) với liên kết dữ liệu
