# Cue, mascot của RoleCue

![Cue chào](./assets/cue/hello.svg)

Cue là một con cá voi nhỏ ngồi tập phỏng vấn cùng bạn. Tên lấy từ chữ "Cue" trong RoleCue. Cột nước là giọng nói của Cue, và cột nước đó chính là **bong bóng chat ba chấm trong logo**.

Bu của Band-Up nói bằng tai, Cue nói bằng cột nước. Hai con vẽ cùng một kiểu: viền mực đậm, hình khối tròn, má hồng. Người dùng nhìn là biết hai sản phẩm một nhà.

## Tính cách

- Bình tĩnh, tò mò, luôn đứng về phía bạn.
- Nói một câu ngắn, xưng "mình", gọi "bạn".
- Mừng khi bạn tiến bộ so với chính bạn. Không so bạn với người khác, không chấm điểm, không giục.

## Biểu cảm

| | `mood` | Cột nước | Dùng khi | Trong app |
| --- | --- | --- | --- | --- |
| <img src="./assets/cue/hello.svg" width="72" alt=""> | `hello` | Bong bóng chat | Chào, mời làm việc đầu tiên | Đăng nhập, thiết lập tài khoản, thẻ Bước tiếp theo, trang chưa có dữ liệu, đơn được mời phỏng vấn |
| <img src="./assets/cue/happy.svg" width="72" alt=""> | `happy` | Đài phun nước | Một việc vừa xong | Toast thành công, hàng chờ duyệt đã hết, nhà tuyển dụng đã xử lý xong mọi việc |
| <img src="./assets/cue/cheer.svg" width="72" alt=""> | `cheer` | Đài phun nước, pháo giấy | Ăn mừng | Báo cáo chấm đủ và có điểm cao hơn các lần trước, đơn được nhận, đăng ký |
| <img src="./assets/cue/proud.svg" width="72" alt=""> | `proud` | Ngôi sao | Khen một chủ đề đã vững | Để dành cho lộ trình học, chưa gắn vào màn nào |
| <img src="./assets/cue/think.svg" width="72" alt=""> | `think` | Bong bóng chat, mắt nhìn lên | Đang tìm, hoặc tìm không thấy | Không có kết quả tìm kiếm, trang 404, quên mật khẩu |
| <img src="./assets/cue/wow.svg" width="72" alt=""> | `wow` | Dấu chấm than | Có điều cần để ý ngay | Lời mời còn dưới 24 giờ, xác thực hai bước, toast nhắc nhở |
| <img src="./assets/cue/sad.svg" width="72" alt=""> | `sad` | Giọt nước | Một việc chưa xong | Toast lỗi |
| <img src="./assets/cue/sleep.svg" width="72" alt=""> | `sleep` | "zzz" | Lâu rồi chưa luyện | Thẻ Bước tiếp theo khi đã bảy ngày không luyện |
| <img src="./assets/cue/listen.svg" width="72" alt=""> | `listen` | Không có, đeo tai nghe | Sẵn sàng nghe | Kiểm tra micro |
| <img src="./assets/cue/note.svg" width="72" alt=""> | `note` | Bong bóng có dòng chữ, cầm bút | Đang viết báo cáo | Chờ chấm bài |

## Quy tắc

1. **Mỗi màn một Cue.** Toast không tính, vì toast tự biến mất.
2. **Luôn đi cùng một câu.** Cue là hình trang trí, bị ẩn khỏi trình đọc màn hình. Câu bên cạnh phải tự đủ ý.
3. **Rộng từ 80px trở lên.** Toast là ngoại lệ duy nhất (56px).
4. **Đứng trên nền trắng, `hero` hoặc `popover`.** Không đặt trên ảnh hay nền màu khác.
5. **Cue không nhìn khi bạn gõ mật khẩu.** Ở màn đăng nhập, Cue nhắm mắt lúc ô mật khẩu đang được chọn.

## Cue không có mặt ở

- **Phòng phỏng vấn.** Ở đó chỉ có bạn và người phỏng vấn.
- **Điểm chưa tăng, buổi bỏ dở, đơn bị từ chối.** Người dùng cần đọc cho rõ, không cần một con vật.
- **Bảng và biểu mẫu** của nhà tuyển dụng và quản trị viên. Ở đó Cue chỉ hiện trong toast và trang trống.
- **Lỗi tải dữ liệu trong trang.** Dùng `ErrorState` với icon và nút "Thử lại".
- **Landing và các trang công khai.** Phần đó giữ nguyên.

## Vẽ

- Khung 264 × 256. Viền mực `#182846` dày 9, đầu nét tròn.
- Thân `#a8d2fb`, vây và đuôi `#5d9fe6`, bong bóng `#3671c5`, bụng `#eef7ff`, má `#f6a6bd`, sao `#fbd060`.
- Màu của Cue không đổi theo theme.
- Cử động: thở 3,6 giây, chớp mắt 4,6 giây, vẫy đuôi 4,2 giây, vẫy vây khi chào. Bật `prefers-reduced-motion` thì đứng yên.

## Đừng

- Đổi màu, bỏ viền, lật ngang hoặc xoay Cue.
- Cho Cue mặc đồ theo mùa hay cầm thêm đồ vật.
- Dùng Cue thay logo, icon ứng dụng hoặc ảnh đại diện.
- Để Cue nói lời của AI chấm điểm. Nhận xét là của hệ thống, Cue chỉ đồng hành.
