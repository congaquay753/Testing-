# 🏢 Quản lý Trung tâm, Dự án & Fresher

Hệ thống quản lý thông tin trung tâm đào tạo, dự án và fresher được xây dựng bằng ReactJS với giao diện đẹp và responsive.

## 🚀 Tính năng chính

### 1. 📊 Dashboard - Tổng quan hệ thống
- **Thống kê tổng quan**: Hiển thị tổng trung tâm, dự án, fresher và trung tâm có fresher
- **Biểu đồ tròn**: Thống kê fresher theo trung tâm với Chart.js
- **Thống kê chi tiết**: Phân tích tỷ lệ fresher theo từng trung tâm
- **Thống kê theo lĩnh vực**: Phân tích trung tâm, dự án và fresher theo từng lĩnh vực
- **Thống kê trạng thái dự án**: Phân tích dự án theo trạng thái

### 2. 🎨 Giao diện hiện đại
- **Header**: Logo, tên hệ thống và menu người dùng với dropdown
- **Sidebar**: Navigation menu với thứ tự Dashboard → Trung tâm → Dự án → User
- **Footer**: Thông tin hệ thống và liên kết hữu ích
- **Responsive**: Tối ưu cho mọi thiết bị (desktop, tablet, mobile)

### 3. Quản lý trung tâm (CRUD)
- ✅ **Danh sách trung tâm**: Hiển thị tất cả trung tâm dưới dạng card đẹp mắt
- ➕ **Thêm mới trung tâm**: Form thêm trung tâm với validation
- ✏️ **Chỉnh sửa trung tâm**: Cập nhật thông tin trung tâm hiện có
- 🗑️ **Xóa trung tâm**: Xóa trung tâm với xác nhận (kiểm tra ràng buộc dự án)

### 4. Quản lý dự án (CRUD)
- ✅ **Danh sách dự án**: Hiển thị tất cả dự án với thông tin chi tiết
- ➕ **Thêm mới dự án**: Form thêm dự án với liên kết đến trung tâm
- ✏️ **Chỉnh sửa dự án**: Cập nhật thông tin dự án hiện có
- 🗑️ **Xóa dự án**: Xóa dự án với xác nhận

### 5. Quản lý Fresher (CRUD)
- ✅ **Danh sách fresher**: Hiển thị tất cả fresher với thông tin chi tiết
- ➕ **Thêm mới fresher**: Form thêm fresher với liên kết đến trung tâm
- ✏️ **Chỉnh sửa fresher**: Cập nhật thông tin fresher hiện có
- 🗑️ **Xóa fresher**: Xóa fresher với xác nhận

### 6. Thông tin trung tâm
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên trung tâm đào tạo
- 🎯 **Lĩnh vực**: Lĩnh vực hoạt động của trung tâm
- 📍 **Địa chỉ**: Địa chỉ chi tiết của trung tâm
- 📅 **Thời gian**: Thời gian tạo và cập nhật

### 7. Thông tin dự án
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên dự án
- 📝 **Mô tả**: Mô tả chi tiết về dự án
- 🏢 **ID trung tâm**: Liên kết đến trung tâm quản lý
- 📊 **Trạng thái**: Trạng thái dự án (Chưa bắt đầu, Đang thực hiện, Hoàn thành, Tạm dừng, Hủy bỏ)
- 📅 **Thời gian**: Thời gian tạo và cập nhật

### 8. Thông tin fresher
- 🆔 **ID**: Mã định danh duy nhất (tự động tạo)
- 🏷️ **Tên**: Tên fresher
- 📅 **Ngày sinh**: Ngày sinh (tùy chọn)
- **Giới tính**: Nam/Nữ/Khác
- 📞 **SDT**: Số điện thoại (bắt buộc)
- 📍 **Địa chỉ**: Địa chỉ (tùy chọn)
- 📝 **Mô tả**: Mô tả về fresher (tùy chọn)
- 🏢 **ID trung tâm**: Liên kết đến trung tâm (bắt buộc)

### 9. Tính năng bổ sung
- 🔍 **Tìm kiếm**: Tìm kiếm theo tên, lĩnh vực, địa chỉ (trung tâm) hoặc tên, mô tả (dự án) hoặc tên, SĐT, địa chỉ (fresher)
- 🎛️ **Lọc**: Lọc trung tâm theo lĩnh vực, lọc dự án theo trạng thái, lọc fresher theo giới tính
- 🏷️ **Sidebar Navigation**: Menu điều hướng với thứ tự Dashboard → Trung tâm → Dự án → User
- 🔗 **Liên kết dữ liệu**: Dự án và fresher liên kết với trung tâm, không thể xóa trung tâm có dự án hoặc fresher
- 💾 **Lưu trữ**: Dữ liệu được lưu trong localStorage
- 📱 **Responsive**: Giao diện tối ưu cho mọi thiết bị
- 🎭 **Fake Data**: Dữ liệu mẫu sẵn có khi khởi động lần đầu
- 📊 **Biểu đồ tương tác**: Biểu đồ tròn với tooltip và legend chi tiết
- 👤 **User Menu**: Dropdown menu với thông tin người dùng và các tùy chọn

## 🛠️ Công nghệ sử dụng

- **React 18** - Thư viện UI với Hooks (useState, useEffect)
- **Vite 4** - Build tool nhanh và hiện đại
- **Chart.js** - Thư viện vẽ biểu đồ mạnh mẽ
- **React-Chartjs-2** - Wrapper React cho Chart.js
- **CSS3** - Styling với gradient, animation, responsive design
- **LocalStorage** - Lưu trữ dữ liệu local
- **ES6+** - JavaScript hiện đại

## 📁 Cấu trúc project

```
src/
├── components/           # Các component tái sử dụng
│   ├── Header.jsx       # Header với logo và user menu
│   ├── Sidebar.jsx      # Sidebar navigation
│   ├── Footer.jsx       # Footer với thông tin hệ thống
│   ├── Dashboard.jsx    # Dashboard với biểu đồ và thống kê
│   ├── CenterCard.jsx   # Card hiển thị trung tâm
│   ├── ProjectCard.jsx  # Card hiển thị dự án
│   ├── FresherCard.jsx  # Card hiển thị fresher
│   ├── CenterForm.jsx   # Form thêm/sửa trung tâm
│   ├── ProjectForm.jsx  # Form thêm/sửa dự án
│   └── FresherForm.jsx  # Form thêm/sửa fresher
├── pages/               # Các page chính
│   ├── CentersPage.jsx  # Trang quản lý trung tâm
│   ├── ProjectsPage.jsx # Trang quản lý dự án
│   └── FreshersPage.jsx # Trang quản lý fresher
├── data/                # Dữ liệu mẫu
│   └── fakeData.js      # Fake data với 5 trung tâm, 10 dự án, 20 fresher
├── App.jsx              # Component chính với logic quản lý và layout
├── App.css              # Styles cho toàn bộ ứng dụng
├── index.css            # Global styles
└── main.jsx             # Entry point
```

## 📊 Fake Data

Hệ thống được cung cấp sẵn dữ liệu mẫu:

- **5 Trung tâm**: Công nghệ thông tin, Ngoại ngữ, Kinh doanh, Thiết kế, Marketing
- **10 Dự án**: Các dự án đa dạng với trạng thái khác nhau
- **20 Fresher**: Danh sách fresher với thông tin đầy đủ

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

### Giao diện chính
1. **Header**: Logo hệ thống, tên và menu người dùng
2. **Sidebar**: Menu điều hướng với 4 mục chính
3. **Main Content**: Nội dung chính của từng trang
4. **Footer**: Thông tin hệ thống và liên kết

### Sidebar Navigation
- **📊 Dashboard**: Trang tổng quan với thống kê và biểu đồ
- **🏢 Trung tâm**: Quản lý trung tâm đào tạo
- **📋 Dự án**: Quản lý dự án
- **👥 User**: Quản lý fresher

### Dashboard
1. **Mặc định**: Ứng dụng mở với tab Dashboard
2. **Thống kê tổng quan**: 4 card thống kê tổng quan
3. **Biểu đồ tròn**: Xem phân bố fresher theo trung tâm
4. **Thống kê chi tiết**: Xem tỷ lệ phần trăm và progress bar
5. **Thống kê bổ sung**: Xem thống kê theo lĩnh vực và trạng thái dự án

### Quản lý trung tâm
1. **Chuyển tab**: Click vào menu "🏢 Trung tâm" trong sidebar
2. **Thêm trung tâm**: Click nút **"+ Thêm trung tâm mới"**
3. **Chỉnh sửa**: Click nút **✏️** trên card trung tâm
4. **Xóa**: Click nút **🗑️** trên card trung tâm (kiểm tra ràng buộc)

### Quản lý dự án
1. **Chuyển tab**: Click vào menu "📋 Dự án" trong sidebar
2. **Thêm dự án**: Click nút **"+ Thêm dự án mới"**
   - Chọn trung tâm từ dropdown
   - Chọn trạng thái dự án
3. **Chỉnh sửa**: Click nút **✏️** trên card dự án
4. **Xóa**: Click nút **🗑️** trên card dự án

### Quản lý fresher
1. **Chuyển tab**: Click vào menu "👥 User" trong sidebar
2. **Thêm fresher**: Click nút **"+ Thêm fresher mới"**
   - Điền thông tin cá nhân
   - Chọn trung tâm từ dropdown
3. **Chỉnh sửa**: Click nút **✏️** trên card fresher
4. **Xóa**: Click nút **🗑️** trên card fresher

### User Menu (Header)
1. **Click avatar**: Mở dropdown menu người dùng
2. **Hồ sơ cá nhân**: Xem và chỉnh sửa thông tin cá nhân
3. **Cài đặt**: Cấu hình hệ thống
4. **Trợ giúp**: Hướng dẫn sử dụng
5. **Đăng xuất**: Thoát khỏi hệ thống

### Tìm kiếm và lọc
- **Tìm kiếm**: Nhập từ khóa vào ô tìm kiếm
- **Lọc trung tâm**: Chọn lĩnh vực từ dropdown
- **Lọc dự án**: Chọn trạng thái từ dropdown
- **Lọc fresher**: Chọn giới tính từ dropdown

## 🎨 Giao diện

- **Header**: Gradient đẹp mắt với logo, tên hệ thống và user menu
- **Sidebar**: Navigation menu với icon và số lượng items
- **Main Content**: Nội dung chính với header trang và controls
- **Dashboard**: Thống kê tổng quan với biểu đồ tròn tương tác
- **Controls**: Thanh tìm kiếm, lọc và nút thêm mới
- **Form Modal**: Form thêm/sửa với overlay đẹp mắt
- **Center/Project/Fresher Cards**: Card design với hover effect và shadow
- **Status Badges**: Hiển thị trạng thái dự án với màu sắc
- **Gender Icons**: Icon giới tính (👨👩👤) trên card fresher
- **Footer**: Thông tin hệ thống và liên kết hữu ích
- **Responsive**: Tự động điều chỉnh layout cho mobile và desktop

## 🔗 Liên kết dữ liệu

- **Dự án → Trung tâm**: Mỗi dự án phải thuộc về một trung tâm
- **Fresher → Trung tâm**: Mỗi fresher phải thuộc về một trung tâm
- **Ràng buộc xóa**: Không thể xóa trung tâm có dự án hoặc fresher đang liên kết
- **Dropdown liên kết**: Form hiển thị danh sách trung tâm có sẵn
- **Hiển thị tên**: Card hiển thị tên trung tâm thay vì ID

## 📱 Responsive Design

- **Desktop**: Layout đầy đủ với sidebar cố định, header và footer
- **Tablet**: Sidebar có thể ẩn/hiện, layout dọc cho nội dung
- **Mobile**: Sidebar ẩn mặc định, header compact, layout stack
- **Sidebar Toggle**: Nút hamburger để ẩn/hiện sidebar trên mobile

## 🚀 Performance

- Sử dụng React hooks (useState, useEffect) hiệu quả
- Lazy loading với localStorage
- CSS animations được tối ưu hóa
- Responsive images và icons
- Debounced search và filtering
- Component separation cho tái sử dụng
- Code splitting với pages riêng biệt
- Chart.js với tối ưu hóa render
- Sidebar toggle với CSS transform

## 🔒 Tính năng bảo mật

- Validation form input
- Xác nhận trước khi xóa
- Sanitize dữ liệu trước khi lưu
- Kiểm tra ràng buộc dữ liệu
- Bảo vệ dữ liệu liên kết
- User authentication UI (sẵn sàng tích hợp backend)

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**Tác giả**: [Tên của bạn]  
**Ngày tạo**: 2024  
**Phiên bản**: 5.0.0  
**Chức năng**: Quản lý trung tâm đào tạo, dự án và fresher (CRUD) với Header, Sidebar, Footer, Dashboard thống kê và fake data
