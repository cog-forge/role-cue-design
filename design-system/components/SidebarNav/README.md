# SidebarNav

Thanh điều hướng pastel. Mục đang mở được khoét ra bằng màu của trang, nên thanh trái mở thẳng sang nội dung bạn đang xem.

**Trong code:** `frontend/src/components/layout/workspace-sidebar-navigation.tsx`, phần khoét là class `sidebar-notch` trong `globals.css`. Bố cục, thứ tự mục, nhóm đóng mở, ô tìm kiếm và thẻ tài khoản giữ nguyên bản cũ.

**Người dùng component cung cấp:** `label`, `items` (`value`, `label`, `icon`), mục đang mở.

**Lưu ý**
- Phần khoét phải cùng màu với `background`. Đổi nền trang thì phần khoét tự đổi theo.
- Phần khoét chạy tới mép ngoài của thanh, hai góc bo ngược 18px nối nó với trang.
- Thanh không có viền và không có bóng.
- Thu gọn còn 72px thì bỏ phần khoét, chỉ còn icon tròn màu `primary`.
