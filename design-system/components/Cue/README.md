# Cue

Cá voi đồng hành của RoleCue. Cột nước là giọng nói của Cue, nên cột nước mang cảm xúc: bong bóng chat ba chấm lấy từ logo, đài phun nước, ngôi sao, giọt nước, "zzz".

**Trong code:** `frontend/src/components/cue/cue.tsx` (`<Cue mood="hello" className="w-36" />`). Bản tĩnh nằm ở `assets/cue/*.svg`. Mã nguồn đang chờ đưa vào app, xem [`handoff/`](../../../handoff/README.md).

**Người dùng component cung cấp:** `mood`, và cỡ. Cue là hình trang trí nên bị ẩn khỏi trình đọc màn hình. Câu chữ bên cạnh phải tự nói đủ ý.

**Lưu ý**
- Mỗi màn một Cue, luôn đi cùng một câu ngắn. Không để Cue đứng một mình.
- Rộng từ 80px trở lên. Toast là chỗ duy nhất được nhỏ hơn (56px).
- `prefers-reduced-motion` thì Cue đứng yên.
- Chọn biểu cảm theo bảng trong [`mascot.md`](../../mascot.md).
