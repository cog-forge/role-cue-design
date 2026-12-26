# Toast

Báo một việc vừa xong hoặc chưa xong. Cue thò đầu qua mép trên với nét mặt của tin nhắn.

**Trong code:** `gooeyToast` từ `@/components/ui/goey-toaster` (`.success`, `.error`, `.info`, `.warning`), bọc ngoài thư viện `goey-toast`. Cue, màu và thanh thời gian nằm trong `globals.css`.

**Người dùng component cung cấp:** tiêu đề ngắn nói việc gì vừa xảy ra, `description` đúng một câu thân thiện bên dưới. Nếu chỉ đưa một câu, toaster tự thêm phần còn lại: thành công thì thêm "Xong rồi, bạn làm tiếp nhé!", lỗi thì đưa câu đó xuống dưới một tiêu đề ngắn.

**Thanh thời gian:** dày 6px, bo tròn, rút dần trong 5 giây và dừng khi rê chuột vào.

| Loại | Cue |
| --- | --- |
| `success` | `happy` |
| `error` | `sad` |
| `info`, `warning` | `wow` |

**Lưu ý**
- Ví dụ chuẩn: "Đăng nhập thành công" / "Mừng bạn quay lại. Mình luyện tiếp nhé!"
- Nền theo theme (`popover`), không còn nền đen.
- Lỗi của một ô nhập nằm ngay dưới ô đó, không dùng toast.
