# ScoreCard

Điểm tổng của một buổi phỏng vấn trong mảng `hero`, cạnh điểm từng tiêu chí.

**Trong code:** `frontend/src/features/report/components/report-scoring.tsx`. Bản cũ là một ô đen.

**Người dùng component cung cấp:** `score` thang 100, `outcome` (Đầy đủ, Một phần, Chưa có điểm tổng), `note` về phạm vi chấm, `metrics` gồm `{name, score}`.

**Lưu ý**
- Điểm luôn có hai chữ số thập phân và "/ 100", giống backend trả về.
- Khi điểm bị giữ lại, `score` là `null`: hiện dấu gạch ngang và lý do, không hiện 0.
- Màu thanh tiến độ không đổi theo điểm cao hay thấp. Điểm do AI chấm nên giao diện không phán xét thay.
