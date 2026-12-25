# DataTable

Bảng danh sách trên một thẻ trắng, đầu bảng `muted`.

**Trong code:** `frontend/src/components/data-table/` (`DataPanel`, `PanelTable`, `PanelPagination`, `DataTable`).

**Người dùng component cung cấp:** `label`, `columns` gồm `{id, header, cell, numeric}`, và `rows`.

**Lưu ý**
- Cột số canh phải và dùng `tabular-nums`.
- Hành động trên hàng là nút có icon, chữ và màu: xanh để sửa, đỏ để xoá.
- Đang tải thì hiện khung cùng kích thước. Bảng rỗng dùng EmptyState.
