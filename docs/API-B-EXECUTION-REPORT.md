# API-B — Kết quả thực thi (`POST /api/checkout`)

Target `POST /api/checkout` (Pool B — FR-08 + workflow FR-10); **46 AI + 6 HUMAN = 52 case** duy nhất. Source SUT giữ nguyên `85af3ba`. Run đầy đủ: `1796764056746-6168fe43`, fixture A/B độc lập cho từng case, mọi request gửi `X-Student-Id: 23120355`.

| Trạng thái | Số case |
|---|---|
| Pass | 16 |
| Fail | 23 |
| Inconclusive | 13 |
| Blocked | 0 |

- [HTML index](../evidence/api-b/runs/1796764056746-6168fe43/index.html) liên kết native Newman report và actual response trace cho từng case `B-001`–`B-052`.
- [Raw summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json) và [execution-results.json](../api-tests/API-B/execution-results.json) lưu scope, counts và chi tiết assertions. Không đếm support requests/assertions thành test cases.
- [Postman collection v2.1](../postman/API-B.postman_collection.json), [runner](../tools/run-api-b.mjs) và [log kiểm tương thích Postman CLI (`B-035`, exit 0, có `X-Student-Id: 23120355`)](../evidence/api-b/postman-cli-console.txt).

## Findings — 7 nhóm lỗi thật đã tái hiện (không cộng dồn biến thể)

| Bug ID | Mức độ | Case tái hiện | GitHub Issue | Tóm tắt lỗi |
|---|---|---|---|---|
| [API-B-001](../bugs/API-B-001-client-total-amount-trusted.md) | Critical (financial integrity) | B-004 (13 case) | [GitHub #3](https://github.com/vhthawng/software-testing-hw06/issues/3) | POST /api/checkout persists client-tampered total_amount instead of recalculating from cart |
| [API-B-002](../bugs/API-B-002-cart-not-cleared-after-checkout.md) | High (order/cart integrity) | B-001 (6 case) | [GitHub #4](https://github.com/vhthawng/software-testing-hw06/issues/4) | POST /api/checkout does not clear shopping cart after successful checkout (and allows duplicate concurrent orders) |
| [API-B-003](../bugs/API-B-003-admin-order-status-missing-role-check.md) | High (broken function-level authorization) | B-030 (1 case) | [GitHub #5](https://github.com/vhthawng/software-testing-hw06/issues/5) | PUT /api/admin/orders/:id/status lacks admin role check (regular user can change order status) |
| [API-B-004](../bugs/API-B-004-order-detail-idor-missing-ownership.md) | High (broken object-level authorization / IDOR) | B-029 (1 case) | [GitHub #6](https://github.com/vhthawng/software-testing-hw06/issues/6) | GET /api/orders/:id exposes any user order without authentication or ownership check (IDOR) |
| [API-B-005](../bugs/API-B-005-user-can-cancel-shipping-order.md) | Medium (order state machine violation) | B-039 (1 case) | [GitHub #7](https://github.com/vhthawng/software-testing-hw06/issues/7) | PUT /api/orders/:id/cancel allows regular user to cancel an order in shipping state |
| [API-B-006](../bugs/API-B-006-canceled-order-can-transition-to-delivered.md) | Medium (order state machine final-state violation) | B-041 (1 case) | [GitHub #8](https://github.com/vhthawng/software-testing-hw06/issues/8) | PUT /api/admin/orders/:id/status allows transitioning from final state canceled to delivered |
| [API-B-007](../bugs/API-B-007-cart-duplicate-item-not-merged.md) | Medium (cart logic violation, found by HUMAN extension B-047) | B-047 (1 case) | [GitHub #9](https://github.com/vhthawng/software-testing-hw06/issues/9) | POST /api/cart appends duplicate line item instead of incrementing quantity for same product |

### Phân tích nhanh các nhóm Pass & Inconclusive

- **16 Pass:** Toàn bộ 5 kiểm tra xác thực JWT (`B-023`–`B-027`, kể cả expired valid-signature token), mass-assignment trường thừa `user_id/status/role` (`B-028`), SQL behavioral check không làm ảnh hưởng dữ liệu B (`B-031`), chuỗi chuyển trạng thái hợp lệ FR-10 (`B-035`–`B-038`, `B-051`), từ chối chuyển ra khỏi `delivered` (`B-040`), từ chối nhảy cóc (`B-042`) và đi ngược trạng thái (`B-043`, `B-052`).
- **13 Inconclusive:** Các probe thiếu đặc tả (`B-013`–`B-018`, `B-020`, `B-021`, `B-032`, `B-044`, `B-045`, `B-046`, `B-048`) không giả mạo Pass. Riêng `B-048` (HUMAN) xác nhận thực tế đơn hàng lưu đúng địa chỉ checkout mà không ghi đè hồ sơ mặc định (giữ `Inconclusive` do `GAP-B-13` chưa chốt); `B-044` ghi nhận Admin `shipping → canceled` bị từ chối HTTP 400; `B-046` xác nhận thiếu JWT trả 401 đúng SEC-02 (giữ `Inconclusive` do thiếu response schema `GAP-B-01`).
- **Giá trị của 6 case HUMAN (`B-047`–`B-052`):** Phát hiện thêm trực tiếp **2 lỗ hổng mới** mà bộ AI ban đầu không bao phủ (`B-047` phát hiện `POST /api/cart` không gộp sản phẩm trùng theo FR-07 → `API-B-007`; `B-049` phát hiện concurrency tạo 2 đơn trùng từ 1 giỏ hàng), đồng thời kiểm chứng thêm `B-050` (empty cart A + giá của B), `B-051` (`TR-05-ADMIN`), `B-052` (`shipping→pending`) và `B-048` (địa chỉ checkout vs profile).

## Bằng chứng & giới hạn

- Credentials (JWT/password/secret) đã được redact trong toàn bộ public traces và native Newman HTML reports.
- Theo yêu cầu của sinh viên ở chặng này, không mở trình duyệt web để chụp ảnh PNG; mọi bằng chứng HTML report gốc, console log và JSON trace thực tế đều được lưu đầy đủ trong `evidence/api-b/runs/1796764056746-6168fe43/`. (Ảnh UI Postman Console gốc có `X-Student-Id` theo §11 vẫn cần thu riêng trước khi đóng gói nộp cuối bài.)
- Human verdicts lịch sử (**20 VALID / 0 INVALID / 26 INCOMPLETE**) được giữ nguyên độc lập với kết quả thực thi.
