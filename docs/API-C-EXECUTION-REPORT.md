# API-C — Kết quả thực thi (`PUT /api/products/:id`)

Target `PUT /api/products/:id` (Pool C — FR-15 + FR-12); **45 AI (44 gốc + tách `C-024B`) + 6 HUMAN = 51 case** duy nhất. Source SUT giữ nguyên `85af3ba`. Run đầy đủ: `1796765725143-60ee21fb`, fixture `target`/`control` độc lập cho từng case, mọi request gửi `X-Student-Id: 23120355`.

| Trạng thái | Số case |
|---|---|
| Pass | 9 |
| Fail | 28 |
| Inconclusive | 14 |
| Blocked | 0 |

- [HTML index](../evidence/api-c/runs/1796765725143-60ee21fb/index.html) liên kết native Newman report và actual response trace cho từng case `C-001`–`C-050`.
- [Raw summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json) và [execution-results.json](../api-tests/API-C/execution-results.json).
- [Postman collection v2.1](../postman/API-C.postman_collection.json), [runner](../tools/run-api-c.mjs) và [log kiểm tương thích Postman CLI (`C-001`, exit 0, có `X-Student-Id: 23120355`)](../evidence/api-c/postman-cli-console.txt).

## Findings — 6 nhóm lỗi thật đã tái hiện (không cộng dồn biến thể)

| Bug ID | Mức độ | Case tái hiện | GitHub Issue | Tóm tắt lỗi |
|---|---|---|---|---|
| [API-C-001](../bugs/API-C-001-missing-auth-and-admin-role-check.md) | Critical (broken authentication & function-level authorization) | C-029 (8 case) | [GitHub #10](https://github.com/vhthawng/software-testing-hw06/issues/10) | PUT /api/products/:id lacks JWT authentication and admin role authorization (anyone can modify products) |
| [API-C-002](../bugs/API-C-002-null-price-crashes-backend-server.md) | Critical (denial of service / unhandled server crash) | C-016 (3 case) | [GitHub #11](https://github.com/vhthawng/software-testing-hw06/issues/11) | PUT /api/products/:id stores NULL for missing/null price and crashes Node.js backend on GET /api/products/:id (even ID) |
| [API-C-003](../bugs/API-C-003-invalid-price-accepted.md) | High (business validation / financial integrity) | C-011 (5 case) | [GitHub #12](https://github.com/vhthawng/software-testing-hw06/issues/12) | PUT /api/products/:id accepts zero, negative, and non-numeric price values |
| [API-C-004](../bugs/API-C-004-invalid-name-accepted.md) | Medium (input validation violation) | C-004 (4 case) | [GitHub #13](https://github.com/vhthawng/software-testing-hw06/issues/13) | PUT /api/products/:id accepts empty, null, missing, and >255-character product names |
| [API-C-005](../bugs/API-C-005-invalid-category-id-accepted.md) | Medium (referential integrity violation) | C-020 (7 case) | [GitHub #14](https://github.com/vhthawng/software-testing-hw06/issues/14) | PUT /api/products/:id accepts non-existent, deleted, zero, negative, null, and non-numeric category_id |
| [API-C-006](../bugs/API-C-006-get-product-price-type-inconsistency.md) | Medium (API response type inconsistency) | C-044 (1 case) | [GitHub #15](https://github.com/vhthawng/software-testing-hw06/issues/15) | GET /api/products/:id returns price as string for even product IDs and number for odd product IDs |

### Phân tích nhanh các nhóm Pass & Inconclusive

- **9 Pass:** Cập nhật hợp lệ nominal & biên (`C-001`, `C-002`, `C-003`, `C-014`, HUMAN `C-050`), bảo toàn `target.id` & `control` khi body chứa `id=control.id` (`C-035`), SQL behavioral không hỏng `control` (`C-036`), chuỗi cập nhật liên tiếp `v0→v1→v2` (`C-038`), và lặp PUT idempotent (`C-040`). Lưu ý mọi case hợp lệ đều chứng minh `control` product không bị thay đổi (FR-15).
- **14 Inconclusive:** Các probe thiếu spec (`C-006`, `C-009`, `C-010`, `C-015`, `C-019`, `C-024`, `C-024B`, `C-025`, `C-026`, `C-027`, `C-028`, `C-037`, `C-041`, `C-042`), giữ trung thực không giả mạo Pass. Trong đó `C-010` (255 Unicode), `C-015` (0.01), `C-019` (`"150000"`), `C-025` (partial 3 trường bắt buộc), `C-027`/`C-028`/`C-041` (không tạo mới hay hồi sinh sản phẩm) đều đạt các assertion phụ nhưng giữ `Inconclusive` vì spec gap còn mở.
- **Giá trị của Human Audit & 6 case HUMAN (`C-045`–`C-050`):** Phản hồi của SV trực tiếp bổ sung assertion nhất quán kiểu ở `C-044` giúp phát hiện bug **`API-C-006`** (ID chẵn trả `price` kiểu string), `C-047` tái hiện trực tiếp crash server **`API-C-002`** qua body rỗng `{}`, `C-048` chứng minh danh mục đã xóa vẫn bị gán cho sản phẩm (**`API-C-005`**), và `C-050` xác nhận cập nhật độc lập chỉ riêng `price` giữ nguyên 4 trường còn lại.

## Bằng chứng & giới hạn

- Credentials đã redact toàn bộ; không mở trình duyệt web chụp PNG theo yêu cầu SV. Human verdicts lịch sử (**27 VALID / 0 INVALID / 17 INCOMPLETE**) giữ nguyên độc lập với kết quả thực thi.
