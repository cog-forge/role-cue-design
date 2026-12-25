# Toast

Báo một việc vừa xong hoặc chưa xong. Cue thò đầu qua mép trên với nét mặt của tin nhắn.

**Trong code:** vẫn là `goey-toast` (`gooeyToast.success`, `.error`, `.info`, `.warning`). Cue được gắn bằng CSS trong `globals.css`, nên các chỗ gọi toast không phải sửa.

**Người dùng component cung cấp:** tiêu đề nói việc gì vừa xảy ra, `description` một câu nói điều đó nghĩa là gì hoặc làm gì tiếp.

| Loại | Cue |
| --- | --- |
| `success` | `happy` |
| `error` | `sad` |
| `info`, `warning` | `wow` |

**Lưu ý**
- Luôn có câu thứ hai.
- Nền theo theme (`popover`), không còn nền đen.
- Lỗi của một ô nhập nằm ngay dưới ô đó, không dùng toast.
