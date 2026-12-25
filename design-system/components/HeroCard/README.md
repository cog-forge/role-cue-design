# HeroCard

Thẻ xanh pastel nói cho người dùng biết việc cần làm tiếp theo.

**Trong code:** `frontend/src/features/dashboard/components/next-step-card.tsx`, là `DashboardCard` với `tone="hero"`.

**Khi nào dùng:** một thẻ ở đầu dashboard, hoặc thẻ hồ sơ vị trí đầu tiên ở trang Phỏng vấn. Mỗi màn hình tối đa một mảng `hero`.

**Người dùng component cung cấp:** `heading`, `title` (tên vị trí thật), `description` một câu, `chip` trạng thái, `deadline` nếu có, `action` với `{label, onClick}`.

**Lưu ý**
- Chữ phụ trên mảng này dùng `hero-muted` (6.3:1), không dùng `muted-foreground`.
- Nút trong thẻ là `outline` trắng, vì nút `primary` của trang nằm ở đầu trang.
- Không đặt thêm hình trang trí. Khoảng trống xanh là chủ ý.
