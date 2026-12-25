# IconTile

Ô vuông pastel đặt icon Lucide, đứng cạnh tiêu đề thẻ hoặc nhãn chỉ số.

**Trong code:** `frontend/src/components/ui/icon-tile.tsx`. Màu theo chủ đề khai báo ở `frontend/src/lib/tone.ts` (`subjectTone`).

| Tone | Chủ đề |
| --- | --- |
| `brand` | Luyện tập, phỏng vấn |
| `lilac` | Hồ sơ vị trí, tin tuyển dụng |
| `peach` | Đơn ứng tuyển, CV |
| `mint` | Điểm số, tiến bộ |
| `sun` | Coin, doanh thu |
| `sky` | Tài khoản, người dùng |
| `teal` | Avatar, phòng phỏng vấn |
| `rose` | Việc cần chú ý |
| `hero` | Ô trắng khi nằm trên mảng `hero` |

**Lưu ý**
- Tone nói về chủ đề, không nói về trạng thái. Trạng thái dùng StatusBadge.
- Tên chủ đề luôn nằm cạnh ô, vì các màu gần nhau về độ sáng.
- Cỡ: `sm` 32px, `md` 40px (mặc định), `lg` 48px, `xl` 56px cho trạng thái rỗng.
