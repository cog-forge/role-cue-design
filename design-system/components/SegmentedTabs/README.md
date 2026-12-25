# SegmentedTabs

Bộ chuyển ngắn từ hai đến năm mục, đổi cách xem trong cùng một thẻ hoặc danh sách.

**Trong code:** `frontend/src/components/ui/tabs.tsx` và `sliding-tabs.tsx` với `variant="pill"`.

**Người dùng component cung cấp:** `label` cho trình đọc màn hình, `tabs` gồm `{value, label}`, và `value` với `onChange` nếu muốn tự giữ trạng thái.

**Lưu ý**
- Phím mũi tên trái và phải chuyển mục.
- Chuyển giữa các trang con (Tổng quan, Câu hỏi, Tiêu chí) thì dùng `variant="line"`, có gạch chân `brand-primary` dày 3px.
