# State Transition Testing — API-C (`PUT /api/products/:id`)

Sản phẩm không có state machine nhiều trạng thái như đơn hàng FR-10; do đó áp dụng State Transition ở mức **chuỗi trạng thái dữ liệu và vòng đời CRUD** (có căn cứ, không dựng máy trạng thái giả):

| Sequence ID | Chuỗi thao tác | Phân loại | Oracle / TC |
|---|---|---|---|
| `ST-SEQ-1` | `v0 → PUT(v1) → GET(=v1) → PUT(v2) → GET(=v2)` + kiểm control | VALID | `OR-C-UPDATE-OK` / C-038 |
| `ST-SEQ-2` | `v0 → PUT(invalid price=-1) [reject, giữ v0] → PUT(v1) [lưu v1]` | INVALID + RECOVERY | `OR-C-INPUT-REJECT` + `OR-C-UPDATE-OK` / C-039 |
| `ST-SEQ-3` | `v0 → PUT(v1) → PUT(v1)` (lặp lại idempotent) | VALID | `OR-C-UPDATE-OK` / C-040 |
| `ST-DEL-PUT` | `create → DELETE(:id) → PUT(:id)` (không hồi sinh, control giữ nguyên) | UNSPECIFIED status / INVARIANT | `OR-C-ISOLATION` + `OR-OBS` / C-041 |
