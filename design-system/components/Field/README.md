# Field

Nhãn, ô nhập và một dòng gợi ý hoặc lỗi.

**Trong code:** `frontend/src/components/ui/field.tsx` với `input.tsx`, `textarea.tsx`, `select.tsx`. Form dùng React Hook Form và Zod.

**Người dùng component cung cấp:** `id`, `label`, và `hint` hoặc `error`.

**Lưu ý**
- Ô nhập có nền `card` trắng, để nổi trên nền trang xanh nhạt.
- Lỗi thay chỗ gợi ý, nên form không bị giật.
- Lỗi nói cách sửa: "Nhập số từ 1 đến 100.", không nói "Giá trị không hợp lệ".
