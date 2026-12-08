# AI Self-Review Report — API-C (`PUT /api/products/:id`)

- **Run ID:** `HW06-API-C-design-v1` | **Số vòng sửa:** 1 / 2 | **Completion:** `PARTIAL` (còn 9 gaps mở).
- **Validator (`tools/validate-generator-design.mjs`):** Initial (41 cases) `0 errors`; Revised (44 cases, đối chiếu `previous = initial`) **`0 errors`**.

| Finding ID | Nhóm | Đối tượng | Phát hiện | Hành động đã sửa | Trạng thái |
|---|---|---|---|---|---|
| `F-C-01` | Domain / Path Coverage | `C-010`, `C-028` | Bản đầu thiếu probe Unicode 255 ký tự cho `name` và probe path `:id` không phải số (`"abc"`). | Bổ sung `C-010` và `C-028` kèm bất biến giữ nguyên `control` product. | RESOLVED |
| `F-C-02` | Security / Oracle | `C-043`, `sec:sql_parameterized_proof` | Bản đầu chưa tách nghĩa vụ `UNKNOWN` cho chứng minh nội bộ `SEC-05` và `C-043` mới chỉ quan sát schema mà chưa kiểm tra từ chối 4xx theo `SEC-02`. | Bổ sung `sec:sql_parameterized_proof` (`UNKNOWN`) và thêm assertion `OR-C-AUTH-DENY` cho `C-043`. | RESOLVED |
| `F-C-03` | State / CRUD Lifecycle | `C-041`, `st:update_after_delete` | Bản đầu chưa xét tình huống cập nhật sản phẩm đã bị xóa (`create→DELETE→PUT`). | Bổ sung `C-041` kiểm tra sản phẩm đã xóa không hồi sinh và không đổi `control`. | RESOLVED |
