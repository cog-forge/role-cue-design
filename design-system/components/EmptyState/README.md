# EmptyState

Lời mời làm việc đầu tiên, khi một danh sách chưa có gì.

**Trong code:** `frontend/src/components/ui/empty-state.tsx`. Trạng thái lỗi dùng `error-state.tsx` với icon `tone-rose` và nút "Thử lại".

**Người dùng component cung cấp:** `icon` trùng với icon của mục đó, `title`, `description` một câu, `action`.

**Lưu ý**
- Tiêu đề nói đúng thứ còn thiếu: "Chưa có đơn ứng tuyển", không nói "Không có dữ liệu".
- Trong một thẻ sẵn có thì bỏ viền đứt (`variant="plain"`).
- Không tìm thấy kết quả thì nút là "Xóa tìm kiếm" hoặc "Đặt lại bộ lọc".
