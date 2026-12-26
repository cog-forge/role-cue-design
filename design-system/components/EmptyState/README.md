# EmptyState

Lời mời làm việc đầu tiên, khi một danh sách chưa có gì.

**Trong code:** `frontend/src/components/ui/empty-state.tsx`. Trạng thái lỗi dùng `error-state.tsx` với icon `tone-rose` và nút "Thử lại".

**Người dùng component cung cấp:** `title`, `description` một câu, `action`.

**Cue hay icon?**
- Trạng thái rỗng là **cả trang** (`variant` `default` hoặc `card`): dùng Cue. Chưa có gì thì `hello`, tìm không thấy thì `think`, hàng chờ đã xử lý hết thì `happy`.
- Trạng thái rỗng nằm **trong một thẻ hay một bảng** (`plain`, `dashed`): dùng icon của mục đó. Một màn chỉ có một Cue.

**Lưu ý**
- Tiêu đề nói đúng thứ còn thiếu: "Chưa có đơn ứng tuyển", không nói "Không có dữ liệu".
- Không tìm thấy kết quả thì nút là "Xóa tìm kiếm" hoặc "Đặt lại bộ lọc".
