# RoleCue design system

Mở [`index.html`](./index.html) bằng trình duyệt để xem component và bảng màu ở cả ba theme. `tokens.css` và `index.html` được sinh ra bằng `node design-system/build.mjs`, nên chỉ sửa `tokens.json` và `components/`.

RoleCue giúp ứng viên luyện phỏng vấn kỹ thuật theo đúng mô tả công việc họ nhắm tới, và giúp nhà tuyển dụng sàng lọc bằng cùng một cách hỏi. Có ba không gian làm việc: **Ứng viên**, **Nhà tuyển dụng**, **Quản trị viên**. Giao diện có tiếng Anh và tiếng Việt.

**Tinh thần:** bình tĩnh và thân thiện, như một người bạn ngồi tập cùng trước buổi phỏng vấn thật. Người bạn đó là **Cue**, cá voi mascot của RoleCue, xem [`mascot.md`](./mascot.md). Màu chủ đạo là **xanh pastel**, chữ màu mực navy thay cho đen, hình khối tròn, nút bấm có cảm giác như phím.

Token giữ đúng tên biến shadcn mà frontend đang dùng (`background`, `primary`, `card`…), nên đổi giá trị trong `frontend/src/app/globals.css` là cả app đổi theo.

## Phần giữ nguyên

- **Landing và các trang công khai** (`/`, `/pricing`, `/terms`, `/privacy`) giữ nguyên bảng màu và font. Các trang này gắn `data-rolecue-theme="light"`, và bảng màu của chúng là theme `public` ở đây.
- **Sidebar** giữ nguyên bố cục, thứ tự mục và font. Màu thì đã đổi sang pastel từ bản 2.
- **Logo và icon ứng dụng** giữ nguyên. Xem mục **Logo**.
- **Thư viện:** shadcn/ui trên Radix, Tailwind v4, Lucide, Motion, Recharts, TanStack Query.

## Năm nguyên tắc

1. **Khung pastel, trang trắng, xanh đậm để bấm.** Sidebar là mảng pastel lớn nhất, trang bên cạnh màu trắng để nội dung sáng nhất. Trong trang, mảng pastel chỉ có `hero` và các ô `muted`. Màu đậm `primary` chỉ dành cho nút chính, mục đang chọn và thanh tiến độ. Chữ trắng không bao giờ nằm trên nền pastel.
2. **Một việc tiếp theo.** Mỗi màn hình có một nút `primary` và tối đa một mảng `hero`. Nếu đầu trang đã có nút `primary` thì nút trong mảng `hero` là nút trắng.
3. **Màu phải có nghĩa.** Mỗi chủ đề có một màu `tone-*` cố định trên mọi trang. Trạng thái dùng badge có icon và chữ. Không tô viền thẻ cho vui.
4. **Điểm của AI đi kèm bằng chứng.** Điểm luôn có "/ 100", phạm vi chấm và câu trả lời làm căn cứ. Điểm thấp không đổi sang màu đỏ.
5. **Vui ở ngoài, tĩnh trong phòng phỏng vấn.** Phòng phỏng vấn giữ giao diện tối riêng, không dùng ô icon pastel. Theme sáng dùng nền navy `rolecue-surface-dark` thay cho xám. Người dùng cần nhìn người phỏng vấn, không nhìn giao diện.

## Giọng văn

Xưng "bạn", câu ngắn, nói rõ việc cần làm. Nút bắt đầu bằng động từ.

| Chỗ dùng | Câu trong app |
| --- | --- |
| Mô tả trang | "Theo dõi tiến bộ luyện tập và các bước tiếp theo khi tìm việc." |
| Nút | "Bắt đầu phỏng vấn luyện tập", "Duyệt CV", "Nạp và đăng tin" |
| Trạng thái rỗng | "Bạn chưa có buổi luyện tập nào. Hãy bắt đầu để xem phản hồi tại đây." |
| Xong việc | "Bạn đã xử lý xong mọi việc" |
| Cue nói | "Chào mừng bạn quay lại!", "Ai cũng có lúc quên mà." |
| Lỗi | "Không thể tải đơn ứng tuyển của bạn." kèm nút "Thử lại" |
| Đang chờ | "Buổi phỏng vấn của bạn đang được đánh giá" |

- Câu hỏi, câu trả lời và nhận xét của AI luôn là tiếng Anh, kể cả khi giao diện là tiếng Việt.
- Không dùng emoji trong giao diện. Icon lấy từ Lucide.
- Mọi chữ hiển thị nằm trong cả hai bộ `en` và `vi` ở `frontend/src/lib/i18n/messages`.

## Màu

- **Nền và mực:** `background` gần như trắng, chỉ ngả xanh một chút. Thẻ `card` tách ra bằng một đường viền mảnh và bóng ánh xanh. Chữ dùng `foreground` (14.5:1), chữ phụ dùng `muted-foreground` (6.6:1).
- **Sidebar:** `sidebar` là mảng pastel. Nhóm đang mở nằm trên lớp trắng mờ `sidebar-accent`. Mục đang mở được khoét bằng màu `background`, chữ `brand-primary-ink`, icon trong ô tròn `sidebar-primary`. Chữ phụ trong sidebar là `#445a7e` (5.8:1).
- **Xanh RoleCue:** `primary` cho nút chính, chữ trắng đạt 4.9:1. `brand-deep` là cạnh dưới của nút và màu khi rê chuột. Khi xanh làm chữ hoặc link, dùng `brand-primary-ink`.
- **Mảng hero:** `hero` nối tiếp mảng xanh pastel của landing vào trong app. Chữ dùng `hero-foreground`, chữ phụ dùng `hero-muted`.
- **Màu theo chủ đề:** mỗi `tone-*` có một nền `-soft`. Dùng qua IconTile.

| Token | Chủ đề |
| --- | --- |
| `brand-secondary` | Luyện tập, phỏng vấn |
| `tone-lilac` | Hồ sơ vị trí, tin tuyển dụng |
| `tone-peach` | Đơn ứng tuyển, CV |
| `tone-mint` | Điểm số, tiến bộ |
| `tone-sun` | Coin, doanh thu |
| `tone-sky` | Tài khoản, người dùng |
| `tone-teal` | Avatar, phòng phỏng vấn |
| `tone-rose` | Việc cần chú ý |

- **Trạng thái:** tốt là `rolecue-status-on-ink` trên `rolecue-status-on-bg`. Lỗi và xoá là `destructive`.
- **Biểu đồ:** `chart-1` là kỳ hiện tại, đường nét đứt `muted-foreground` là kỳ trước. Từ hai chuỗi trở lên luôn có chú giải.
- **Theme:** `light` là bản mới. `dark` giữ nền xám đậm cũ, sidebar xanh navy, thêm bảng màu chủ đề và nút phím bấm. `public` là bảng màu gốc cho landing.

## Chữ

- **Baloo 2** cho tiêu đề và con số lớn: tròn, đậm, đủ dấu tiếng Việt. **Albert Sans** cho mọi chữ còn lại, giống landing và sidebar.
- Tiêu đề dùng `line-height` 1.25 để dấu chồng như Ỗ, Ẩ, Ữ không chạm dòng trên. Chỉ con số mới được dùng `line-height` 1.
- Mỗi trang một `page-title`. Tiêu đề thẻ dùng `card-title`. Đừng siết `letter-spacing` với Baloo 2.
- Số trong bảng và thẻ dùng `tabular-nums` để các cột thẳng hàng.

## Hình khối và chiều sâu

- **Nút, badge, tab, chip** luôn là pill (`radius-full`).
- **Nút chính** có `pop-shadow`: một cạnh đặc 3px màu `brand-deep`. Khi bấm, nút lún xuống 2px và cạnh biến mất.
- **Thẻ** dùng `radius-2xl`, thẻ dashboard dùng `radius-3xl`. Tách lớp bằng `card-shadow` ánh xanh, không bằng viền xám.
- **Ô nhập** dùng `radius-lg`, nền trắng, cao `control-input`.
- Khoảng cách theo bước 4px. Khe giữa các thẻ là `space-4`, padding thẻ dashboard là `space-6`.
- Trong một thẻ, chia phần bằng đường kẻ hoặc khoảng trống. Không lồng thẻ nổi vào thẻ nổi.

## Icon

**Lucide**, nét 2, cỡ 20px trong IconTile và 16px trong nút. Nút chỉ có icon phải có `aria-label` và tooltip. Coin dùng `CoinIcon` có sẵn trong app.

## Chuyển động

- Rê chuột và bấm: 150 đến 250ms, đường cong `cubic-bezier(0.22, 1, 0.36, 1)`.
- Cue thở, chớp mắt, vẫy đuôi rất chậm. Trong toast, Cue nhô lên trong 0,7 giây.
- Thẻ dashboard hiện dần khi tải trang, mỗi thẻ cách nhau 50ms. Số đếm lên một lần.
- Khi bật `prefers-reduced-motion`: hiện thẳng trạng thái cuối, nút không lún.

## Bố cục màn hình

- **Khung chung:** sidebar pastel nổi bên trái, mục đang mở khoét liền sang trang trắng, thanh đầu trang có đường dẫn, số coin và ngôn ngữ. Nội dung rộng tối đa 1280px và luôn lấp hết bề ngang khung, để tiêu đề và thẻ thẳng một mép trái.
- **Đầu trang:** trang mục lớn có IconTile cỡ `xl` mang icon của sidebar và màu chủ đề. Trang chi tiết có link quay lại thay cho ô icon. Sau đó là tiêu đề, trạng thái và ngày, một câu mô tả, nút ở bên phải. Không đặt nhãn nhỏ phía trên tiêu đề, không kẻ đường dưới tiêu đề.
- **Trang chi tiết:** cột chính và cột phụ 320 đến 336px cho thông tin nhanh, trạng thái và quyết định. Trên điện thoại cột phụ xuống dưới, trừ tin tuyển dụng, vì nút ứng tuyển nằm ở đó.
- **Trong một thẻ:** con số nằm trên ô nền `muted` không viền. Hàng đang chọn dùng nền `accent`. Hàng tiêu đề của bảng dùng nền `muted`.
- **Thông báo trong trang:** một mảng màu nhạt không viền, có icon và chữ.
- **Dashboard ứng viên:** tiêu đề và nút "Bắt đầu phỏng vấn luyện tập", thẻ Tiến bộ luyện tập với `score`, mảng `hero` Bước tiếp theo, rồi các thẻ hoạt động, cần cải thiện, hồ sơ vị trí, đơn ứng tuyển.
- **Dashboard nhà tuyển dụng và quản trị:** một hàng StatCard, biểu đồ hoạt động, thẻ Cần chú ý ở cột phải.
- **Danh sách:** số lượng và bộ lọc phía trên, DataTable, phân trang phía dưới.
- **Báo cáo:** ScoreCard ở đầu, sau đó từng câu hỏi với câu trả lời, nhận xét và cách chấm.

Ảnh của mọi màn hình nằm ở [`screens/index.html`](../screens/index.html), danh sách ở [`SCREEN-INVENTORY.md`](../SCREEN-INVENTORY.md).

## Component

Mười ba component chạy trực tiếp ở mục Components (`window.RoleCue`, React 18, CSS chỉ dùng token): Cue, Toast, SidebarNav, Button, HeroCard, StatCard, ScoreCard, IconTile, StatusBadge, SegmentedTabs, Field, DataTable, EmptyState. Đây là bản viết tay theo component shadcn trong repo, để xem và để công cụ thiết kế dùng. Khi viết code cho app, dùng component thật ở `frontend/src/components/ui`. README của từng component ghi đường dẫn.

## Chưa đồng bộ

- Các component shadcn khác (accordion, alert, checkbox, command, dialog, dropdown-menu, popover, radio-group, sheet, switch, tooltip…) đã theo token mới trong code, nhưng chưa có preview ở đây.
- Màu nhãn và chủ đề do người dùng tự chọn trong ngân hàng câu hỏi vẫn là bảng màu riêng, để các lựa chọn khác hẳn nhau.
- Bản code đang ở nhánh `feature/pastel-ui-cue-mascot` của repo app, chưa vào `main`. Xem [`handoff/`](../handoff/README.md).
- Phòng phỏng vấn giữ giao diện cũ và được thiết kế riêng.
