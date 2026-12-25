# Logo

![Logo RoleCue](../brand/rolecue-cue.png)

Logo giữ nguyên bản đang dùng: hai người đối thoại qua màn hình, bong bóng chat và chữ RoleCue uốn cong, tông xanh dương đậm đến xanh trời.

## Cách dùng trong app

| Chỗ | Cỡ | Ghi chú |
| --- | --- | --- |
| Sidebar mở | 40px | Kèm chữ "RoleCue" bằng Albert Sans đậm |
| Sidebar thu gọn | 32px | Chỉ có logo |
| Header landing | Theo bản gốc | Kèm chữ "RoleCue" |
| Tab trình duyệt | `/rolecue-cue.png` | Khai báo trong `frontend/src/app/layout.tsx` |

Trong code luôn dùng component `RoleCueMark` (`frontend/src/components/brand/rolecue-mark.tsx`), không gọi thẳng file ảnh.

## Nền

- Nền sáng (`card`, `background`, `hero`): dùng được trực tiếp.
- Nền tối: phần chữ "Role" màu xanh đậm bị chìm. Đặt logo trong một ô `card` trắng khi cần đọc rõ chữ.

## Đừng

- Đổi màu, thêm bóng, kéo méo hoặc xoay logo.
- Gõ lại chữ trong logo bằng Baloo 2.
- Phóng ảnh PNG quá 200px. File gốc chỉ có 200 × 200px, cần file vector nếu muốn in hoặc dùng cỡ lớn.
