# 🏢 MS System - Hệ thống Quản lý Trung tâm, Dự án & Fresher

## 📋 Mô tả
MS System là một ứng dụng web quản lý toàn diện được xây dựng bằng ReactJS, cung cấp các chức năng quản lý trung tâm đào tạo, dự án và fresher với giao diện hiện đại và dễ sử dụng.

## ✨ Tính năng chính

### 🔐 **Hệ thống Xác thực**
- **Đăng nhập/Đăng xuất**: Hệ thống xác thực người dùng an toàn
- **Quản lý phiên làm việc**: Lưu trữ thông tin đăng nhập trong localStorage
- **Bảo mật**: Chỉ người dùng đã xác thực mới có thể truy cập hệ thống
- **Demo Credentials**: 
  - Username: `admin`
  - Password: `admin123`

### 📊 **Dashboard**
- **Thống kê tổng quan**: Hiển thị số lượng trung tâm, dự án, fresher
- **Biểu đồ tròn**: Thống kê fresher theo trung tâm
- **Phân tích dữ liệu**: Thống kê theo lĩnh vực và trạng thái dự án
- **Giao diện trực quan**: Sử dụng Chart.js để hiển thị dữ liệu

### 🏢 **Quản lý Trung tâm**
- **Danh sách trung tâm**: Hiển thị tất cả trung tâm với thông tin chi tiết
- **Thêm trung tâm mới**: Form nhập liệu với validation
- **Chỉnh sửa trung tâm**: Cập nhật thông tin trung tâm
- **Xóa trung tâm**: Xóa trung tâm (có kiểm tra ràng buộc)
- **Thông tin trung tâm**: ID, Tên, Lĩnh vực, Địa chỉ

### 📋 **Quản lý Dự án**
- **Danh sách dự án**: Hiển thị tất cả dự án với thông tin chi tiết
- **Thêm dự án mới**: Form nhập liệu với validation
- **Chỉnh sửa dự án**: Cập nhật thông tin dự án
- **Xóa dự án**: Xóa dự án
- **Thông tin dự án**: ID, Tên, Mô tả, ID trung tâm, Trạng thái dự án
- **Liên kết trung tâm**: Dự án phải được liên kết với một trung tâm

### 👥 **Quản lý Fresher**
- **Danh sách fresher**: Hiển thị tất cả fresher với thông tin chi tiết
- **Thêm fresher mới**: Form nhập liệu với validation
- **Chỉnh sửa fresher**: Cập nhật thông tin fresher
- **Xóa fresher**: Xóa fresher
- **Thông tin fresher**: ID, Tên, Ngày sinh, Giới tính, SĐT, Địa chỉ, Mô tả, ID trung tâm
- **Liên kết trung tâm**: Fresher phải được liên kết với một trung tâm

### 🔍 **Tìm kiếm & Lọc**
- **Tìm kiếm**: Tìm kiếm theo từ khóa trong tên, mô tả, địa chỉ
- **Lọc dữ liệu**: Lọc theo lĩnh vực (trung tâm), trạng thái (dự án), giới tính (fresher)
- **Kết quả tìm kiếm**: Hiển thị số lượng kết quả tìm kiếm

### 🎨 **Giao diện người dùng**
- **Header**: Logo, toggle sidebar, thông báo, menu người dùng
- **Sidebar**: Navigation menu với số lượng item
- **Footer**: Thông tin hệ thống và liên kết
- **Responsive**: Tương thích với mọi thiết bị
- **Modern Design**: Giao diện hiện đại với gradient và shadow

## 🛠️ Công nghệ sử dụng

- **Frontend**: ReactJS 18
- **Build Tool**: Vite 7
- **Styling**: CSS3 với Grid, Flexbox
- **Charts**: Chart.js + React-Chartjs-2
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: LocalStorage
- **Icons**: Emoji icons (không cần thư viện ngoài)

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js >= 20.19.0
- npm >= 10.8.0

### Cài đặt
```bash
# Clone repository
git clone <repository-url>
cd do_an

# Cài đặt dependencies
npm install

# Chạy ứng dụng
npm run dev
```

### Truy cập
- **Local**: http://localhost:5173/
- **Network**: Sử dụng `--host` để expose ra network

## 📱 Hướng dẫn sử dụng

### 1. **Đăng nhập hệ thống**
- Truy cập ứng dụng
- Sử dụng demo credentials:
  - Username: `admin`
  - Password: `admin123`
- Click "Đăng nhập"

### 2. **Sử dụng Dashboard**
- Xem tổng quan hệ thống
- Phân tích dữ liệu qua biểu đồ
- Thống kê theo từng trung tâm

### 3. **Quản lý Trung tâm**
- Xem danh sách trung tâm
- Thêm trung tâm mới
- Chỉnh sửa thông tin trung tâm
- Xóa trung tâm (nếu không có dự án/fresher liên quan)

### 4. **Quản lý Dự án**
- Xem danh sách dự án
- Thêm dự án mới (chọn trung tâm)
- Chỉnh sửa thông tin dự án
- Xóa dự án

### 5. **Quản lý Fresher**
- Xem danh sách fresher
- Thêm fresher mới (chọn trung tâm)
- Chỉnh sửa thông tin fresher
- Xóa fresher

### 6. **Tìm kiếm & Lọc**
- Sử dụng ô tìm kiếm để tìm kiếm theo từ khóa
- Sử dụng dropdown để lọc dữ liệu
- Xem kết quả tìm kiếm và lọc

### 7. **Đăng xuất**
- Click vào avatar người dùng
- Chọn "Đăng xuất" từ dropdown menu

## 🏗️ Cấu trúc dự án

```
src/
├── components/          # Các component UI
│   ├── Header.jsx      # Header với logo và user menu
│   ├── Sidebar.jsx     # Sidebar navigation
│   ├── Footer.jsx      # Footer
│   ├── Dashboard.jsx   # Dashboard với charts
│   ├── Login.jsx       # Form đăng nhập
│   ├── CenterCard.jsx  # Card hiển thị trung tâm
│   ├── ProjectCard.jsx # Card hiển thị dự án
│   └── FresherCard.jsx # Card hiển thị fresher
├── pages/              # Các trang chính
│   ├── CentersPage.jsx # Trang quản lý trung tâm
│   ├── ProjectsPage.jsx# Trang quản lý dự án
│   └── FreshersPage.jsx# Trang quản lý fresher
├── data/               # Dữ liệu mẫu
│   └── fakeData.js     # Fake data cho centers, projects, freshers
├── App.jsx             # Component chính
├── App.css             # Styles chính
└── index.css           # Global styles
```

## 📊 Dữ liệu mẫu

### Trung tâm (5 trung tâm)
- Các lĩnh vực: Công nghệ thông tin, Marketing, Kinh doanh, Thiết kế, Tài chính

### Dự án (10 dự án)
- Các trạng thái: Đang thực hiện, Hoàn thành, Tạm dừng, Hủy bỏ
- Liên kết với trung tâm

### Fresher (20 fresher)
- Giới tính: Nam, Nữ
- Liên kết với trung tâm
- Thông tin cá nhân đầy đủ

## 🔒 Bảo mật

- **Xác thực người dùng**: Hệ thống login/logout
- **Quản lý phiên**: Lưu trữ thông tin đăng nhập
- **Kiểm tra quyền**: Chỉ người dùng đã xác thực mới truy cập được
- **Validation**: Kiểm tra dữ liệu đầu vào

## 📱 Responsive Design

- **Desktop**: Layout đầy đủ với sidebar mở rộng
- **Tablet**: Layout điều chỉnh cho màn hình trung bình
- **Mobile**: Layout dọc với sidebar có thể thu gọn

## 🎯 Tính năng nổi bật

1. **Giao diện hiện đại**: Thiết kế Material Design với gradient và shadow
2. **Dashboard trực quan**: Biểu đồ và thống kê real-time
3. **Navigation thông minh**: Sidebar với số lượng item và active state
4. **Tìm kiếm nâng cao**: Tìm kiếm và lọc dữ liệu linh hoạt
5. **Responsive hoàn hảo**: Tương thích mọi thiết bị
6. **Data persistence**: Lưu trữ dữ liệu local
7. **User experience**: Loading states, error handling, smooth animations

## 🔄 Phiên bản

**Version 6.0.0** - Thêm hệ thống xác thực login/logout

### Changelog
- ✅ Thêm component Login với form đăng nhập đẹp mắt
- ✅ Cập nhật Header với user menu và nút logout
- ✅ Tích hợp hệ thống xác thực vào App.jsx
- ✅ Quản lý trạng thái đăng nhập với localStorage
- ✅ Bảo vệ các trang chỉ cho người dùng đã xác thực
- ✅ Demo credentials: admin/admin123
- ✅ Responsive design cho login và header
- ✅ Smooth animations và hover effects

## 📞 Hỗ trợ

Nếu có vấn đề hoặc cần hỗ trợ, vui lòng liên hệ:
- **Email**: support@mssystem.com
- **Documentation**: Xem README.md để biết thêm chi tiết

---

**MS System** - Hệ thống quản lý toàn diện cho trung tâm đào tạo 🚀
