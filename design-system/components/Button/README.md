# Button

Nút dạng pill; nút chính có một cạnh đậm bên dưới và lún xuống khi bấm, như một phím.

**Trong code:** `frontend/src/components/ui/button.tsx` (shadcn, Radix Slot). Các nút có chuyển động `ArrowButton`, `CreateButton`, `RotateButton` dùng chung kiểu này.

**Khi nào dùng biến thể nào**
- `primary`: hành động chính, mỗi màn hình một nút. Trong code tên là `default`.
- `outline`: hành động thứ hai, và nút trên mảng `hero`.
- `secondary`: hành động nhẹ trong thẻ, ví dụ "Lưu nháp".
- `ghost`: link điều hướng ở góc thẻ, ví dụ "Xem lịch sử".
- `destructive`: xoá hoặc khoá. Luôn mở hộp thoại xác nhận nói rõ sẽ mất gì.

**Người dùng component cung cấp:** nhãn bắt đầu bằng động từ, `size` (`sm` 32px, `md` 36px, `lg` 44px), `icon` hoặc `iconEnd`.

**Lưu ý**
- Trên mobile mọi nút cao ít nhất 44px.
- Đừng ghi đè `rounded-*` lên nút. Chỉ nút trong sidebar giữ góc riêng.
- Chữ trắng trên `primary` đạt 4.9:1.
