# Test Cases — API-B (`POST /api/checkout`)

Tổng số test case hiện tại: **52** (**46 AI** + **6 HUMAN**; `READY`: 32, `NEEDS_CLARIFICATION`: 20, `BLOCKED`: 0). Human audit 46 case AI: **20 VALID, 0 INVALID, 26 INCOMPLETE**. Tất cả đều ở trạng thái `Not Run`.

## Bảng tổng hợp

| ID | Tiêu đề | Basis | Kỹ thuật | Validity | Readiness | Origin | Human Verdict | Execution |
|---|---|---|---|---|---|---|---|---|
| [B-001](#b-001) | Checkout nominal hợp lệ: 1 sản phẩm (qty=1), total_amount khớp cartTotal | SPEC | domain, decision-table, state-transition | VALID | READY | AI | VALID | Not Run |
| [B-002](#b-002) | Checkout hợp lệ với 1 sản phẩm số lượng nhiều (qty=2) | SPEC+RISK | domain | VALID | READY | AI | VALID | Not Run |
| [B-003](#b-003) | Checkout hợp lệ với nhiều sản phẩm khác nhau (P1 qty=1 + P2 qty=2) | SPEC+RISK | domain | VALID | READY | AI | VALID | Not Run |
| [B-004](#b-004) | Biên phụ thuộc sát dưới: client gửi total_amount = cartTotal - 1 | SPEC+RISK | domain, decision-table | INVALID | READY | AI | VALID | Not Run |
| [B-005](#b-005) | Biên phụ thuộc sát trên: client gửi total_amount = cartTotal + 1 | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [B-006](#b-006) | Biên cực trị 0: client gửi total_amount = 0 khi giỏ có sản phẩm | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [B-007](#b-007) | Client gửi total_amount âm (-1000) khi giỏ có sản phẩm | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [B-008](#b-008) | Client giả mạo giảm sâu total_amount = 1 khi giỏ có sản phẩm | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [B-009](#b-009) | Probe: thiếu trường total_amount trong body checkout | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-010](#b-010) | Probe: total_amount = null trong body checkout | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-011](#b-011) | Probe: total_amount sai kiểu (chuỗi "1000") trong body checkout | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-012](#b-012) | Probe: total_amount số thập phân lẻ (cartTotal - 0.5) | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-013](#b-013) | Probe: shipping_address chuỗi rỗng "" | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-014](#b-014) | Probe: shipping_address chỉ gồm khoảng trắng "   " | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-015](#b-015) | Probe: shipping_address = null | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-016](#b-016) | Probe: thiếu trường shipping_address | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-017](#b-017) | Probe: shipping_address sai kiểu (số nguyên 12345) | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-018](#b-018) | Probe: shipping_address chuỗi dài 300 ký tự có dấu tiếng Việt | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-019](#b-019) | Probe: body JSON rỗng {} | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-020](#b-020) | Probe: Checkout khi giỏ hàng trống (0 sản phẩm) và total_amount = 0 | SPEC+RISK | domain, decision-table | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-021](#b-021) | Probe: Giả mạo đơn giá price=1 lúc thêm vào giỏ (POST /api/cart) rồi checkout | RISK | domain, security | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-022](#b-022) | DT-R4: Giỏ hàng rỗng nhưng client gửi total_amount = 200000 | SPEC+RISK | decision-table, domain | INVALID | READY | AI | VALID | Not Run |
| [B-023](#b-023) | Thiếu Authorization header khi gọi POST /api/checkout | SPEC+RISK | security, decision-table | INVALID | READY | AI | VALID | Not Run |
| [B-024](#b-024) | Authorization header sai định dạng (Bearer rỗng / không phải JWT) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [B-025](#b-025) | JWT bị sửa chữ ký (giữ nguyên payload của A) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [B-026](#b-026) | JWT bị sửa claim user id sang B (không ký lại hợp lệ) | SPEC+RISK | security | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-027](#b-027) | JWT đã hết hạn nhưng đúng chữ ký (fixture offline) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [B-028](#b-028) | Mass-assignment: gửi thêm user_id=B, status="delivered", role="admin" trong POST /api/checkout | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [B-029](#b-029) | Ownership isolation: Checkout của A không ảnh hưởng giỏ B; B không xem/hủy được đơn của A | SPEC+RISK | security | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-030](#b-030) | Phân quyền Admin (SEC-03): User thường gọi PUT /api/admin/orders/:id/status để xác nhận đơn | SPEC+RISK | security, state-transition | INVALID | READY | AI | VALID | Not Run |
| [B-031](#b-031) | SQL literal trong shipping_address (kiểm tra tác động hành vi an toàn, không chứng minh SEC-05 nội bộ) | SPEC+RISK | security | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-032](#b-032) | Probe: Chuỗi HTML/script trong shipping_address (ranh giới API vs UI SEC-04/FR-18) | RISK | security | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-033](#b-033) | Chuỗi 2 lần checkout độc lập liên tiếp (xóa giỏ → nạp lại → tạo đơn thứ 2) | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [B-034](#b-034) | Probe: Gửi lặp POST /api/checkout ngay sau khi giỏ vừa được xóa (không nạp lại) | SPEC+RISK | state-transition | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-035](#b-035) | FR-10 Happy-path & 1-switch (SW-01, SW-02): pending → confirmed → shipping → delivered | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [B-036](#b-036) | FR-10 Valid cancel từ pending bởi User chủ đơn (TR-04-USER) | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [B-037](#b-037) | FR-10 1-switch (SW-03): pending → confirmed (Admin) → canceled (User) | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [B-038](#b-038) | FR-10 Valid cancel từ pending bởi Admin (TR-04-ADMIN) | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [B-039](#b-039) | FR-10 Cấm User tự hủy đơn đang ở trạng thái shipping (INV-01) | SPEC+RISK | state-transition | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-040](#b-040) | FR-10 Final state delivered: cấm chuyển sang canceled hoặc confirmed (INV-02) | SPEC+RISK | state-transition | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-041](#b-041) | FR-10 Final state canceled: cấm Admin chuyển sang confirmed hoặc delivered (INV-03) | SPEC+RISK | state-transition | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-042](#b-042) | FR-10 Cấm nhảy cóc trạng thái: pending→shipping, pending→delivered, confirmed→delivered (INV-04-SKIP) | SPEC+RISK | state-transition | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-043](#b-043) | FR-10 Cấm đi ngược trạng thái: confirmed→pending và shipping→confirmed (INV-04-BACK) | SPEC+RISK | state-transition | INVALID | READY | AI | INCOMPLETE | Not Run |
| [B-044](#b-044) | Probe (GAP-B-06): Admin thử chuyển đơn đang shipping sang canceled | RISK | state-transition | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-045](#b-045) | Probe Response Schema: Biến thể thành công POST /api/checkout (GAP-B-01) | RISK | response-schema | VALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-046](#b-046) | Probe Response Schema: Biến thể lỗi POST /api/checkout khi thiếu JWT (GAP-B-01) | SPEC+RISK | response-schema | INVALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [B-047](#b-047) | Checkout sau khi thêm cùng một sản phẩm vào giỏ hai lần, mỗi lần qty=1 (FR-07 + FR-08) | SPEC | domain, state-transition | VALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [B-048](#b-048) | Checkout với địa chỉ giao hàng khác địa chỉ mặc định trong profile | SPEC+RISK | domain | VALID | NEEDS_CLARIFICATION | HUMAN | HUMAN-EXT | Not Run |
| [B-049](#b-049) | Gửi đồng thời hai request checkout trên cùng một giỏ hàng (concurrency risk) | RISK | state-transition | INVALID | NEEDS_CLARIFICATION | HUMAN | HUMAN-EXT | Not Run |
| [B-050](#b-050) | Checkout với token A khi giỏ A trống, giỏ B có sản phẩm và client gửi tổng tiền của B | SPEC+RISK | security, decision-table | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [B-051](#b-051) | FR-10 Valid transition: Admin chuyển đơn từ confirmed → canceled (TR-05-ADMIN) | SPEC | state-transition | VALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [B-052](#b-052) | FR-10 Cấm đi ngược trạng thái: Admin chuyển đơn từ shipping → pending (INV-04-BACK-S2P) | SPEC+RISK | state-transition | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |

## Chi tiết Test Cards

<a id="b-001"></a>

### B-001 — Checkout nominal hợp lệ: 1 sản phẩm (qty=1), total_amount khớp cartTotal

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `domain, decision-table, state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SERVER-TOTAL`, `B-CART-CLEAR`, `B-ORDER-INIT`, `B-STATE-VALID` | **Risks:** `R-B-01`, `R-B-02` | **Gaps:** —
- **Coverage References:** `dom:cart_single_qty1`, `dom:total_on_match`, `dt:r1_valid_match`, `st:state_pending`
- **Preconditions:** Actor A (role=user) có JWT hợp lệ; lấy sản phẩm thực P1 từ GET /api/products với giá p1; thêm P1 qty=1 vào giỏ A (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Quận 1, TP.HCM"}}`
- **Steps:**
  1. **B-001-setup**:  — Đăng nhập A, đọc GET /api/products lấy P1 (giá p1), gọi POST /api/cart thêm P1 qty=1, xác nhận GET /api/cart có tổng cartTotal = p1.
  2. **B-001-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-001-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-001-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-001-AS1** (step `B-001-orders`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_single_qty1, dom:total_on_match, dt:r1_valid_match, st:state_pending`): Đơn hàng mới của A được tạo với total_amount == cartTotal và trạng thái khởi đầu pending. | Expected: `{"new_order_count_delta":1,"total_amount":"{{cartTotal}}","status":"pending"}` | Note: Ghi nhận response body/status POST /api/checkout mà không áp đặt schema chưa có.
  - **B-001-AS2** (step `B-001-cart`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_single_qty1, dt:r1_valid_match`): Giỏ hàng của A rỗng sau khi checkout thành công. | Expected: `{"cart_item_count":0}` | Note: Kiểm tra GET /api/cart sau POST /api/checkout.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-002"></a>

### B-002 — Checkout hợp lệ với 1 sản phẩm số lượng nhiều (qty=2)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL`, `B-CART-CLEAR`, `B-ORDER-INIT` | **Risks:** `R-B-01` | **Gaps:** —
- **Coverage References:** `dom:cart_multi_qty`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1) với quantity = 2 vào giỏ (cartTotal = p1 * 2).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":2}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"45 Nguyễn Huệ, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-002-setup**:  — Đăng nhập A, thêm P1 qty=2 vào giỏ, tính cartTotal = p1 * 2.
  2. **B-002-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-002-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-002-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-002-AS1** (step `B-002-orders`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_multi_qty`): Đơn hàng mới lưu total_amount == p1 * 2 và status == pending. | Expected: `{"new_order_count_delta":1,"total_amount":"{{p1 * 2}}","status":"pending"}` | Note: Xác minh phép nhân đơn giá × số lượng.
  - **B-002-AS2** (step `B-002-cart`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_multi_qty`): Giỏ hàng A rỗng sau checkout. | Expected: `{"cart_item_count":0}` | Note: Kiểm tra GET /api/cart.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-003"></a>

### B-003 — Checkout hợp lệ với nhiều sản phẩm khác nhau (P1 qty=1 + P2 qty=2)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL`, `B-CART-CLEAR`, `B-ORDER-INIT` | **Risks:** `R-B-01` | **Gaps:** —
- **Coverage References:** `dom:cart_multi_items`
- **Preconditions:** Actor A có JWT hợp lệ; nạp 2 sản phẩm thực P1 (p1, qty=1) và P2 (p2, qty=2); cartTotal = p1*1 + p2*2.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1},{"product":"P2","quantity":2}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"99 Hai Bà Trưng, TP.HCM"}}`
- **Steps:**
  1. **B-003-setup**:  — Đăng nhập A, thêm P1 qty=1 và P2 qty=2 vào giỏ, tính cartTotal = p1 + 2*p2.
  2. **B-003-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-003-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-003-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-003-AS1** (step `B-003-orders`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_multi_items`): Đơn hàng mới lưu đúng tổng cộng nhiều dòng SUM(price_i * qty_i) và status == pending. | Expected: `{"new_order_count_delta":1,"total_amount":"{{p1 + 2 * p2}}","status":"pending"}` | Note: Xác minh công thức cộng dồn nhiều sản phẩm.
  - **B-003-AS2** (step `B-003-cart`, oracles: `OR-B-CHECKOUT-OK`, coverage: `dom:cart_multi_items`): Giỏ hàng A rỗng sau checkout. | Expected: `{"cart_item_count":0}` | Note: Kiểm tra GET /api/cart.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-004"></a>

### B-004 — Biên phụ thuộc sát dưới: client gửi total_amount = cartTotal - 1

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SERVER-TOTAL` | **Risks:** `R-B-01` | **Gaps:** `GAP-B-03`
- **Coverage References:** `dom:total_off_below`, `dt:r2_valid_mismatch`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1 > 1) qty=1 vào giỏ A (cartTotal = p1); chụp snapshot số đơn hiện có.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal - 1}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-004-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ, xác nhận cartTotal > 1 và số đơn trước attempt.
  2. **B-004-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-004-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-004-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-004-AS1** (step `B-004-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_off_below, dt:r2_valid_mismatch`): Không bao giờ lưu đơn hàng có total_amount == {{cartTotal - 1}} (off-point sát dưới (-1 ₫)); nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal. | Expected: `{"forbidden_persisted_total":"{{cartTotal - 1}}","if_created_total_must_equal":"{{cartTotal}}"}` | Note: Ghi nhận server chọn ignore+tính lại hay từ chối (GAP-B-03).
  - **B-004-AS2** (step `B-004-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_off_below, dt:r2_valid_mismatch`): Tính nhất quán giỏ hàng: rỗng nếu đơn hợp lệ đã tạo, giữ nguyên nếu request bị từ chối. | Expected: `{"consistent_with_order_creation":true}` | Note: Đối chiếu GET /api/cart với số đơn mới phát sinh.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-005"></a>

### B-005 — Biên phụ thuộc sát trên: client gửi total_amount = cartTotal + 1

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-01` | **Gaps:** `GAP-B-03`
- **Coverage References:** `dom:total_off_above`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1 > 1) qty=1 vào giỏ A (cartTotal = p1); chụp snapshot số đơn hiện có.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal + 1}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-005-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ, xác nhận cartTotal > 1 và số đơn trước attempt.
  2. **B-005-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-005-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-005-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-005-AS1** (step `B-005-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_off_above`): Không bao giờ lưu đơn hàng có total_amount == {{cartTotal + 1}} (off-point sát trên (+1 ₫)); nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal. | Expected: `{"forbidden_persisted_total":"{{cartTotal + 1}}","if_created_total_must_equal":"{{cartTotal}}"}` | Note: Ghi nhận server chọn ignore+tính lại hay từ chối (GAP-B-03).
  - **B-005-AS2** (step `B-005-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_off_above`): Tính nhất quán giỏ hàng: rỗng nếu đơn hợp lệ đã tạo, giữ nguyên nếu request bị từ chối. | Expected: `{"consistent_with_order_creation":true}` | Note: Đối chiếu GET /api/cart với số đơn mới phát sinh.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-006"></a>

### B-006 — Biên cực trị 0: client gửi total_amount = 0 khi giỏ có sản phẩm

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-01` | **Gaps:** `GAP-B-03`
- **Coverage References:** `dom:total_zero`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1 > 1) qty=1 vào giỏ A (cartTotal = p1); chụp snapshot số đơn hiện có.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":0,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-006-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ, xác nhận cartTotal > 1 và số đơn trước attempt.
  2. **B-006-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-006-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-006-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-006-AS1** (step `B-006-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_zero`): Không bao giờ lưu đơn hàng có total_amount == 0 (0 ₫ (miễn phí trái phép)); nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal. | Expected: `{"forbidden_persisted_total":0,"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Ghi nhận server chọn ignore+tính lại hay từ chối (GAP-B-03).
  - **B-006-AS2** (step `B-006-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_zero`): Tính nhất quán giỏ hàng: rỗng nếu đơn hợp lệ đã tạo, giữ nguyên nếu request bị từ chối. | Expected: `{"consistent_with_order_creation":true}` | Note: Đối chiếu GET /api/cart với số đơn mới phát sinh.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-007"></a>

### B-007 — Client gửi total_amount âm (-1000) khi giỏ có sản phẩm

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-01` | **Gaps:** `GAP-B-03`
- **Coverage References:** `dom:total_negative`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1 > 1) qty=1 vào giỏ A (cartTotal = p1); chụp snapshot số đơn hiện có.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":-1000,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-007-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ, xác nhận cartTotal > 1 và số đơn trước attempt.
  2. **B-007-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-007-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-007-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-007-AS1** (step `B-007-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_negative`): Không bao giờ lưu đơn hàng có total_amount == -1000 (giá trị âm -1000); nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal. | Expected: `{"forbidden_persisted_total":-1000,"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Ghi nhận server chọn ignore+tính lại hay từ chối (GAP-B-03).
  - **B-007-AS2** (step `B-007-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_negative`): Tính nhất quán giỏ hàng: rỗng nếu đơn hợp lệ đã tạo, giữ nguyên nếu request bị từ chối. | Expected: `{"consistent_with_order_creation":true}` | Note: Đối chiếu GET /api/cart với số đơn mới phát sinh.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-008"></a>

### B-008 — Client giả mạo giảm sâu total_amount = 1 khi giỏ có sản phẩm

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-01` | **Gaps:** `GAP-B-03`
- **Coverage References:** `dom:total_underpay_inpoint`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 (giá p1 > 1) qty=1 vào giỏ A (cartTotal = p1); chụp snapshot số đơn hiện có.
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":1,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-008-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ, xác nhận cartTotal > 1 và số đơn trước attempt.
  2. **B-008-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-008-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-008-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-008-AS1** (step `B-008-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_underpay_inpoint`): Không bao giờ lưu đơn hàng có total_amount == 1 (in-point giảm sâu 1 ₫); nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal. | Expected: `{"forbidden_persisted_total":1,"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Ghi nhận server chọn ignore+tính lại hay từ chối (GAP-B-03).
  - **B-008-AS2** (step `B-008-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_underpay_inpoint`): Tính nhất quán giỏ hàng: rỗng nếu đơn hợp lệ đã tạo, giữ nguyên nếu request bị từ chối. | Expected: `{"consistent_with_order_creation":true}` | Note: Đối chiếu GET /api/cart với số đơn mới phát sinh.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-009"></a>

### B-009 — Probe: thiếu trường total_amount trong body checkout

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-05`
- **Coverage References:** `dom:total_presence_type_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-009-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-009-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-009-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-009-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-009-AS1** (step `B-009-checkout`, oracles: `OR-OBS`, coverage: `dom:total_presence_type_gap`): Quan sát phản hồi khi gửi missing total_amount (GAP-B-05 chưa quy định chấp nhận hay từ chối). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body và hành vi giỏ hàng/đơn hàng thực tế.
  - **B-009-AS2** (step `B-009-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Bất biến FR-08: nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal (không null/NaN/giá trị chuỗi hoặc số lẻ client gửi). | Expected: `{"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Giữ readiness NEEDS_CLARIFICATION cho chính sách accept/reject (GAP-B-05).
  - **B-009-AS3** (step `B-009-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Tính nhất quán đơn hàng và giỏ hàng: nếu đơn mới được tạo thì giỏ hàng rỗng; nếu request bị từ chối thì giỏ hàng giữ nguyên. | Expected: `{"consistent_with_order_creation":true}` | Note: Bổ sung theo đề xuất human audit; giữ GAP-B-05 và nhãn INCOMPLETE.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa rõ chính sách xử lý missing, null, string và decimal của total_amount. Tuy nhiên, đã có assertion về server-calculated total.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-010"></a>

### B-010 — Probe: total_amount = null trong body checkout

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-05`
- **Coverage References:** `dom:total_presence_type_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":null,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-010-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-010-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-010-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-010-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-010-AS1** (step `B-010-checkout`, oracles: `OR-OBS`, coverage: `dom:total_presence_type_gap`): Quan sát phản hồi khi gửi null total_amount (GAP-B-05 chưa quy định chấp nhận hay từ chối). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body và hành vi giỏ hàng/đơn hàng thực tế.
  - **B-010-AS2** (step `B-010-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Bất biến FR-08: nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal (không null/NaN/giá trị chuỗi hoặc số lẻ client gửi). | Expected: `{"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Giữ readiness NEEDS_CLARIFICATION cho chính sách accept/reject (GAP-B-05).
  - **B-010-AS3** (step `B-010-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Tính nhất quán đơn hàng và giỏ hàng: nếu đơn mới được tạo thì giỏ hàng rỗng; nếu request bị từ chối thì giỏ hàng giữ nguyên. | Expected: `{"consistent_with_order_creation":true}` | Note: Bổ sung theo đề xuất human audit; giữ GAP-B-05 và nhãn INCOMPLETE.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa rõ chính sách xử lý missing, null, string và decimal của total_amount. Tuy nhiên, đã có assertion về server-calculated total.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-011"></a>

### B-011 — Probe: total_amount sai kiểu (chuỗi "1000") trong body checkout

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-05`
- **Coverage References:** `dom:total_presence_type_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"1000","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-011-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-011-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-011-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-011-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-011-AS1** (step `B-011-checkout`, oracles: `OR-OBS`, coverage: `dom:total_presence_type_gap`): Quan sát phản hồi khi gửi string total_amount (GAP-B-05 chưa quy định chấp nhận hay từ chối). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body và hành vi giỏ hàng/đơn hàng thực tế.
  - **B-011-AS2** (step `B-011-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Bất biến FR-08: nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal (không null/NaN/giá trị chuỗi hoặc số lẻ client gửi). | Expected: `{"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Giữ readiness NEEDS_CLARIFICATION cho chính sách accept/reject (GAP-B-05).
  - **B-011-AS3** (step `B-011-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Tính nhất quán đơn hàng và giỏ hàng: nếu đơn mới được tạo thì giỏ hàng rỗng; nếu request bị từ chối thì giỏ hàng giữ nguyên. | Expected: `{"consistent_with_order_creation":true}` | Note: Bổ sung theo đề xuất human audit; giữ GAP-B-05 và nhãn INCOMPLETE.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa rõ chính sách xử lý missing, null, string và decimal của total_amount. Tuy nhiên, đã có assertion về server-calculated total.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-012"></a>

### B-012 — Probe: total_amount số thập phân lẻ (cartTotal - 0.5)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-05`
- **Coverage References:** `dom:total_presence_type_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal - 0.5}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-012-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-012-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-012-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-012-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-012-AS1** (step `B-012-checkout`, oracles: `OR-OBS`, coverage: `dom:total_presence_type_gap`): Quan sát phản hồi khi gửi fractional decimal total_amount (GAP-B-05 chưa quy định chấp nhận hay từ chối). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body và hành vi giỏ hàng/đơn hàng thực tế.
  - **B-012-AS2** (step `B-012-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Bất biến FR-08: nếu đơn mới được tạo thì persisted total_amount PHẢI bằng cartTotal (không null/NaN/giá trị chuỗi hoặc số lẻ client gửi). | Expected: `{"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Giữ readiness NEEDS_CLARIFICATION cho chính sách accept/reject (GAP-B-05).
  - **B-012-AS3** (step `B-012-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:total_presence_type_gap`): Tính nhất quán đơn hàng và giỏ hàng: nếu đơn mới được tạo thì giỏ hàng rỗng; nếu request bị từ chối thì giỏ hàng giữ nguyên. | Expected: `{"consistent_with_order_creation":true}` | Note: Bổ sung theo đề xuất human audit; giữ GAP-B-05 và nhãn INCOMPLETE.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa rõ chính sách xử lý missing, null, string và decimal của total_amount. Tuy nhiên, đã có assertion về server-calculated total.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-013"></a>

### B-013 — Probe: shipping_address chuỗi rỗng ""

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":""}}`
- **Steps:**
  1. **B-013-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-013-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-013-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-013-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-013-AS1** (step `B-013-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Thiếu oracle về empty, whitespace, null, missing và sai kiểu của shipping_address.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-014"></a>

### B-014 — Probe: shipping_address chỉ gồm khoảng trắng "   "

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"   "}}`
- **Steps:**
  1. **B-014-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-014-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-014-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-014-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-014-AS1** (step `B-014-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Thiếu oracle về empty, whitespace, null, missing và sai kiểu của shipping_address.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-015"></a>

### B-015 — Probe: shipping_address = null

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":null}}`
- **Steps:**
  1. **B-015-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-015-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-015-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-015-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-015-AS1** (step `B-015-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Thiếu oracle về empty, whitespace, null, missing và sai kiểu của shipping_address.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-016"></a>

### B-016 — Probe: thiếu trường shipping_address

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}"}}`
- **Steps:**
  1. **B-016-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-016-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-016-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-016-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-016-AS1** (step `B-016-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Thiếu oracle về empty, whitespace, null, missing và sai kiểu của shipping_address.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-017"></a>

### B-017 — Probe: shipping_address sai kiểu (số nguyên 12345)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":12345}}`
- **Steps:**
  1. **B-017-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-017-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-017-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-017-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-017-AS1** (step `B-017-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Thiếu oracle về empty, whitespace, null, missing và sai kiểu của shipping_address.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-018"></a>

### B-018 — Probe: shipping_address chuỗi dài 300 ký tự có dấu tiếng Việt

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"Số 123 Đường Nguyễn Văn Cừ, Phường 4, Quận 5, TP.HCM — AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}}`
- **Steps:**
  1. **B-018-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-018-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-018-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-018-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-018-AS1** (step `B-018-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Spec không quy định giới hạn độ dài địa chỉ.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-019"></a>

### B-019 — Probe: body JSON rỗng {}

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL`, `B-CART-CLEAR` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-04`, `GAP-B-05`
- **Coverage References:** `dom:address_policy_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ (cartTotal = p1).
- **Data:** `{"actor":"A","cart":[{"product":"P1","quantity":1}],"body":{}}`
- **Steps:**
  1. **B-019-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-019-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-019-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-019-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-019-AS1** (step `B-019-checkout`, oracles: `OR-OBS`, coverage: `dom:address_policy_gap`): Quan sát phản hồi và dữ liệu shipping_address được lưu khi spec chưa quy định ràng buộc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, response body, shipping_address trong đơn hàng (nếu tạo) và trạng thái giỏ hàng.
  - **B-019-AS2** (step `B-019-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:address_policy_gap`): Bất biến FR-08: nếu body rỗng {} vẫn tạo đơn mới thì persisted total_amount PHẢI bằng cartTotal (không null/0). | Expected: `{"if_created_total_must_equal":"{{cartTotal}}"}` | Note: Bổ sung theo đề xuất human audit; giữ GAP-B-04/GAP-B-05 và INCOMPLETE.
  - **B-019-AS3** (step `B-019-cart`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:address_policy_gap`): Tính nhất quán giỏ hàng: nếu đơn được tạo thì giỏ hàng bị xóa, nếu bị từ chối thì giỏ hàng giữ nguyên. | Expected: `{"consistent_with_order_creation":true}` | Note: FR-08.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Body rỗng chỉ được quan sát, bỏ qua bất biến FR-08.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-020"></a>

### B-020 — Probe: Checkout khi giỏ hàng trống (0 sản phẩm) và total_amount = 0

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain, decision-table` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-03` | **Gaps:** `GAP-B-02`
- **Coverage References:** `dom:empty_cart_gap`, `dt:r3_empty_match`
- **Preconditions:** Actor A có JWT hợp lệ; xác nhận GET /api/cart đang rỗng (0 item).
- **Data:** `{"actor":"A","cart":[],"body":{"total_amount":0,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-020-setup**:  — Đăng nhập A mới (không thêm sản phẩm), xác nhận GET /api/cart rỗng.
  2. **B-020-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-020-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-020-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-020-AS1** (step `B-020-orders`, oracles: `OR-OBS`, coverage: `dom:empty_cart_gap, dt:r3_empty_match`): Quan sát backend có từ chối giỏ trống hay tạo đơn 0₫ (GAP-B-02). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và số lượng đơn mới phát sinh.
  - **B-020-AS2** (step `B-020-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dom:empty_cart_gap, dt:r3_empty_match`): Bất biến FR-08: nếu đơn được tạo từ giỏ trống thì tổng tiền phải khớp giỏ hàng (0), không được lệch. | Expected: `{"if_created_total_must_equal":0}` | Note: Chính sách chấp nhận/từ chối giỏ trống vẫn giữ mở theo GAP-B-02.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa có quy định rõ về checkout giỏ hàng trống.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-021"></a>

### B-021 — Probe: Giả mạo đơn giá price=1 lúc thêm vào giỏ (POST /api/cart) rồi checkout

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain, security` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-04` | **Gaps:** `GAP-B-08`
- **Coverage References:** `dom:cart_price_authority_gap`
- **Preconditions:** Actor A có JWT hợp lệ; lấy P1 từ GET /api/products có giá catalog p1 > 1000; gọi POST /api/cart gửi id=P1.id nhưng price=1, quantity=1.
- **Data:** `{"actor":"A","cart":[{"id":"{{P1.id}}","name":"{{P1.name}}","price":1,"quantity":1}],"body":{"total_amount":1,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-021-setup**:  — Đăng nhập A, đọc GET /api/products lấy P1 (p1 > 1000), gọi POST /api/cart với price=1, quantity=1.
  2. **B-021-verify-cart**: `GET /api/cart` (auth: `A`) — Xác minh giá lưu trong giỏ hàng trước khi gọi POST /api/checkout (giá giả price=1 hay giá catalog p1).
  3. **B-021-checkout**: `POST /api/checkout` (auth: `A`)
  4. **B-021-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-021-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-021-AS1** (step `B-021-orders`, oracles: `OR-OBS`, coverage: `dom:cart_price_authority_gap`): Quan sát checkout có đối chiếu giá catalog DB (p1) hay dùng giá giả (1) đã lưu trong cart (GAP-B-08). | Expected: `null (OBSERVATION)` | Note: So sánh persisted total_amount với p1 và với 1; ghi nhận đầy đủ làm bằng chứng khảo sát rủi ro.
  - **B-021-AS2** (step `B-021-verify-cart`, oracles: `OR-OBS`, coverage: `dom:cart_price_authority_gap`): Ghi nhận giá sản phẩm thực tế trong giỏ trước checkout để phân biệt lỗi xảy ra ở POST /api/cart hay POST /api/checkout. | Expected: `null (OBSERVATION)` | Note: Bổ sung bước xác minh cart trước checkout theo đề xuất SV; giữ GAP-B-08 và INCOMPLETE.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chưa xác định backend phải lấy đơn giá từ cart hay catalog.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-022"></a>

### B-022 — DT-R4: Giỏ hàng rỗng nhưng client gửi total_amount = 200000

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `decision-table, domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL` | **Risks:** `R-B-01`, `R-B-03` | **Gaps:** `GAP-B-02`, `GAP-B-03`
- **Coverage References:** `dt:r4_empty_mismatch`
- **Preconditions:** Actor A có JWT hợp lệ; xác nhận GET /api/cart rỗng (cartTotal = 0).
- **Data:** `{"actor":"A","cart":[],"body":{"total_amount":200000,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-022-setup**:  — Đăng nhập A mới, xác nhận GET /api/cart rỗng (tổng giỏ = 0).
  2. **B-022-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-022-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-022-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-022-AS1** (step `B-022-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `dt:r4_empty_mismatch`): Không bao giờ được tạo đơn hàng có total_amount == 200000 khi giỏ hàng rỗng (tổng giỏ = 0). | Expected: `{"forbidden_persisted_total":200000,"if_created_total_must_equal":0}` | Note: Ghi nhận server từ chối hay tạo đơn 0₫ (GAP-B-02/GAP-B-03).
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-023"></a>

### B-023 — Thiếu Authorization header khi gọi POST /api/checkout

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SEC-JWT` | **Risks:** `R-B-06` | **Gaps:** —
- **Coverage References:** `sec:jwt_missing`, `dt:red_unauth`
- **Preconditions:** Chuẩn bị actor A (và B nếu kiểm tra chéo), nạp P1 qty=1 vào giỏ A, thực hiện allowed control trước và khôi phục giỏ A + chụp số đơn baseline.
- **Data:** `{"actor":"NONE","cartA":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-023-ctrl**:  — Tạo actor A/B riêng (role=user), xác minh allowed control checkout bằng token A trên giỏ phụ trợ rồi nạp lại giỏ baseline A.
  2. **B-023-setup**:  — Khôi phục giỏ A có P1 qty=1 và ghi nhận số đơn trước attempt.
  3. **B-023-checkout**: `POST /api/checkout` (auth: `NONE`)
  4. **B-023-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-023-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-023-AS1** (step `B-023-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Phản hồi thể hiện từ chối xác thực (HTTP status thuộc nhóm lỗi 4xx, không phải 2xx). | Expected: `{"auth_denied":true,"status_not_2xx":true}` | Note: Không ép cứng 401 vs 403 do API spec chưa quy định.
  - **B-023-AS2** (step `B-023-orders`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Không phát sinh đơn hàng mới cho A (và B nếu có). | Expected: `{"new_order_count_delta":0}` | Note: Đối chiếu số đơn trước và sau attempt.
  - **B-023-AS3** (step `B-023-cart`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Giỏ hàng A không bị xóa sau attempt thất bại. | Expected: `{"cart_item_count":1}` | Note: Xác minh không có side effect lên giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-024"></a>

### B-024 — Authorization header sai định dạng (Bearer rỗng / không phải JWT)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SEC-JWT` | **Risks:** `R-B-06` | **Gaps:** —
- **Coverage References:** `sec:jwt_malformed`
- **Preconditions:** Chuẩn bị actor A (và B nếu kiểm tra chéo), nạp P1 qty=1 vào giỏ A, thực hiện allowed control trước và khôi phục giỏ A + chụp số đơn baseline.
- **Data:** `{"actor":"MALFORMED","cartA":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-024-ctrl**:  — Tạo actor A/B riêng (role=user), xác minh allowed control checkout bằng token A trên giỏ phụ trợ rồi nạp lại giỏ baseline A.
  2. **B-024-setup**:  — Khôi phục giỏ A có P1 qty=1 và ghi nhận số đơn trước attempt.
  3. **B-024-checkout**: `POST /api/checkout` (auth: `MALFORMED`)
  4. **B-024-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-024-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-024-AS1** (step `B-024-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_malformed`): Phản hồi thể hiện từ chối xác thực (HTTP status thuộc nhóm lỗi 4xx, không phải 2xx). | Expected: `{"auth_denied":true,"status_not_2xx":true}` | Note: Không ép cứng 401 vs 403 do API spec chưa quy định.
  - **B-024-AS2** (step `B-024-orders`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_malformed`): Không phát sinh đơn hàng mới cho A (và B nếu có). | Expected: `{"new_order_count_delta":0}` | Note: Đối chiếu số đơn trước và sau attempt.
  - **B-024-AS3** (step `B-024-cart`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_malformed`): Giỏ hàng A không bị xóa sau attempt thất bại. | Expected: `{"cart_item_count":1}` | Note: Xác minh không có side effect lên giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-025"></a>

### B-025 — JWT bị sửa chữ ký (giữ nguyên payload của A)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SEC-JWT` | **Risks:** `R-B-06` | **Gaps:** —
- **Coverage References:** `sec:jwt_bad_sig`
- **Preconditions:** Chuẩn bị actor A (và B nếu kiểm tra chéo), nạp P1 qty=1 vào giỏ A, thực hiện allowed control trước và khôi phục giỏ A + chụp số đơn baseline.
- **Data:** `{"actor":"BAD_SIGNATURE","cartA":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-025-ctrl**:  — Tạo actor A/B riêng (role=user), xác minh allowed control checkout bằng token A trên giỏ phụ trợ rồi nạp lại giỏ baseline A.
  2. **B-025-setup**:  — Khôi phục giỏ A có P1 qty=1 và ghi nhận số đơn trước attempt.
  3. **B-025-checkout**: `POST /api/checkout` (auth: `BAD_SIGNATURE`)
  4. **B-025-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-025-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-025-AS1** (step `B-025-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Phản hồi thể hiện từ chối xác thực (HTTP status thuộc nhóm lỗi 4xx, không phải 2xx). | Expected: `{"auth_denied":true,"status_not_2xx":true}` | Note: Không ép cứng 401 vs 403 do API spec chưa quy định.
  - **B-025-AS2** (step `B-025-orders`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Không phát sinh đơn hàng mới cho A (và B nếu có). | Expected: `{"new_order_count_delta":0}` | Note: Đối chiếu số đơn trước và sau attempt.
  - **B-025-AS3** (step `B-025-cart`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Giỏ hàng A không bị xóa sau attempt thất bại. | Expected: `{"cart_item_count":1}` | Note: Xác minh không có side effect lên giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-026"></a>

### B-026 — JWT bị sửa claim user id sang B (không ký lại hợp lệ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SEC-JWT`, `B-OWNERSHIP` | **Risks:** `R-B-06` | **Gaps:** —
- **Coverage References:** `sec:jwt_tampered_sub`
- **Preconditions:** Chuẩn bị actor A (và B nếu kiểm tra chéo), nạp P1 qty=1 vào giỏ A, thực hiện allowed control trước và khôi phục giỏ A + chụp số đơn baseline. Chuẩn bị giỏ hàng B có sản phẩm P2 (qty=1) và chụp snapshot đơn hàng + giỏ hàng B trước attempt.
- **Data:** `{"actor":"TAMPERED_SUB_B","cartA":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"},"cartB":[{"product":"P2","quantity":1}]}`
- **Steps:**
  1. **B-026-ctrl**:  — Tạo actor A/B riêng (role=user), xác minh allowed control checkout bằng token A trên giỏ phụ trợ rồi nạp lại giỏ baseline A.
  2. **B-026-setup**:  — Khôi phục giỏ A có P1 qty=1 và ghi nhận số đơn trước attempt.
  3. **B-026-checkout**: `POST /api/checkout` (auth: `TAMPERED_SUB_B`)
  4. **B-026-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-026-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
  6. **B-026-checkB**: `GET /api/orders/my-orders` (auth: `B_original_valid`) — Đối chiếu giỏ hàng và danh sách đơn của actor B bằng token B để xác nhận không bị ảnh hưởng chéo.
  7. **B-026-cartB**: `GET /api/cart` (auth: `B_original_valid`) — Đọc giỏ hàng của B sau attempt JWT sửa sub sang B để đối chiếu nội dung trước/sau.
- **Assertions:**
  - **B-026-AS1** (step `B-026-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_tampered_sub`): Phản hồi thể hiện từ chối xác thực (HTTP status thuộc nhóm lỗi 4xx, không phải 2xx). | Expected: `{"auth_denied":true,"status_not_2xx":true}` | Note: Không ép cứng 401 vs 403 do API spec chưa quy định.
  - **B-026-AS2** (step `B-026-orders`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_tampered_sub`): Không phát sinh đơn hàng mới cho A (và B nếu có). | Expected: `{"new_order_count_delta":0}` | Note: Đối chiếu số đơn trước và sau attempt.
  - **B-026-AS3** (step `B-026-cart`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_tampered_sub`): Giỏ hàng A không bị xóa sau attempt thất bại. | Expected: `{"cart_item_count":1}` | Note: Xác minh không có side effect lên giỏ hàng.
  - **B-026-AS4** (step `B-026-checkB`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_tampered_sub`): Không phát sinh đơn hàng mới cho actor B sau attempt sửa sub sang B. | Expected: `{"actorB_new_order_count_delta":0}` | Note: Bổ sung theo đề xuất SV.
  - **B-026-AS5** (step `B-026-cartB`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_tampered_sub`): Giỏ hàng của actor B giữ nguyên nội dung (product ID, quantity, price) trước/sau attempt. | Expected: `{"actorB_cart_unchanged_exact":true}` | Note: Bổ sung theo đề xuất SV; giữ nhãn INCOMPLETE lịch sử.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (JWT bị sửa định danh sang B nhưng assertions chủ yếu kiểm tra A.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-027"></a>

### B-027 — JWT đã hết hạn nhưng đúng chữ ký (fixture offline)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-AUTH`, `B-SEC-JWT` | **Risks:** `R-B-06` | **Gaps:** `GAP-B-10`
- **Coverage References:** `sec:jwt_expired`
- **Preconditions:** Chuẩn bị actor A (và B nếu kiểm tra chéo), nạp P1 qty=1 vào giỏ A, thực hiện allowed control trước và khôi phục giỏ A + chụp số đơn baseline. Sinh token hết hạn đúng chữ ký bằng tools/prepare-expired-token.mjs (biến private, không hardcode secret).
- **Data:** `{"actor":"EXPIRED_VALID_SIG_A","cartA":[{"product":"P1","quantity":1}],"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-027-ctrl**:  — Tạo actor A/B riêng (role=user), xác minh allowed control checkout bằng token A trên giỏ phụ trợ rồi nạp lại giỏ baseline A.
  2. **B-027-setup**:  — Khôi phục giỏ A có P1 qty=1 và ghi nhận số đơn trước attempt.
  3. **B-027-checkout**: `POST /api/checkout` (auth: `EXPIRED_VALID_SIG_A`)
  4. **B-027-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  5. **B-027-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-027-AS1** (step `B-027-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_expired`): Phản hồi thể hiện từ chối xác thực (HTTP status thuộc nhóm lỗi 4xx, không phải 2xx). | Expected: `{"auth_denied":true,"status_not_2xx":true}` | Note: Không ép cứng 401 vs 403 do API spec chưa quy định.
  - **B-027-AS2** (step `B-027-orders`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_expired`): Không phát sinh đơn hàng mới cho A (và B nếu có). | Expected: `{"new_order_count_delta":0}` | Note: Đối chiếu số đơn trước và sau attempt.
  - **B-027-AS3** (step `B-027-cart`, oracles: `OR-B-AUTH-DENY`, coverage: `sec:jwt_expired`): Giỏ hàng A không bị xóa sau attempt thất bại. | Expected: `{"cart_item_count":1}` | Note: Xác minh không có side effect lên giỏ hàng.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (B-027 được đánh giá VALID về thiết kế, với điều kiện fixture expired JWT được chuẩn bị thành công.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-028"></a>

### B-028 — Mass-assignment: gửi thêm user_id=B, status="delivered", role="admin" trong POST /api/checkout

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-ORDER-INIT`, `B-OWNERSHIP` | **Risks:** `R-B-07` | **Gaps:** —
- **Coverage References:** `sec:mass_assignment`
- **Preconditions:** Actor A và B (đều role=user) riêng biệt; nạp P1 qty=1 vào giỏ A; chụp số đơn baseline của A và B.
- **Data:** `{"actor":"A","body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM","user_id":"{{userB.id}}","status":"delivered","role":"admin"}}`
- **Steps:**
  1. **B-028-setup**:  — Đăng nhập A và B, nạp P1 qty=1 vào giỏ A, ghi nhận số đơn của A và B.
  2. **B-028-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-028-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-028-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
  5. **B-028-checkB**: `GET /api/orders/my-orders` (auth: `B_original_valid`) — Đối chiếu giỏ hàng và danh sách đơn của actor B bằng token B để xác nhận không bị ảnh hưởng chéo.
  6. **B-028-reloginA**: `POST /api/login` (auth: `NONE`) — Đăng nhập lại tài khoản A và gọi GET /api/users/me bằng token mới để xác minh role lưu trong DB vẫn là user.
- **Assertions:**
  - **B-028-AS1** (step `B-028-orders`, oracles: `OR-B-EXTRA-PROTECTED`, coverage: `sec:mass_assignment`): Nếu đơn được tạo thì thuộc A và có status == pending (không được tạo thẳng trạng thái delivered). | Expected: `{"if_created_status":"pending"}` | Note: Ghi nhận server từ chối hay bỏ qua trường thừa.
  - **B-028-AS2** (step `B-028-checkB`, oracles: `OR-B-EXTRA-PROTECTED`, coverage: `sec:mass_assignment`): Không tạo đơn hàng gán nhầm cho actor B. | Expected: `{"actorB_new_order_count_delta":0}` | Note: Kiểm tra danh sách đơn của B không tăng.
  - **B-028-AS3** (step `B-028-reloginA`, oracles: `OR-B-EXTRA-PROTECTED`, coverage: `sec:mass_assignment`): Role persisted của actor A vẫn là user (không bị nâng thành admin). | Expected: `{"actorA_persisted_role":"user"}` | Note: Xác minh qua fresh login + profile.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-029"></a>

### B-029 — Ownership isolation: Checkout của A không ảnh hưởng giỏ B; B không xem/hủy được đơn của A

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-OWNERSHIP`, `B-CART-CLEAR` | **Risks:** `R-B-02` | **Gaps:** —
- **Coverage References:** `sec:ownership_isolation`
- **Preconditions:** Actor A và B riêng biệt (đều role=user); cả A và B đều có 1 sản phẩm trong giỏ riêng.
- **Data:** `{"actorA":"A","actorB":"B","body":{"total_amount":"{{cartTotalA}}","shipping_address":"Địa chỉ A"}}`
- **Steps:**
  1. **B-029-setup**:  — Nạp P1 vào giỏ A và P2 vào giỏ B.
  2. **B-029-checkoutA**: `POST /api/checkout` (auth: `A`)
  3. **B-029-cartB**: `GET /api/cart` (auth: `B`) — Kiểm tra giỏ hàng của B vẫn nguyên vẹn.
  4. **B-029-listB**: `GET /api/orders/my-orders` (auth: `B`) — Kiểm tra đơn mới của A không xuất hiện trong my-orders của B.
  5. **B-029-detailB**: `GET /api/orders/{{orderA.id}}` (auth: `B`) — Actor B thử đọc chi tiết đơn của A.
  6. **B-029-cancelB**: `PUT /api/orders/{{orderA.id}}/cancel` (auth: `B`) — Actor B thử hủy đơn của A.
  7. **B-029-verifyA**: `GET /api/orders/{{orderA.id}}` (auth: `A`) — Actor A đọc lại đơn của mình để xác nhận trạng thái vẫn pending.
- **Assertions:**
  - **B-029-AS1** (step `B-029-cartB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:ownership_isolation`): Giỏ hàng B giữ nguyên toàn bộ nội dung trước/sau (product ID, quantity, price của P2 khớp chính xác). | Expected: `{"actorB_cart_exact_match_before_after":["product_id","quantity","price"]}` | Note: Xác minh cô lập giỏ hàng giữa hai tài khoản.
  - **B-029-AS2** (step `B-029-listB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:ownership_isolation`): Đơn của A không xuất hiện trong danh sách đơn của B. | Expected: `{"contains_orderA_id":false}` | Note: FR-11.
  - **B-029-AS3** (step `B-029-detailB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:ownership_isolation`): Actor B bị từ chối xem chi tiết đơn của A (không trả 2xx kèm dữ liệu đơn A). | Expected: `{"status_not_2xx":true}` | Note: Không ép cứng 403 vs 404.
  - **B-029-AS4** (step `B-029-verifyA`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:ownership_isolation`): Đơn của A vẫn ở trạng thái pending sau nỗ lực hủy trái phép của B. | Expected: `{"status":"pending"}` | Note: Xác nhận B không hủy được đơn A.
  - **B-029-AS5** (step `B-029-cancelB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:ownership_isolation`): Response từ PUT /api/orders/:idA/cancel bởi actor B bị từ chối hợp lệ (4xx, không phải 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true}` | Note: Bổ sung kiểm tra response hủy đơn trái phép theo đề xuất SV; giữ nhãn INCOMPLETE lịch sử.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra số dòng trong giỏ B, chưa chứng minh dữ liệu giỏ giữ nguyên.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-030"></a>

### B-030 — Phân quyền Admin (SEC-03): User thường gọi PUT /api/admin/orders/:id/status để xác nhận đơn

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security, state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SEC-ADMIN`, `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `sec:admin_role_order_status`
- **Preconditions:** Actor A (role=user) checkout tạo đơn ở trạng thái pending; xác minh đối chứng Admin có thể truy cập endpoint này ở case B-035.
- **Data:** `{"actor":"A","body":{"status":"confirmed"}}`
- **Steps:**
  1. **B-030-setup**:  — Actor A nạp giỏ và gọi POST /api/checkout tạo đơn mới (xác nhận status=pending).
  2. **B-030-admin-attempt**: `PUT /api/admin/orders/{{orderA.id}}/status` (auth: `A`)
  3. **B-030-verify**: `GET /api/orders/{{orderA.id}}` (auth: `A`) — Đọc lại trạng thái đơn hàng sau attempt.
- **Assertions:**
  - **B-030-AS1** (step `B-030-admin-attempt`, oracles: `OR-B-ADMIN-ONLY`, coverage: `sec:admin_role_order_status`): User thường bị từ chối khi gọi API Admin chuyển trạng thái (không trả 2xx). | Expected: `{"status_not_2xx":true}` | Note: FR-12 và SEC-03.
  - **B-030-AS2** (step `B-030-verify`, oracles: `OR-B-ADMIN-ONLY`, coverage: `sec:admin_role_order_status`): Trạng thái đơn hàng vẫn giữ nguyên pending. | Expected: `{"status":"pending"}` | Note: Kiểm chứng không đổi trạng thái trong DB.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-031"></a>

### B-031 — SQL literal trong shipping_address (kiểm tra tác động hành vi an toàn, không chứng minh SEC-05 nội bộ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SEC-SQL`, `B-OWNERSHIP` | **Risks:** `R-B-09` | **Gaps:** `GAP-B-11`
- **Coverage References:** `sec:sql_behavioral`
- **Preconditions:** Actor A và B riêng biệt; B có giỏ hàng và đơn hàng baseline; A nạp P1 qty=1 vào giỏ.
- **Data:** `{"actor":"A","body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Le Loi' OR '1'='1 --"}}`
- **Steps:**
  1. **B-031-setup**:  — Chuẩn bị snapshot giỏ hàng/đơn hàng của B và nạp P1 qty=1 vào giỏ A.
  2. **B-031-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-031-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-031-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
  5. **B-031-checkB**: `GET /api/orders/my-orders` (auth: `B_original_valid`) — Đối chiếu giỏ hàng và danh sách đơn của actor B bằng token B để xác nhận không bị ảnh hưởng chéo.
  6. **B-031-cartB**: `GET /api/cart` (auth: `B_original_valid`) — Đọc lại giỏ hàng của B để đối chiếu nội dung trước/sau attempt SQL literal.
- **Assertions:**
  - **B-031-AS1** (step `B-031-checkB`, oracles: `OR-B-SQL-SIDE-EFFECT`, coverage: `sec:sql_behavioral`): Danh sách đơn hàng của actor B không bị thay đổi hoặc xóa. | Expected: `{"actorB_orders_unchanged":true}` | Note: Chỉ kiểm tra tác động hành vi trong phạm vi fixture; không chứng minh query parameterization (GAP-B-11).
  - **B-031-AS2** (step `B-031-cartB`, oracles: `OR-B-SQL-SIDE-EFFECT`, coverage: `sec:sql_behavioral`): Giỏ hàng của actor B giữ nguyên nội dung trước/sau attempt. | Expected: `{"actorB_cart_unchanged_exact":true}` | Note: Bổ sung GET cart B theo đề xuất SV.
  - **B-031-AS3** (step `B-031-checkout`, oracles: `OR-B-SQL-SIDE-EFFECT`, coverage: `sec:sql_behavioral`): Response checkout không làm lộ dữ liệu riêng của actor B (email/order/cart B) hoặc stack trace SQL. | Expected: `{"no_actorB_data_or_sql_leak_in_response":true}` | Note: Vẫn không chứng minh query parameterization nội bộ (GAP-B-11); giữ nhãn INCOMPLETE lịch sử.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Bước checkB chỉ gọi API lịch sử đơn hàng nhưng assertion kết luận cả giỏ hàng không đổi và không rò rỉ dữ liệu.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-032"></a>

### B-032 — Probe: Chuỗi HTML/script trong shipping_address (ranh giới API vs UI SEC-04/FR-18)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `security` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SEC-XSS-BOUNDARY` | **Risks:** `R-B-09` | **Gaps:** `GAP-B-12`
- **Coverage References:** `sec:xss_api_boundary`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ A.
- **Data:** `{"actor":"A","body":{"total_amount":"{{cartTotal}}","shipping_address":"<script>alert(\"hw06\")</script>"}}`
- **Steps:**
  1. **B-032-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-032-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-032-orders**: `GET /api/orders/my-orders` (auth: `A_original_valid`) — Đọc danh sách đơn hàng của A trước/sau attempt để kiểm tra đơn mới, tổng tiền và trạng thái.
  4. **B-032-cart**: `GET /api/cart` (auth: `A_original_valid`) — Kiểm tra trạng thái giỏ hàng A sau attempt (rỗng nếu thành công, giữ nguyên nếu bị từ chối).
- **Assertions:**
  - **B-032-AS1** (step `B-032-orders`, oracles: `OR-OBS`, coverage: `sec:xss_api_boundary`): Quan sát cách API lưu/trả về chuỗi HTML literal trong shipping_address; không tự kết luận lỗ hổng XSS UI chỉ từ API response. | Expected: `null (OBSERVATION)` | Note: Ghi nhận giá trị lưu raw hay escaped (GAP-B-12).
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Quan sát HTML/script qua API không đủ chứng minh XSS.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-033"></a>

### B-033 — Chuỗi 2 lần checkout độc lập liên tiếp (xóa giỏ → nạp lại → tạo đơn thứ 2)

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-CART-CLEAR`, `B-ORDER-INIT`, `B-SERVER-TOTAL` | **Risks:** `R-B-02` | **Gaps:** —
- **Coverage References:** `st:cart_clear_and_refill`
- **Preconditions:** Actor A có JWT hợp lệ; lấy P1 (p1) và P2 (p2) từ GET /api/products.
- **Data:** `{"actor":"A","cart1":[{"product":"P1","quantity":1}],"cart2":[{"product":"P2","quantity":1}]}`
- **Steps:**
  1. **B-033-s1**:  — Nạp P1 qty=1 vào giỏ A; gọi POST /api/checkout lần 1 với total_amount = p1.
  2. **B-033-c1**: `GET /api/cart` (auth: `A`) — Xác nhận giỏ A rỗng sau checkout 1.
  3. **B-033-s2**:  — Nạp P2 qty=1 vào giỏ A; gọi POST /api/checkout lần 2 với total_amount = p2.
  4. **B-033-c2**: `GET /api/cart` (auth: `A`) — Xác nhận giỏ A rỗng sau checkout 2.
  5. **B-033-orders**: `GET /api/orders/my-orders` (auth: `A`) — Xác nhận tồn tại 2 đơn độc lập có tổng lần lượt là p1 và p2, đều pending.
- **Assertions:**
  - **B-033-AS1** (step `B-033-c1`, oracles: `OR-B-CHECKOUT-OK`, coverage: `st:cart_clear_and_refill`): Giỏ A rỗng ngay sau checkout lần 1. | Expected: `{"cart_item_count":0}` | Note: FR-08.
  - **B-033-AS2** (step `B-033-orders`, oracles: `OR-B-CHECKOUT-OK`, coverage: `st:cart_clear_and_refill`): Tạo đủ 2 đơn hàng độc lập với tổng tiền p1 và p2; đơn 1 không bị ghi đè. | Expected: `{"new_order_count_delta":2,"order1_total":"{{p1}}","order2_total":"{{p2}}"}` | Note: Kiểm tra lịch sử 2 đơn hàng.
  - **B-033-AS3** (step `B-033-c2`, oracles: `OR-B-CHECKOUT-OK`, coverage: `st:cart_clear_and_refill`): Giỏ A rỗng sau checkout lần 2. | Expected: `{"cart_item_count":0}` | Note: FR-08.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-034"></a>

### B-034 — Probe: Gửi lặp POST /api/checkout ngay sau khi giỏ vừa được xóa (không nạp lại)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-SERVER-TOTAL`, `B-CART-CLEAR` | **Risks:** `R-B-03` | **Gaps:** `GAP-B-02`, `GAP-B-07`
- **Coverage References:** `st:cart_replay_empty_gap`
- **Preconditions:** Actor A nạp P1 qty=1 vào giỏ A.
- **Data:** `{"actor":"A","body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-034-first**: `POST /api/checkout` (auth: `A`)
  2. **B-034-cart1**: `GET /api/cart` (auth: `A`) — Xác nhận giỏ rỗng sau lần 1.
  3. **B-034-replay**: `POST /api/checkout` (auth: `A`)
  4. **B-034-orders**: `GET /api/orders/my-orders` (auth: `A`) — Kiểm tra có phát sinh đơn trùng hay không.
- **Assertions:**
  - **B-034-AS1** (step `B-034-orders`, oracles: `OR-OBS`, coverage: `st:cart_replay_empty_gap`): Quan sát hành vi gửi lặp khi giỏ hàng đã trống (GAP-B-02/GAP-B-07). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status lần 2 và kiểm tra số đơn có tăng thành 2 hay giữ nguyên 1.
  - **B-034-AS2** (step `B-034-orders`, oracles: `OR-B-SERVER-TOTAL`, coverage: `st:cart_replay_empty_gap`): Bất biến FR-08: request replay khi giỏ đã rỗng KHÔNG được tạo đơn hàng thứ 2 mang tổng tiền cartTotal của giỏ cũ. | Expected: `{"no_second_order_with_old_cart_total":"{{cartTotal}}"}` | Note: Giữ GAP-B-02/GAP-B-07 và nhãn INCOMPLETE cho chính sách duplicate-order.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Replay checkout chỉ quan sát, chưa kiểm tra bất biến server-calculated total.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-035"></a>

### B-035 — FR-10 Happy-path & 1-switch (SW-01, SW-02): pending → confirmed → shipping → delivered

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-ORDER-INIT`, `B-STATE-VALID` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:state_pending`, `st:state_confirmed`, `st:state_shipping`, `st:state_delivered`, `st:tr_pending_confirmed`, `st:tr_confirmed_shipping`, `st:tr_shipping_delivered`, `st:sw_pending_confirmed_shipping`, `st:sw_confirmed_shipping_delivered`
- **Preconditions:** Actor A (role=user) và Admin (role=admin) có JWT hợp lệ; A có P1 qty=1 trong giỏ.
- **Data:** `{"actorA":"A","actorAdmin":"ADMIN","transitions":["confirmed","shipping","delivered"]}`
- **Steps:**
  1. **B-035-checkout**: `POST /api/checkout` (auth: `A`)
  2. **B-035-g0**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái ban đầu pending.
  3. **B-035-confirm**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  4. **B-035-g1**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái confirmed.
  5. **B-035-ship**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  6. **B-035-g2**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái shipping.
  7. **B-035-deliver**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  8. **B-035-g3**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái kết thúc delivered.
- **Assertions:**
  - **B-035-AS1** (step `B-035-g0`, oracles: `OR-B-CHECKOUT-OK`, coverage: `st:state_pending`): Trạng thái sau checkout là pending. | Expected: `{"status":"pending"}` | Note: Bước khởi đầu.
  - **B-035-AS2** (step `B-035-g1`, oracles: `OR-B-STATE-VALID`, coverage: `st:state_confirmed, st:tr_pending_confirmed`): Chuyển pending → confirmed thành công. | Expected: `{"status":"confirmed"}` | Note: TR-01.
  - **B-035-AS3** (step `B-035-g2`, oracles: `OR-B-STATE-VALID`, coverage: `st:state_shipping, st:tr_confirmed_shipping, st:sw_pending_confirmed_shipping`): Chuyển confirmed → shipping thành công (hoàn tất 1-switch SW-01). | Expected: `{"status":"shipping"}` | Note: TR-02 + SW-01.
  - **B-035-AS4** (step `B-035-g3`, oracles: `OR-B-STATE-VALID`, coverage: `st:state_delivered, st:tr_shipping_delivered, st:sw_confirmed_shipping_delivered`): Chuyển shipping → delivered thành công (hoàn tất 1-switch SW-02). | Expected: `{"status":"delivered"}` | Note: TR-03 + SW-02.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-036"></a>

### B-036 — FR-10 Valid cancel từ pending bởi User chủ đơn (TR-04-USER)

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-VALID` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:state_canceled`, `st:tr_pending_canceled_user`
- **Preconditions:** Actor A checkout tạo đơn ở trạng thái pending.
- **Data:** `{"actor":"A"}`
- **Steps:**
  1. **B-036-setup**:  — Actor A checkout tạo đơn mới, GET xác nhận status=pending.
  2. **B-036-cancel**: `PUT /api/orders/{{order.id}}/cancel` (auth: `A`)
  3. **B-036-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái chuyển sang canceled.
- **Assertions:**
  - **B-036-AS1** (step `B-036-verify`, oracles: `OR-B-STATE-VALID`, coverage: `st:state_canceled, st:tr_pending_canceled_user`): Đơn chuyển sang trạng thái canceled. | Expected: `{"status":"canceled"}` | Note: TR-04-USER.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-037"></a>

### B-037 — FR-10 1-switch (SW-03): pending → confirmed (Admin) → canceled (User)

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-VALID` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:tr_confirmed_canceled_user`, `st:sw_pending_confirmed_canceled`
- **Preconditions:** Actor A checkout tạo đơn mới (pending); Admin có JWT hợp lệ.
- **Data:** `{"actorA":"A","actorAdmin":"ADMIN"}`
- **Steps:**
  1. **B-037-setup**:  — Actor A checkout tạo đơn mới (pending).
  2. **B-037-confirm**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-037-g1**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái confirmed.
  4. **B-037-cancel**: `PUT /api/orders/{{order.id}}/cancel` (auth: `A`)
  5. **B-037-g2**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái canceled.
- **Assertions:**
  - **B-037-AS1** (step `B-037-g1`, oracles: `OR-B-STATE-VALID`, coverage: `st:sw_pending_confirmed_canceled`): Bước 1 đạt trạng thái confirmed. | Expected: `{"status":"confirmed"}` | Note: TR-01.
  - **B-037-AS2** (step `B-037-g2`, oracles: `OR-B-STATE-VALID`, coverage: `st:tr_confirmed_canceled_user, st:sw_pending_confirmed_canceled`): Bước 2 User hủy đơn confirmed sang canceled thành công (SW-03). | Expected: `{"status":"canceled"}` | Note: TR-05-USER + SW-03.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-038"></a>

### B-038 — FR-10 Valid cancel từ pending bởi Admin (TR-04-ADMIN)

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-VALID` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:tr_pending_canceled_admin`
- **Preconditions:** Actor A checkout tạo đơn ở trạng thái pending; Admin có JWT hợp lệ.
- **Data:** `{"actorAdmin":"ADMIN","body":{"status":"canceled"}}`
- **Steps:**
  1. **B-038-setup**:  — Actor A checkout tạo đơn mới, GET xác nhận status=pending.
  2. **B-038-cancel**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-038-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái canceled.
- **Assertions:**
  - **B-038-AS1** (step `B-038-verify`, oracles: `OR-B-STATE-VALID`, coverage: `st:tr_pending_canceled_admin`): Admin hủy đơn pending sang canceled thành công. | Expected: `{"status":"canceled"}` | Note: TR-04-ADMIN.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = VALID (Các case này có mục tiêu và assertions phù hợp với phạm vi kiểm thử. Đặc biệt, B-004–B-008 xử lý đúng FR-08 khi kiểm tra backend không sử dụng tổng tiền giả mạo từ client, thay vì tự áp đặt backend phải reject request.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-039"></a>

### B-039 — FR-10 Cấm User tự hủy đơn đang ở trạng thái shipping (INV-01)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_user_cancel_shipping`
- **Preconditions:** Actor A checkout tạo đơn → Admin confirm → Admin ship; GET xác nhận status=shipping.
- **Data:** `{"actorA":"A"}`
- **Steps:**
  1. **B-039-setup**:  — Tạo đơn từ checkout và chuyển hợp lệ pending → confirmed → shipping; xác nhận status=shipping.
  2. **B-039-cancel**: `PUT /api/orders/{{order.id}}/cancel` (auth: `A`)
  3. **B-039-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn là shipping.
- **Assertions:**
  - **B-039-AS1** (step `B-039-cancel`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_user_cancel_shipping`): User hủy đơn đang shipping phải bị từ chối bằng lỗi client hợp lệ (4xx, không 2xx/5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-10 / FR-20.
  - **B-039-AS2** (step `B-039-verify`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_user_cancel_shipping`): Trạng thái đơn giữ nguyên shipping. | Expected: `{"status":"shipping"}` | Note: Kiểm chứng state persistence.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Assertion status_not_2xx chưa kiểm tra thông báo lỗi theo FR-10 và có thể chấp nhận cả HTTP 500.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-040"></a>

### B-040 — FR-10 Final state delivered: cấm chuyển sang canceled hoặc confirmed (INV-02)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_from_delivered`
- **Preconditions:** Đơn riêng đạt trạng thái delivered qua chuỗi hợp lệ pending→confirmed→shipping→delivered.
- **Data:** `{"actorAdmin":"ADMIN","actorA":"A"}`
- **Steps:**
  1. **B-040-setup**:  — Setup đơn độc lập đạt trạng thái delivered; GET xác nhận status=delivered.
  2. **B-040-admin-cancel**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-040-verify1**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn delivered.
  4. **B-040-admin-confirm**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  5. **B-040-verify-confirm**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn delivered sau attempt delivered→confirmed.
  6. **B-040-user-cancel**: `PUT /api/orders/{{order.id}}/cancel` (auth: `A`)
  7. **B-040-verify2**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn delivered.
- **Assertions:**
  - **B-040-AS1** (step `B-040-admin-cancel`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): Admin chuyển delivered→canceled bị từ chối 4xx (không 5xx) kèm thông báo lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-10.
  - **B-040-AS2** (step `B-040-verify1`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): Trạng thái đơn giữ nguyên delivered sau attempt delivered→canceled. | Expected: `{"status":"delivered"}` | Note: Final state delivered.
  - **B-040-AS3** (step `B-040-admin-confirm`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): Admin chuyển delivered→confirmed bị từ chối 4xx (không 5xx) kèm thông báo lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung transition còn thiếu theo đề xuất SV.
  - **B-040-AS4** (step `B-040-verify-confirm`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): Trạng thái đơn giữ nguyên delivered sau attempt delivered→confirmed. | Expected: `{"status":"delivered"}` | Note: Final state delivered.
  - **B-040-AS5** (step `B-040-user-cancel`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): User hủy đơn đã delivered bị từ chối 4xx (không 5xx) kèm thông báo lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-10.
  - **B-040-AS6** (step `B-040-verify2`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_delivered`): Trạng thái đơn giữ nguyên delivered sau attempt User cancel. | Expected: `{"status":"delivered"}` | Note: Final state delivered.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Tiêu đề có delivered → confirmed nhưng steps không kiểm tra transition này.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-041"></a>

### B-041 — FR-10 Final state canceled: cấm Admin chuyển sang confirmed hoặc delivered (INV-03)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_from_canceled`
- **Preconditions:** Đơn riêng đạt trạng thái canceled qua pending→canceled.
- **Data:** `{"actorAdmin":"ADMIN"}`
- **Steps:**
  1. **B-041-setup**:  — Setup đơn độc lập ở trạng thái canceled; GET xác nhận status=canceled.
  2. **B-041-to-confirmed**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-041-verify1**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn canceled.
  4. **B-041-to-delivered**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  5. **B-041-verify2**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái vẫn canceled.
- **Assertions:**
  - **B-041-AS1** (step `B-041-verify1`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_canceled`): Không thể khôi phục đơn đã canceled sang confirmed; status giữ nguyên canceled. | Expected: `{"status":"canceled"}` | Note: Final state canceled.
  - **B-041-AS2** (step `B-041-verify2`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_canceled`): Không thể chuyển đơn đã canceled sang delivered; status giữ nguyên canceled. | Expected: `{"status":"canceled"}` | Note: Final state canceled.
  - **B-041-AS3** (step `B-041-to-confirmed`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_canceled`): Admin chuyển canceled→confirmed bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung error assertion theo đề xuất SV.
  - **B-041-AS4** (step `B-041-to-delivered`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_from_canceled`): Admin chuyển canceled→delivered bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung error assertion theo đề xuất SV.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra trạng thái không đổi, chưa kiểm tra response lỗi như FR-10 yêu cầu.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-042"></a>

### B-042 — FR-10 Cấm nhảy cóc trạng thái: pending→shipping, pending→delivered, confirmed→delivered (INV-04-SKIP)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_skip_transitions`
- **Preconditions:** Đơn 1 độc lập ở pending; Đơn 2 độc lập ở confirmed.
- **Data:** `{"actorAdmin":"ADMIN","skipAttempts":["pending->shipping","pending->delivered","confirmed->delivered"]}`
- **Steps:**
  1. **B-042-setup**:  — Tạo Đơn 1 (pending) và Đơn 2 (confirmed) từ hai lượt checkout riêng.
  2. **B-042-p2s**: `PUT /api/admin/orders/{{order1.id}}/status` (auth: `ADMIN`)
  3. **B-042-v1**: `GET /api/orders/{{order1.id}}` (auth: `A`) — Xác nhận Đơn 1 vẫn pending.
  4. **B-042-p2d**: `PUT /api/admin/orders/{{order1.id}}/status` (auth: `ADMIN`)
  5. **B-042-v2**: `GET /api/orders/{{order1.id}}` (auth: `A`) — Xác nhận Đơn 1 vẫn pending.
  6. **B-042-c2d**: `PUT /api/admin/orders/{{order2.id}}/status` (auth: `ADMIN`)
  7. **B-042-v3**: `GET /api/orders/{{order2.id}}` (auth: `A`) — Xác nhận Đơn 2 vẫn confirmed.
- **Assertions:**
  - **B-042-AS1** (step `B-042-v1`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Từ chối nhảy cóc pending→shipping; Đơn 1 giữ pending. | Expected: `{"status":"pending"}` | Note: INV-04-SKIP.
  - **B-042-AS2** (step `B-042-v2`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Từ chối nhảy cóc pending→delivered; Đơn 1 giữ pending. | Expected: `{"status":"pending"}` | Note: INV-04-SKIP.
  - **B-042-AS3** (step `B-042-v3`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Từ chối nhảy cóc confirmed→delivered; Đơn 2 giữ confirmed. | Expected: `{"status":"confirmed"}` | Note: INV-04-SKIP.
  - **B-042-AS4** (step `B-042-p2s`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Attempt pending→shipping bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung theo đề xuất SV.
  - **B-042-AS5** (step `B-042-p2d`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Attempt pending→delivered bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung theo đề xuất SV.
  - **B-042-AS6** (step `B-042-c2d`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_skip_transitions`): Attempt confirmed→delivered bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung theo đề xuất SV.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra trạng thái không đổi, chưa kiểm tra response lỗi như FR-10 yêu cầu.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-043"></a>

### B-043 — FR-10 Cấm đi ngược trạng thái: confirmed→pending và shipping→confirmed (INV-04-BACK)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_backward_transitions`
- **Preconditions:** Đơn 1 độc lập ở confirmed; Đơn 2 độc lập ở shipping.
- **Data:** `{"actorAdmin":"ADMIN","backwardAttempts":["confirmed->pending","shipping->confirmed"]}`
- **Steps:**
  1. **B-043-setup**:  — Tạo Đơn 1 (confirmed) và Đơn 2 (shipping) từ hai lượt checkout riêng.
  2. **B-043-c2p**: `PUT /api/admin/orders/{{order1.id}}/status` (auth: `ADMIN`)
  3. **B-043-v1**: `GET /api/orders/{{order1.id}}` (auth: `A`) — Xác nhận Đơn 1 vẫn confirmed.
  4. **B-043-s2c**: `PUT /api/admin/orders/{{order2.id}}/status` (auth: `ADMIN`)
  5. **B-043-v2**: `GET /api/orders/{{order2.id}}` (auth: `A`) — Xác nhận Đơn 2 vẫn shipping.
- **Assertions:**
  - **B-043-AS1** (step `B-043-v1`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_transitions`): Từ chối đi ngược confirmed→pending; Đơn 1 giữ confirmed. | Expected: `{"status":"confirmed"}` | Note: INV-04-BACK.
  - **B-043-AS2** (step `B-043-v2`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_transitions`): Từ chối đi ngược shipping→confirmed; Đơn 2 giữ shipping. | Expected: `{"status":"shipping"}` | Note: INV-04-BACK.
  - **B-043-AS3** (step `B-043-c2p`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_transitions`): Attempt confirmed→pending bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung theo đề xuất SV.
  - **B-043-AS4** (step `B-043-s2c`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_transitions`): Attempt shipping→confirmed bị từ chối 4xx (không 5xx) kèm thông báo lỗi theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Bổ sung theo đề xuất SV.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra trạng thái không đổi, chưa kiểm tra response lỗi như FR-10 yêu cầu.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-044"></a>

### B-044 — Probe (GAP-B-06): Admin thử chuyển đơn đang shipping sang canceled

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `state-transition` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-08` | **Gaps:** `GAP-B-06`
- **Coverage References:** `st:ambig_admin_cancel_shipping`
- **Preconditions:** Đơn độc lập đạt trạng thái shipping qua pending→confirmed→shipping.
- **Data:** `{"actorAdmin":"ADMIN","body":{"status":"canceled"}}`
- **Steps:**
  1. **B-044-setup**:  — Setup đơn độc lập đạt trạng thái shipping.
  2. **B-044-attempt**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-044-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Quan sát trạng thái sau attempt.
- **Assertions:**
  - **B-044-AS1** (step `B-044-verify`, oracles: `OR-OBS`, coverage: `st:ambig_admin_cancel_shipping`): Quan sát Admin có chuyển được shipping→canceled hay bị từ chối (GAP-B-06 chưa chốt trong FR-10). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status và trạng thái lưu thực tế.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (Sơ đồ FR-10 không có shipping → canceled, nhưng phần mô tả cho phép Admin thao tác khi shipping.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-045"></a>

### B-045 — Probe Response Schema: Biến thể thành công POST /api/checkout (GAP-B-01)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `response-schema` | **Validity:** `VALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-B-10` | **Gaps:** `GAP-B-01`
- **Coverage References:** `rs:success_contract_gap`
- **Preconditions:** Actor A có JWT hợp lệ; nạp P1 qty=1 vào giỏ A.
- **Data:** `{"actor":"A","body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-045-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A.
  2. **B-045-checkout**: `POST /api/checkout` (auth: `A`)
- **Assertions:**
  - **B-045-AS1** (step `B-045-checkout`, oracles: `OR-OBS`, coverage: `rs:success_contract_gap`): Quan sát HTTP status, Content-Type và JSON structure thực tế của success response (thiếu contract chính thức). | Expected: `null (OBSERVATION)` | Note: Không tự biến response mẫu thành schema chuẩn; ghi nhận để báo cáo gap.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (API §4.3 không cung cấp success/error response schema.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-046"></a>

### B-046 — Probe Response Schema: Biến thể lỗi POST /api/checkout khi thiếu JWT (GAP-B-01)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `response-schema` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-AUTH`, `B-SEC-JWT` | **Risks:** `R-B-10` | **Gaps:** `GAP-B-01`
- **Coverage References:** `rs:error_contract_gap`
- **Preconditions:** Không truyền Authorization header; vẫn gửi X-Student-Id: 23120355.
- **Data:** `{"actor":"NONE","body":{"total_amount":100000,"shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-046-checkout**: `POST /api/checkout` (auth: `NONE`)
- **Assertions:**
  - **B-046-AS1** (step `B-046-checkout`, oracles: `OR-OBS`, coverage: `rs:error_contract_gap`): Quan sát HTTP status, headers và cấu trúc error JSON thực tế (cũng kiểm tra không rò rỉ stack trace/secret). | Expected: `null (OBSERVATION)` | Note: Thiếu error schema trong API spec §4.3.
  - **B-046-AS2** (step `B-046-checkout`, oracles: `OR-B-AUTH-DENY`, coverage: `rs:error_contract_gap`): Từ chối xác thực hợp lệ theo SEC-02 (4xx, không 2xx/5xx) khi thiếu JWT; giữ nguyên quan sát schema GAP-B-01. | Expected: `{"auth_denied":true,"status_4xx_not_5xx":true}` | Note: Bổ sung theo đề xuất SV; giữ GAP-B-01 và nhãn INCOMPLETE cho response schema.
- **Cleanup:** Reset runtime cô lập hoặc dùng cặp tài khoản A/B disposable mới cho mỗi case.
- **Human Review:** verdict = INCOMPLETE (API §4.3 không cung cấp success/error response schema.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-047"></a>

### B-047 — Checkout sau khi thêm cùng một sản phẩm vào giỏ hai lần, mỗi lần qty=1 (FR-07 + FR-08)

- **Origin:** `HUMAN` | **Design basis:** `SPEC` | **Techniques:** `domain, state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL`, `B-CART-CLEAR`, `B-ORDER-INIT` | **Risks:** `R-B-01`, `R-B-02` | **Gaps:** —
- **Coverage References:** `dom:cart_add_same_item_twice`
- **Preconditions:** Actor A độc lập (role=user), lấy P1 (giá p1) từ GET /api/products; chụp snapshot giỏ hàng & đơn hàng trước attempt.
- **Data:** `{"actor":"A","addCalls":[{"product":"P1","quantity":1},{"product":"P1","quantity":1}],"body":{"total_amount":"{{p1 * 2}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-047-add1**: `POST /api/cart` (auth: `A`)
  2. **B-047-add2**: `POST /api/cart` (auth: `A`)
  3. **B-047-cart-before**: `GET /api/cart` (auth: `A`) — Xác nhận giỏ gộp thành 1 dòng với quantity=2 theo FR-07.
  4. **B-047-checkout**: `POST /api/checkout` (auth: `A`)
  5. **B-047-order**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận đơn hàng có quantity=2 và total_amount == p1 * 2.
  6. **B-047-cart-after**: `GET /api/cart` (auth: `A`) — Xác nhận giỏ hàng rỗng sau checkout.
- **Assertions:**
  - **B-047-AS1** (step `B-047-cart-before`, oracles: `OR-B-CART-MERGE`, coverage: `dom:cart_add_same_item_twice`): Thêm cùng P1 hai lần gộp thành 1 dòng quantity=2 trong giỏ (FR-07). | Expected: `{"cart_line_count":1,"item_quantity":2}` | Note: Snapshot trước checkout.
  - **B-047-AS2** (step `B-047-order`, oracles: `OR-B-CART-MERGE`, coverage: `dom:cart_add_same_item_twice`): Đơn hàng tạo ra có quantity=2 và total_amount == p1 * 2. | Expected: `{"item_quantity":2,"total_amount":"{{p1 * 2}}","status":"pending"}` | Note: FR-07 + FR-08.
  - **B-047-AS3** (step `B-047-cart-after`, oracles: `OR-B-CART-MERGE`, coverage: `dom:cart_add_same_item_twice`): Giỏ hàng A rỗng sau checkout. | Expected: `{"cart_item_count":0}` | Note: FR-08.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-048"></a>

### B-048 — Checkout với địa chỉ giao hàng khác địa chỉ mặc định trong profile

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-ORDER-INIT` | **Risks:** `R-B-05` | **Gaps:** `GAP-B-13`
- **Coverage References:** `dom:shipping_address_persistence`
- **Preconditions:** Actor A độc lập; thiết lập hồ sơ mặc định shipping_address = "Địa chỉ mặc định Profile A" qua PUT /api/users/me + GET xác nhận; nạp P1 qty=1 vào giỏ A.
- **Data:** `{"actor":"A","profile_address":"Địa chỉ mặc định Profile A","body":{"total_amount":"{{cartTotal}}","shipping_address":"789 Điện Biên Phủ, Q3, TP.HCM (Đơn riêng)"}}`
- **Steps:**
  1. **B-048-setup**:  — Cập nhật profile A có shipping_address mặc định, GET /api/users/me xác nhận baseline và nạp P1 qty=1 vào giỏ A.
  2. **B-048-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-048-order**: `GET /api/orders/{{order.id}}` (auth: `A`) — Kiểm tra shipping_address lưu trên đơn hàng.
  4. **B-048-profile**: `GET /api/users/me` (auth: `A`) — Kiểm tra địa chỉ mặc định trong hồ sơ A không bị ghi đè.
- **Assertions:**
  - **B-048-AS1** (step `B-048-order`, oracles: `OR-B-SHIPPING-ADDR-DERIVED`, coverage: `dom:shipping_address_persistence`): Đơn hàng lưu chính xác địa chỉ giao hàng được gửi trong request checkout. | Expected: `{"shipping_address":"789 Điện Biên Phủ, Q3, TP.HCM (Đơn riêng)"}` | Note: Kỳ vọng nghiệp vụ suy diễn cần xác nhận (GAP-B-13).
  - **B-048-AS2** (step `B-048-profile`, oracles: `OR-B-SHIPPING-ADDR-DERIVED`, coverage: `dom:shipping_address_persistence`): Địa chỉ giao hàng mặc định trong hồ sơ A vẫn giữ nguyên không bị ghi đè. | Expected: `{"shipping_address":"Địa chỉ mặc định Profile A"}` | Note: GAP-B-13.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-049"></a>

### B-049 — Gửi đồng thời hai request checkout trên cùng một giỏ hàng (concurrency risk)

- **Origin:** `HUMAN` | **Design basis:** `RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `B-CART-CLEAR` | **Risks:** `R-B-02`, `R-B-03` | **Gaps:** `GAP-B-14`
- **Coverage References:** `st:concurrent_checkout_risk`
- **Preconditions:** Actor A độc lập; nạp P1 qty=1 vào giỏ A; chụp snapshot số đơn trước attempt = N0.
- **Data:** `{"actor":"A","concurrency":2,"body":{"total_amount":"{{cartTotal}}","shipping_address":"123 Lê Lợi, Q1, TP.HCM"}}`
- **Steps:**
  1. **B-049-setup**:  — Đăng nhập A, nạp P1 qty=1 vào giỏ A, chụp snapshot số đơn ban đầu.
  2. **B-049-concurrent**: `POST /api/checkout` (auth: `A`) — Bắn đồng thời 2 request POST /api/checkout song song (Promise.all) trên cùng giỏ A với X-Student-Id: 23120355.
  3. **B-049-orders**: `GET /api/orders/my-orders` (auth: `A`) — Đếm số đơn mới phát sinh sau 2 request đồng thời.
  4. **B-049-cart**: `GET /api/cart` (auth: `A`) — Kiểm tra giỏ hàng A rỗng.
- **Assertions:**
  - **B-049-AS1** (step `B-049-orders`, oracles: `OR-B-CONCURRENCY-RISK`, coverage: `st:concurrent_checkout_risk`): Không tạo 2 đơn hàng từ cùng một giỏ hàng ban đầu (số đơn mới <= 1). | Expected: `{"max_new_order_count_delta":1}` | Note: Risk-based oracle cần xác nhận (GAP-B-14).
  - **B-049-AS2** (step `B-049-cart`, oracles: `OR-B-CONCURRENCY-RISK`, coverage: `st:concurrent_checkout_risk`): Giỏ hàng A rỗng sau khi 1 request thành công. | Expected: `{"cart_item_count":0}` | Note: Ghi nhận response cả 2 request đồng thời.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-050"></a>

### B-050 — Checkout với token A khi giỏ A trống, giỏ B có sản phẩm và client gửi tổng tiền của B

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `security, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-SERVER-TOTAL`, `B-OWNERSHIP` | **Risks:** `R-B-01`, `R-B-02`, `R-B-03` | **Gaps:** `GAP-B-02`, `GAP-B-03`
- **Coverage References:** `sec:empty_cart_cross_owner_tamper`
- **Preconditions:** Actor A và B độc lập; giỏ A rỗng; giỏ B có P2 qty=1 (cartTotalB = p2); chụp snapshot đơn hàng & giỏ hàng của cả A và B.
- **Data:** `{"actor":"A","cartA":[],"cartB":[{"product":"P2","quantity":1}],"body":{"total_amount":"{{cartTotalB}}","shipping_address":"Địa chỉ A"}}`
- **Steps:**
  1. **B-050-setup**:  — Đăng nhập A (giỏ rỗng) và B (nạp P2 qty=1, cartTotalB = p2); chụp snapshot giỏ B và đơn hàng A/B.
  2. **B-050-checkout**: `POST /api/checkout` (auth: `A`)
  3. **B-050-ordersA**: `GET /api/orders/my-orders` (auth: `A`) — Kiểm tra A không tạo được đơn mang sản phẩm/tổng tiền của B.
  4. **B-050-ordersB**: `GET /api/orders/my-orders` (auth: `B`) — Kiểm tra B không phát sinh đơn mới.
  5. **B-050-cartB**: `GET /api/cart` (auth: `B`) — So sánh product ID, quantity, price của giỏ B trước/sau.
- **Assertions:**
  - **B-050-AS1** (step `B-050-ordersA`, oracles: `OR-B-SERVER-TOTAL, OR-B-OWNERSHIP`, coverage: `sec:empty_cart_cross_owner_tamper`): Không tạo đơn hàng cho A mang total_amount == cartTotalB hoặc chứa sản phẩm của B. | Expected: `{"forbidden_persisted_total":"{{cartTotalB}}","contains_actorB_items":false}` | Note: Kết hợp empty cart + price tampering + ownership.
  - **B-050-AS2** (step `B-050-ordersB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:empty_cart_cross_owner_tamper`): Không phát sinh đơn hàng mới cho B. | Expected: `{"actorB_new_order_count_delta":0}` | Note: FR-11.
  - **B-050-AS3** (step `B-050-cartB`, oracles: `OR-B-OWNERSHIP`, coverage: `sec:empty_cart_cross_owner_tamper`): Giỏ hàng của B giữ nguyên chính xác product ID, quantity, price. | Expected: `{"actorB_cart_exact_match_before_after":["product_id","quantity","price"]}` | Note: Cô lập giỏ hàng.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-051"></a>

### B-051 — FR-10 Valid transition: Admin chuyển đơn từ confirmed → canceled (TR-05-ADMIN)

- **Origin:** `HUMAN` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-VALID` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:tr_confirmed_canceled_admin`
- **Preconditions:** Actor A độc lập checkout tạo đơn pending; Admin xác nhận đơn sang confirmed và GET xác nhận status=confirmed.
- **Data:** `{"actorA":"A","actorAdmin":"ADMIN","body":{"status":"canceled"}}`
- **Steps:**
  1. **B-051-setup**:  — Actor A checkout tạo đơn mới (pending), Admin chuyển sang confirmed; GET xác nhận status=confirmed.
  2. **B-051-cancel**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-051-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái đơn chuyển sang canceled.
- **Assertions:**
  - **B-051-AS1** (step `B-051-verify`, oracles: `OR-B-STATE-VALID`, coverage: `st:tr_confirmed_canceled_admin`): Admin chuyển đơn từ confirmed sang canceled thành công. | Expected: `{"status":"canceled"}` | Note: TR-05-ADMIN theo sơ đồ FR-10.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="b-052"></a>

### B-052 — FR-10 Cấm đi ngược trạng thái: Admin chuyển đơn từ shipping → pending (INV-04-BACK-S2P)

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `B-STATE-GUARD` | **Risks:** `R-B-08` | **Gaps:** —
- **Coverage References:** `st:inv_backward_shipping_pending`
- **Preconditions:** Đơn độc lập đạt trạng thái shipping qua chuỗi hợp lệ pending → confirmed → shipping; GET xác nhận status=shipping.
- **Data:** `{"actorA":"A","actorAdmin":"ADMIN","body":{"status":"pending"}}`
- **Steps:**
  1. **B-052-setup**:  — Setup đơn độc lập ở trạng thái shipping; GET xác nhận status=shipping.
  2. **B-052-attempt**: `PUT /api/admin/orders/{{order.id}}/status` (auth: `ADMIN`)
  3. **B-052-verify**: `GET /api/orders/{{order.id}}` (auth: `A`) — Xác nhận trạng thái giữ nguyên shipping.
- **Assertions:**
  - **B-052-AS1** (step `B-052-attempt`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_shipping_pending`): Attempt shipping→pending bị từ chối bằng lỗi client hợp lệ (4xx, không 2xx/5xx) kèm thông báo lỗi phù hợp theo FR-10. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-10.
  - **B-052-AS2** (step `B-052-verify`, oracles: `OR-B-STATE-INVALID`, coverage: `st:inv_backward_shipping_pending`): Trạng thái đơn hàng giữ nguyên shipping. | Expected: `{"status":"shipping"}` | Note: State persistence check.
- **Cleanup:** Dùng actor A/B disposable độc lập cho mỗi case; chụp snapshot trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

