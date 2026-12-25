# SidebarNav

Thanh điều hướng nhạt đứng cạnh trang trắng. Mắt thấy tên trang trước, tên nhóm sau, và chỉ mục đang mở có màu.

**Trong code:** `frontend/src/components/layout/workspace-sidebar-navigation.tsx`, màu nằm ở `[data-slot="workspace-sidebar"]` trong `globals.css`. Thứ tự mục, nhóm đóng mở, ô tìm kiếm và thẻ tài khoản giữ nguyên.

**Người dùng component cung cấp:** `label`, `items` (`value`, `label`, `icon`, `group`), mục đang mở.

**Lưu ý**
- Tên nhóm chỉ để gập mở, nên không có nền, không có icon và nhỏ hơn tên trang.
- Chỉ một mục có nền pastel (`sidebar-current`). Đừng thêm nền cho nhóm.
- Thanh không có viền và không có bóng.
- Thu gọn còn 72px thì ẩn tên nhóm, mục đang mở vẫn là viên pastel đó.
