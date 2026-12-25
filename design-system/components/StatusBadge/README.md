# StatusBadge

Badge cho biết một đơn, một buổi phỏng vấn hay một tin tuyển dụng đang ở bước nào.

**Trong code:** `frontend/src/components/ui/badge.tsx` cùng các file `*-status.tsx` của từng tính năng.

**Người dùng component cung cấp:** `kind` và nhãn dịch sẵn.

| `kind` | Dùng cho |
| --- | --- |
| `waiting` | Đang chờ người khác xử lý |
| `action` | Người dùng cần làm gì đó |
| `info` | Đang diễn ra, đã ghi nhận |
| `positive` | Hoàn tất, đã duyệt |
| `negative` | Từ chối, thất bại |
| `neutral` | Bản nháp, một phần |

**Lưu ý**
- Luôn có icon và chữ. Người không phân biệt được màu vẫn đọc được.
- Trạng thái do tài khoản tự cấu hình (ngân hàng câu hỏi) lấy tên và màu từ `useBankOptions()`, không dùng bảng này.
