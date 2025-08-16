# ✨ Todo App

Ứng dụng quản lý công việc hiệu quả được xây dựng bằng ReactJS với giao diện đẹp và responsive.

## 🚀 Tính năng

- ✅ Thêm, chỉnh sửa, xóa công việc
- 🔄 Đánh dấu hoàn thành/không hoàn thành
- 🔍 Lọc công việc theo trạng thái (Tất cả, Đang làm, Hoàn thành)
- 🗑️ Xóa tất cả công việc đã hoàn thành
- 💾 Lưu trữ dữ liệu trong localStorage
- 📱 Giao diện responsive cho mobile và desktop
- 🎨 Thiết kế hiện đại với gradient và animation

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện UI
- **Vite** - Build tool nhanh
- **CSS3** - Styling với gradient, animation, responsive design
- **LocalStorage** - Lưu trữ dữ liệu local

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

1. **Thêm công việc**: Nhập tên công việc vào ô input và nhấn nút "+"
2. **Đánh dấu hoàn thành**: Click vào checkbox bên trái mỗi công việc
3. **Chỉnh sửa**: Click vào nút ✏️ để chỉnh sửa tên công việc
4. **Xóa**: Click vào nút 🗑️ để xóa công việc
5. **Lọc**: Sử dụng các nút filter để xem công việc theo trạng thái
6. **Xóa hoàn thành**: Click "Xóa hoàn thành" để xóa tất cả công việc đã hoàn thành

## 🎨 Giao diện

- **Header**: Gradient đẹp mắt với tiêu đề và mô tả
- **Form**: Input field với nút thêm có animation hover
- **Filters**: Các nút filter với trạng thái active rõ ràng
- **Todo items**: Card design với hover effect và shadow
- **Stats**: Hiển thị thống kê tổng quan ở cuối trang
- **Responsive**: Tự động điều chỉnh layout cho mobile và desktop

## 🔧 Cấu trúc project

```
src/
├── App.jsx          # Component chính
├── App.css          # Styles cho ứng dụng
├── index.css        # Global styles
└── main.jsx         # Entry point
```

## 📱 Responsive Design

- **Desktop**: Layout ngang với sidebar và main content
- **Tablet**: Layout dọc với các element được sắp xếp lại
- **Mobile**: Stack layout với full-width elements

## 🚀 Performance

- Sử dụng React hooks (useState, useEffect) hiệu quả
- Lazy loading với localStorage
- CSS animations được tối ưu hóa
- Responsive images và icons

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**Tác giả**: [Tên của bạn]  
**Ngày tạo**: 2024  
**Phiên bản**: 1.0.0
