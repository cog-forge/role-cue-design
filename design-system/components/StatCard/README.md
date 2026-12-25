# StatCard

Một con số chính, mức thay đổi so với kỳ trước, và ô icon cho biết số đó nói về chủ đề nào.

**Trong code:** `frontend/src/features/recruiter/dashboard/components/kpi-card.tsx`; dashboard quản trị dùng cùng bố cục trong `overview-body.tsx`.

**Người dùng component cung cấp:** `label`, `value` đã định dạng theo ngôn ngữ, `icon`, `tone` lấy từ `subjectTone`, và nếu có kỳ trước thì `direction`, `change`, `comparison`.

**Lưu ý**
- `value` là `null` thì hiện dấu gạch ngang, không hiện 0.
- Tăng hay giảm luôn có mũi tên và chữ, không chỉ đổi màu.
- Không thêm viền màu ở đầu thẻ. Bản cũ chọn màu viền bằng cách băm tên thẻ, nên màu không mang nghĩa.
