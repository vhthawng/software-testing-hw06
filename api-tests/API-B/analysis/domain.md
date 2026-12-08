# Domain Testing & BVA — API-B (`POST /api/checkout`)

## 1. Biến đầu vào, context và quy tắc

| Biến / Context | Vị trí | Kiểu & Ràng buộc từ đặc tả | Nguồn |
|---|---|---|---|
| `Authorization` | Header | `Bearer <JWT>` hợp lệ của user đã đăng nhập | SRS FR-08, FR-02, SEC-02; API §4 |
| Trạng thái giỏ hàng (`cart`) | Server context | Tập item `(id, price, quantity)` tạo `cartTotal = SUM(price × quantity)`; xóa sau checkout thành công | SRS FR-07, FR-08; API §4.1–4.2 |
| `total_amount` | Body JSON | Giá trị do client gửi; backend KHÔNG được chấp nhận làm nguồn quyết định mà phải tự tính lại từ giỏ | SRS FR-08; API §4.3 |
| `shipping_address` | Body JSON | Chuỗi mẫu `"123 Le Loi, TP.HCM"`; chưa có ràng buộc bắt buộc/độ dài/kiểu (`GAP-B-04`) | API §4.3 |

**Observable postconditions (không đưa vào bảng input):** đơn hàng mới thuộc actor A với `total_amount == cartTotal`, `status == pending`, và `GET /api/cart` rỗng sau checkout thành công.

## 2. Phân vùng SPEC và biên phụ thuộc (3-point cho tiền tệ)

Theo `domain-testing/references/boundary-rules.md §7`, `total_amount` so với `cartTotal` là **biên phụ thuộc dữ liệu nền**. Vì liên quan trực tiếp đến tiền, áp dụng **3-point** với bước thăm dò phương pháp `1 ₫` (phù hợp đơn vị tiền nguyên trong SRS):

| ID | Biến / Quan hệ | Lớp / Điểm biên | Giá trị cụ thể | Validity | Oracle / Nguồn | TC |
|---|---|---|---|---|---|---|
| `C-CART-1` | Giỏ hàng | 1 sản phẩm, qty=1 | `P1 × 1` | VALID | `OR-B-CHECKOUT-OK` (FR-08) | B-001 |
| `C-CART-2` | Giỏ hàng | 1 sản phẩm, qty>1 | `P1 × 2` | VALID | `OR-B-CHECKOUT-OK` (FR-08) | B-002 |
| `C-CART-3` | Giỏ hàng | Nhiều sản phẩm | `P1×1 + P2×2` | VALID | `OR-B-CHECKOUT-OK` (FR-08) | B-003 |
| `BP-TOTAL-ON` | `total_amount == cartTotal` | On-point | `cartTotal` | VALID | `OR-B-CHECKOUT-OK` (FR-08) | B-001 |
| `BP-TOTAL-BELOW` | `total_amount < cartTotal` | Lower off-point | `cartTotal - 1` | INVALID | `OR-B-SERVER-TOTAL` (FR-08) | B-004 |
| `BP-TOTAL-ABOVE` | `total_amount > cartTotal` | Upper off-point | `cartTotal + 1` | INVALID | `OR-B-SERVER-TOTAL` (FR-08) | B-005 |
| `BP-TOTAL-ZERO` | `total_amount == 0` | Cực trị 0 | `0` | INVALID | `OR-B-SERVER-TOTAL` (FR-08) | B-006 |
| `C-TOTAL-NEG` | `total_amount < 0` | Số âm | `-1000` | INVALID | `OR-B-SERVER-TOTAL` (FR-08) | B-007 |
| `C-TOTAL-LOW` | `0 < total_amount << cartTotal` | In-point giảm sâu | `1` | INVALID | `OR-B-SERVER-TOTAL` (FR-08) | B-008 |

## 3. Nhóm ứng viên RISK (`RP-*`, không tính vào SPEC coverage)

- `RP-TOTAL-GAP` (`GAP-B-05`, `R-B-05`): thiếu `total_amount` (B-009), `null` (B-010), chuỗi `"1000"` (B-011), số thập phân lẻ `cartTotal - 0.5` (B-012) — quan sát accept/reject + kiểm tra bất biến FR-08 nếu đơn được tạo.
- `RP-ADDR-GAP` (`GAP-B-04`, `R-B-05`): `shipping_address` rỗng (B-013), khoảng trắng (B-014), `null` (B-015), thiếu (B-016), số nguyên (B-017), dài 300 ký tự có dấu (B-018), body `{}` (B-019) — `OBSERVATION`.
- `RP-EMPTY-CART` (`GAP-B-02`, `R-B-03`): giỏ trống với `total_amount = 0` (B-020) — `OBSERVATION`.
- `RP-CART-PRICE` (`GAP-B-08`, `R-B-04`): nạp `price = 1` qua `POST /api/cart` cho sản phẩm có giá catalog lớn (B-021) — `OBSERVATION`.
