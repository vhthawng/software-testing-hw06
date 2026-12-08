# API-C — Phân tích PUT /api/products/:id

Pool C, FR-15 Product Update (cùng phân quyền FR-12 và SEC-02/03/04/05). Target duy nhất là `PUT /api/products/:id` (chốt ở Giai đoạn 0, không gộp cả CRUD thành nhiều API). Các API login, categories, GET/POST/DELETE products chỉ là operation phụ trợ setup/oracle/cleanup.

| Nhánh `analysis_only` | Trạng thái | Tóm tắt |
|---|---|---|
| [Domain/BVA](analysis/domain.md) | SELECTED | `name` (0/1/255/256, missing/null, whitespace/Unicode), `price` biên mở `> 0` (-1/0/1, âm, missing/null/NaN, decimal/string), `category_id` (tồn tại/không tồn tại/0/missing/null), probes `description/imageUrl/path :id` |
| [Decision Table](analysis/decision-table.md) | SELECTED | Bảng 16 tổ hợp `JWT × Admin × InputValid × Exists`, rút gọn có chứng minh thành 4 nhóm chính |
| [State Transition](analysis/state-transition.md) | SELECTED | Chuỗi trạng thái dữ liệu `v0→v1→v2`, phục hồi sau lỗi, lặp idempotent và `create→DELETE→PUT` |
| [Security](analysis/security.md) | SELECTED | JWT 5 biến thể (`SEC-02`), Admin role guard (`FR-12/SEC-03`), body `id` override (`FR-15`), SQL behavioral (`SEC-05`), HTML/XSS boundary (`SEC-04`) |
| [Response Schema](analysis/response-schema.md) | SELECTED | Thiếu response contract (`GAP-C-01`); giữ nghĩa vụ `UNKNOWN` + probe đối chiếu kiểu `price` giữa ID chẵn và ID lẻ |

Nghĩa vụ ban đầu (41 mục) lưu tại [obligations-initial.json](obligations-initial.json) và [snapshot phân tích](snapshots/analysis-stage.json); sau AI self-review có 43 nghĩa vụ tại [obligations-current.json](obligations-current.json). **Chưa thực thi API và chưa có human verdict.**
