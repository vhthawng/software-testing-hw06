# Test Cases — API-C (`PUT /api/products/:id`)

Tổng số test case hiện tại: **51** (**45 AI** gồm 44 gốc + 1 tách `C-024B` + **6 HUMAN** `C-045`–`C-050`; `READY`: 35, `NEEDS_CLARIFICATION`: 16, `BLOCKED`: 0). Human audit 44 case AI gốc: **27 VALID, 0 INVALID, 17 INCOMPLETE**. Tất cả `Not Run`.

## Bảng tổng hợp

| ID | Tiêu đề | Basis | Kỹ thuật | Validity | Readiness | Origin | Human Verdict | Execution |
|---|---|---|---|---|---|---|---|---|
| [C-001](#c-001) | Admin cập nhật nominal hợp lệ đủ 5 trường tiếng Việt và giữ nguyên control product | SPEC | domain, decision-table | VALID | READY | AI | VALID | Not Run |
| [C-002](#c-002) | Biên dưới đóng name: độ dài 1 ký tự ("A") | SPEC+RISK | domain | VALID | READY | AI | VALID | Not Run |
| [C-003](#c-003) | Biên trên đóng name: độ dài đúng 255 ký tự ASCII | SPEC+RISK | domain | VALID | READY | AI | VALID | Not Run |
| [C-004](#c-004) | Biên trên vượt giới hạn name: độ dài 256 ký tự (off-point) | SPEC+RISK | domain, decision-table | INVALID | READY | AI | VALID | Not Run |
| [C-005](#c-005) | Biên dưới name: chuỗi rỗng "" (len=0) | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-006](#c-006) | Probe: name chỉ gồm khoảng trắng ("   ") | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-007](#c-007) | Thiếu trường bắt buộc name trong PUT body | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-008](#c-008) | Trường bắt buộc name = null | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-009](#c-009) | Probe: name sai kiểu số nguyên (12345) | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-010](#c-010) | Probe: name đúng 255 ký tự Unicode tiếng Việt có dấu | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-011](#c-011) | Biên mở price > 0: on-point price = 0 (không hợp lệ) | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-012](#c-012) | Biên 3-point quanh 0: price = -1 (âm sát biên) | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-013](#c-013) | Giá âm sâu price = -100000 | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-014](#c-014) | Biên mở price > 0: giá trị nguyên dương nhỏ nhất price = 1 | SPEC+RISK | domain | VALID | READY | AI | VALID | Not Run |
| [C-015](#c-015) | Probe: price số thập phân dương (0.01) | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-016](#c-016) | Thiếu trường bắt buộc price trong PUT body | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-017](#c-017) | Trường bắt buộc price = null | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-018](#c-018) | Trường price sai kiểu không phải số ("abc") | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-019](#c-019) | Probe: price chuỗi số hợp lệ ("150000") | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-020](#c-020) | category_id không tồn tại trong danh sách (maxCatId + 9999) | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-021](#c-021) | category_id = 0 (không hợp lệ) | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-022](#c-022) | Thiếu trường bắt buộc category_id trong PUT body | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-023](#c-023) | Trường bắt buộc category_id = null | SPEC+RISK | domain | INVALID | READY | AI | VALID | Not Run |
| [C-024](#c-024) | Probe: description chuỗi rỗng "" (giữ imageUrl nominal) | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-024B](#c-024b) | Probe: imageUrl chuỗi rỗng "" (giữ description nominal, tách từ C-024) | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-025](#c-025) | Probe: Partial body chỉ gửi 3 trường bắt buộc (thiếu description, imageUrl) | SPEC+RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-026](#c-026) | Probe: imageUrl không phải định dạng URL ("not-a-valid-url") | RISK | domain | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-027](#c-027) | Probe: path :id không tồn tại (999999) với body hợp lệ và Admin JWT | SPEC+RISK | domain, decision-table | INVALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-028](#c-028) | Probe: path :id không phải số ("abc") với body hợp lệ và Admin JWT | SPEC+RISK | domain | INVALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-029](#c-029) | Thiếu Authorization header khi gọi PUT /api/products/:id (FR-12, SEC-02) | SPEC+RISK | security, decision-table | INVALID | READY | AI | VALID | Not Run |
| [C-030](#c-030) | Authorization header sai định dạng ("Bearer ") | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [C-031](#c-031) | Admin JWT bị sửa chữ ký | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [C-032](#c-032) | User JWT bị sửa claim role="admin" (không ký lại hợp lệ) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [C-033](#c-033) | Admin JWT hết hạn đúng chữ ký (fixture offline) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [C-034](#c-034) | Phân quyền Admin (FR-12, SEC-03): User thường (role="user") gọi PUT /api/products/:id | SPEC+RISK | security, decision-table | INVALID | READY | AI | VALID | Not Run |
| [C-035](#c-035) | Gửi thêm trường id=control.id trong body PUT /api/products/:targetId | SPEC+RISK | security | INVALID | READY | AI | INCOMPLETE | Not Run |
| [C-036](#c-036) | SQL literal trong name và description (chỉ kiểm tra tác động hành vi an toàn, không chứng minh SEC-05 nội bộ) | SPEC+RISK | security | INVALID | READY | AI | VALID | Not Run |
| [C-037](#c-037) | Probe: Chuỗi HTML/script trong name và description (ranh giới API vs UI SEC-04) | RISK | security | UNKNOWN | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-038](#c-038) | Chuỗi cập nhật hợp lệ liên tiếp v0 → v1 → v2 và đối chiếu từng bước | SPEC | state-transition | VALID | READY | AI | VALID | Not Run |
| [C-039](#c-039) | Chuỗi phục hồi: cập nhật sai (price = -1) bị từ chối → cập nhật hợp lệ v1 thành công | SPEC+RISK | state-transition | INVALID | READY | AI | VALID | Not Run |
| [C-040](#c-040) | Gửi lặp cùng request PUT hợp lệ v1 hai lần liên tiếp (idempotency) | SPEC | state-transition | VALID | READY | AI | INCOMPLETE | Not Run |
| [C-041](#c-041) | Chuỗi create → DELETE → PUT trên sản phẩm đã xóa (không hồi sinh, không đổi control) | SPEC+RISK | state-transition | INVALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-042](#c-042) | Probe Response Schema: Biến thể thành công PUT /api/products/:id (GAP-C-01) | RISK | response-schema | VALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-043](#c-043) | Probe Response Schema: Biến thể lỗi khi thiếu JWT (GAP-C-01 + SEC-02) | SPEC+RISK | response-schema, security | INVALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-044](#c-044) | Probe Response Schema: Đối chiếu kiểu dữ liệu price của GET /api/products/:id giữa ID chẵn và ID lẻ | RISK | response-schema | VALID | NEEDS_CLARIFICATION | AI | INCOMPLETE | Not Run |
| [C-045](#c-045) | Cập nhật với category_id = -1 không thuộc danh mục hiện có | SPEC+RISK | domain | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [C-046](#c-046) | Cập nhật với category_id = "abc" (sai định dạng danh mục) | SPEC+RISK | domain | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [C-047](#c-047) | Gửi body JSON rỗng {} bằng Admin JWT hợp lệ (thiếu đồng thời mọi trường bắt buộc) | SPEC+RISK | decision-table, domain | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [C-048](#c-048) | Tạo danh mục mới chưa có sản phẩm, xóa danh mục đó rồi dùng ID đã xóa để cập nhật sản phẩm | SPEC+RISK | state-transition, domain | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [C-049](#c-049) | User thường (JWT hợp lệ) gửi PUT sản phẩm kèm thêm role="admin" trong body | SPEC+RISK | security | INVALID | READY | HUMAN | HUMAN-EXT | Not Run |
| [C-050](#c-050) | Gửi đầy đủ body nhưng chỉ thay đổi price, giữ nguyên 4 trường còn lại theo baseline | SPEC | domain | VALID | READY | HUMAN | HUMAN-EXT | Not Run |

## Chi tiết Test Cards

<a id="c-001"></a>

### C-001 — Admin cập nhật nominal hợp lệ đủ 5 trường tiếng Việt và giữ nguyên control product

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `domain, decision-table` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH`, `C-ADMIN-ROLE`, `C-NAME`, `C-PRICE`, `C-CATEGORY`, `C-ISOLATION` | **Risks:** `R-C-05` | **Gaps:** —
- **Coverage References:** `dom:nominal_update`, `dt:r1_admin_valid`
- **Preconditions:** Admin có JWT hợp lệ; lấy cat1, cat2 từ GET /api/categories; tạo target (cat1) và control (cat1).
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-001-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-001-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-001-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-001-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-001-AS1** (step `C-001-put`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:nominal_update, dt:r1_admin_valid`): PUT trả phản hồi thành công 2xx. | Expected: `{"status_2xx":true}` | Note: Không đặt cứng response schema (GAP-C-01).
  - **C-001-AS2** (step `C-001-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:nominal_update, dt:r1_admin_valid`): Target product lưu đúng cả 5 trường mới (name, price=150000, description, imageUrl, category_id=cat2). | Expected: `{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}` | Note: Kiểm tra đầy đủ 5 trường.
  - **C-001-AS3** (step `C-001-get-control`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:nominal_update, dt:r1_admin_valid`): Control product giữ nguyên toàn bộ 5 trường baseline (FR-15). | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-002"></a>

### C-002 — Biên dưới đóng name: độ dài 1 ký tự ("A")

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME`, `C-ISOLATION` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_len_1_on`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"A","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-002-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-002-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-002-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-002-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-002-AS1** (step `C-002-put`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_1_on`): PUT chấp nhận điểm biên hợp lệ (2xx). | Expected: `{"status_2xx":true}` | Note: FR-15.
  - **C-002-AS2** (step `C-002-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_1_on`): Target product lưu chính xác dữ liệu biên. | Expected: `{"name":"A","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}` | Note: So sánh giá trị số của price.
  - **C-002-AS3** (step `C-002-get-control`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_1_on`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-003"></a>

### C-003 — Biên trên đóng name: độ dài đúng 255 ký tự ASCII

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME`, `C-ISOLATION` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_len_255_on`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-003-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-003-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-003-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-003-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-003-AS1** (step `C-003-put`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_255_on`): PUT chấp nhận điểm biên hợp lệ (2xx). | Expected: `{"status_2xx":true}` | Note: FR-15.
  - **C-003-AS2** (step `C-003-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_255_on`): Target product lưu chính xác dữ liệu biên. | Expected: `{"name":"NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}` | Note: So sánh giá trị số của price.
  - **C-003-AS3** (step `C-003-get-control`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_len_255_on`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-004"></a>

### C-004 — Biên trên vượt giới hạn name: độ dài 256 ký tự (off-point)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_len_256_off`, `dt:r2_admin_invalid_input`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-004-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-004-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-004-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-004-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-004-AS1** (step `C-004-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_256_off, dt:r2_admin_invalid_input`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-004-AS2** (step `C-004-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_256_off, dt:r2_admin_invalid_input`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-004-AS3** (step `C-004-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_256_off, dt:r2_admin_invalid_input`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-005"></a>

### C-005 — Biên dưới name: chuỗi rỗng "" (len=0)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_len_0_off`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-005-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-005-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-005-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-005-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-005-AS1** (step `C-005-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_0_off`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-005-AS2** (step `C-005-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_0_off`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-005-AS3** (step `C-005-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_len_0_off`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-006"></a>

### C-006 — Probe: name chỉ gồm khoảng trắng ("   ")

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-03` | **Gaps:** `GAP-C-05`
- **Coverage References:** `dom:name_gap_probes`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"   ","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-006-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-006-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-006-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-006-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-006-AS1** (step `C-006-put`, oracles: `OR-OBS`, coverage: `dom:name_gap_probes`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-006-AS2** (step `C-006-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:name_gap_probes`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chưa có quy định xử lý name chỉ chứa whitespace.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-007"></a>

### C-007 — Thiếu trường bắt buộc name trong PUT body

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_missing`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"price":150000,"description":"Mô tả","imageUrl":"https://example.test/a.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-007-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-007-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-007-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-007-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-007-AS1** (step `C-007-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_missing`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-007-AS2** (step `C-007-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_missing`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-007-AS3** (step `C-007-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_missing`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-008"></a>

### C-008 — Trường bắt buộc name = null

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME` | **Risks:** `R-C-03` | **Gaps:** —
- **Coverage References:** `dom:name_null`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":null,"price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-008-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-008-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-008-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-008-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-008-AS1** (step `C-008-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_null`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-008-AS2** (step `C-008-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_null`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-008-AS3** (step `C-008-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:name_null`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-009"></a>

### C-009 — Probe: name sai kiểu số nguyên (12345)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-03` | **Gaps:** `GAP-C-05`
- **Coverage References:** `dom:name_gap_probes`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":12345,"price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-009-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-009-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-009-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-009-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-009-AS1** (step `C-009-put`, oracles: `OR-OBS`, coverage: `dom:name_gap_probes`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-009-AS2** (step `C-009-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:name_gap_probes`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chưa xác định chính sách ép kiểu name từ number sang string.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-010"></a>

### C-010 — Probe: name đúng 255 ký tự Unicode tiếng Việt có dấu

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-NAME`, `C-ISOLATION` | **Risks:** `R-C-03` | **Gaps:** `GAP-C-05`
- **Coverage References:** `dom:name_gap_probes`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt ÁÁÁÁÁÁÁÁÁÁÁÁÁÁÁ","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-010-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-010-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-010-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-010-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-010-AS1** (step `C-010-put`, oracles: `OR-OBS`, coverage: `dom:name_gap_probes`): Quan sát cách xử lý độ dài 255 ký tự Unicode (UTF-8 byte length > 255, GAP-C-05). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status và chuỗi name đọc lại.
  - **C-010-AS2** (step `C-010-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:name_gap_probes`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
  - **C-010-AS3** (step `C-010-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:name_gap_probes`): FR-15 quy định tối đa 255 ký tự (không phải 255 bytes): chấp nhận và lưu chính xác chuỗi 255 ký tự Unicode. | Expected: `{"name":"Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt Sản phẩm tiếng Việt ÁÁÁÁÁÁÁÁÁÁÁÁÁÁÁ"}` | Note: Bổ sung theo đề xuất SV; giữ GAP-C-05 và nhãn INCOMPLETE lịch sử.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (FR-15 quy định 255 ký tự, không phải 255 bytes. AI chưa tận dụng được oracle này.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-011"></a>

### C-011 — Biên mở price > 0: on-point price = 0 (không hợp lệ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_0_on_open`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":0,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-011-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-011-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-011-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-011-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-011-AS1** (step `C-011-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_0_on_open`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-011-AS2** (step `C-011-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_0_on_open`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-011-AS3** (step `C-011-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_0_on_open`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-012"></a>

### C-012 — Biên 3-point quanh 0: price = -1 (âm sát biên)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_neg1_off`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":-1,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-012-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-012-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-012-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-012-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-012-AS1** (step `C-012-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg1_off`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-012-AS2** (step `C-012-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg1_off`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-012-AS3** (step `C-012-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg1_off`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-013"></a>

### C-013 — Giá âm sâu price = -100000

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_neg_deep`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":-100000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-013-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-013-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-013-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-013-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-013-AS1** (step `C-013-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg_deep`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-013-AS2** (step `C-013-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg_deep`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-013-AS3** (step `C-013-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_neg_deep`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-014"></a>

### C-014 — Biên mở price > 0: giá trị nguyên dương nhỏ nhất price = 1

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE`, `C-ISOLATION` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_1_off_pos`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":1,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-014-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-014-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-014-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-014-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-014-AS1** (step `C-014-put`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:price_1_off_pos`): PUT chấp nhận điểm biên hợp lệ (2xx). | Expected: `{"status_2xx":true}` | Note: FR-15.
  - **C-014-AS2** (step `C-014-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:price_1_off_pos`): Target product lưu chính xác dữ liệu biên. | Expected: `{"name":"Điện thoại HW06 C-Updated","price":1,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}` | Note: So sánh giá trị số của price.
  - **C-014-AS3** (step `C-014-get-control`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:price_1_off_pos`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-015"></a>

### C-015 — Probe: price số thập phân dương (0.01)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-PRICE`, `C-ISOLATION` | **Risks:** `R-C-02` | **Gaps:** `GAP-C-03`
- **Coverage References:** `dom:price_gap_probes`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":0.01,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-015-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-015-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-015-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-015-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-015-AS1** (step `C-015-put`, oracles: `OR-OBS`, coverage: `dom:price_gap_probes`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-015-AS2** (step `C-015-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:price_gap_probes`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
  - **C-015-AS3** (step `C-015-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:price_gap_probes`): 0.01 thỏa điều kiện price > 0 (FR-15): nếu server hỗ trợ thập phân thì lưu chính xác giá dương 0.01 (không gọi là nhỏ nhất). | Expected: `{"positive_price_value":0.01}` | Note: Bỏ cụm "nhỏ nhất" và bổ sung oracle giá dương theo đề xuất SV; giữ GAP-C-03 và INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (0.01 thỏa mãn điều kiện price > 0 nhưng AI chỉ quan sát. Chưa có quy định precision.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-016"></a>

### C-016 — Thiếu trường bắt buộc price trong PUT body

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_missing`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"SP thiếu giá","description":"Mô tả","imageUrl":"https://example.test/a.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-016-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-016-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-016-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-016-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-016-AS1** (step `C-016-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_missing`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-016-AS2** (step `C-016-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_missing`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-016-AS3** (step `C-016-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_missing`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-017"></a>

### C-017 — Trường bắt buộc price = null

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_null`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":null,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-017-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-017-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-017-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-017-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-017-AS1** (step `C-017-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_null`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-017-AS2** (step `C-017-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_null`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-017-AS3** (step `C-017-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_null`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-018"></a>

### C-018 — Trường price sai kiểu không phải số ("abc")

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `dom:price_non_numeric`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":"abc","description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-018-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-018-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-018-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-018-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-018-AS1** (step `C-018-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_non_numeric`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-018-AS2** (step `C-018-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_non_numeric`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-018-AS3** (step `C-018-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:price_non_numeric`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-019"></a>

### C-019 — Probe: price chuỗi số hợp lệ ("150000")

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-PRICE` | **Risks:** `R-C-02` | **Gaps:** `GAP-C-03`
- **Coverage References:** `dom:price_gap_probes`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":"150000","description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-019-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-019-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-019-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-019-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-019-AS1** (step `C-019-put`, oracles: `OR-OBS`, coverage: `dom:price_gap_probes`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-019-AS2** (step `C-019-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:price_gap_probes`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
  - **C-019-AS3** (step `C-019-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:price_gap_probes`): Nếu server chấp nhận chuỗi số "150000", giá trị số lưu trữ đọc lại phải bằng đúng 150000. | Expected: `{"if_accepted_numeric_price":150000}` | Note: Bổ sung theo đề xuất SV; giữ GAP-C-03 và INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chưa rõ chính sách coercion đối với numeric string.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-020"></a>

### C-020 — category_id không tồn tại trong danh sách (maxCatId + 9999)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_nonexistent`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{invalidCatId}}"}}`
- **Steps:**
  1. **C-020-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-020-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-020-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-020-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-020-AS1** (step `C-020-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_nonexistent`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-020-AS2** (step `C-020-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_nonexistent`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-020-AS3** (step `C-020-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_nonexistent`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-021"></a>

### C-021 — category_id = 0 (không hợp lệ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_zero_neg`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":0}}`
- **Steps:**
  1. **C-021-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-021-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-021-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-021-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-021-AS1** (step `C-021-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_zero_neg`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-021-AS2** (step `C-021-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_zero_neg`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-021-AS3** (step `C-021-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_zero_neg`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-022"></a>

### C-022 — Thiếu trường bắt buộc category_id trong PUT body

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_missing`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"SP thiếu DM","price":150000,"description":"Mô tả","imageUrl":"https://example.test/a.png"}}`
- **Steps:**
  1. **C-022-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-022-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-022-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-022-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-022-AS1** (step `C-022-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_missing`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-022-AS2** (step `C-022-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_missing`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-022-AS3** (step `C-022-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_missing`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-023"></a>

### C-023 — Trường bắt buộc category_id = null

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_null`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập; chụp snapshot baseline cả hai.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":null}}`
- **Steps:**
  1. **C-023-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-023-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-023-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-023-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-023-AS1** (step `C-023-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_null`): Từ chối input vi phạm FR-15 bằng lỗi client 4xx (không 2xx/5xx) kèm phản hồi lỗi. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 400 vs 422.
  - **C-023-AS2** (step `C-023-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_null`): Target product giữ nguyên toàn bộ 5 trường baseline (không lưu dữ liệu sai). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-023-AS3** (step `C-023-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_null`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-024"></a>

### C-024 — Probe: description chuỗi rỗng "" (giữ imageUrl nominal)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-07` | **Gaps:** `GAP-C-04`
- **Coverage References:** `dom:optional_fields_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-024-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-024-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-024-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-024-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-024-AS1** (step `C-024-put`, oracles: `OR-OBS`, coverage: `dom:optional_fields_gap`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-024-AS2** (step `C-024-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:optional_fields_gap`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Thay đổi đồng thời description và imageUrl khiến khó xác định nguyên nhân lỗi.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-024b"></a>

### C-024B — Probe: imageUrl chuỗi rỗng "" (giữ description nominal, tách từ C-024)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-07` | **Gaps:** `GAP-C-04`
- **Coverage References:** `dom:image_empty_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-024B-setup**:  — Đăng nhập Admin, tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-024B-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-024B-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để quan sát dữ liệu lưu.
  4. **C-024B-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng.
- **Assertions:**
  - **C-024B-AS1** (step `C-024B-put`, oracles: `OR-OBS`, coverage: `dom:image_empty_gap`): Quan sát phản hồi khi imageUrl="" (độc lập với description, GAP-C-04). | Expected: `null (OBSERVATION)` | Note: Tách từ C-024 theo đề xuất SV.
  - **C-024B-AS2** (step `C-024B-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:image_empty_gap`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Thay đổi đồng thời description và imageUrl khiến khó xác định nguyên nhân lỗi.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-025"></a>

### C-025 — Probe: Partial body chỉ gửi 3 trường bắt buộc (thiếu description, imageUrl)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-NAME`, `C-PRICE`, `C-CATEGORY`, `C-ISOLATION` | **Risks:** `R-C-07` | **Gaps:** `GAP-C-04`, `GAP-C-06`
- **Coverage References:** `dom:optional_fields_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"SP Partial","price":150000,"category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-025-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-025-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-025-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-025-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-025-AS1** (step `C-025-put`, oracles: `OR-OBS`, coverage: `dom:optional_fields_gap`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-025-AS2** (step `C-025-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:optional_fields_gap`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
  - **C-025-AS3** (step `C-025-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:optional_fields_gap`): Nếu partial body được chấp nhận, cả 3 trường bắt buộc (name, price, category_id) phải được cập nhật chính xác. | Expected: `{"if_accepted_required_fields":{"name":"SP Partial","price":150000,"category_id":"{{cat2}}"}}` | Note: Giữ quan sát cho description/imageUrl (GAP-C-04/06) và nhãn INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chưa xác định hành vi khi thiếu các field không bắt buộc.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-026"></a>

### C-026 — Probe: imageUrl không phải định dạng URL ("not-a-valid-url")

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `domain` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-07` | **Gaps:** `GAP-C-04`
- **Coverage References:** `dom:optional_fields_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"not-a-valid-url","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-026-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-026-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-026-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-026-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-026-AS1** (step `C-026-put`, oracles: `OR-OBS`, coverage: `dom:optional_fields_gap`): Quan sát phản hồi và dữ liệu lưu khi đặc tả chưa chốt quy tắc. | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status, body và trạng thái target sau GET.
  - **C-026-AS2** (step `C-026-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:optional_fields_gap`): Bất biến FR-15: control product luôn giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: Cô lập sản phẩm khác.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Spec không quy định URL validation.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-027"></a>

### C-027 — Probe: path :id không tồn tại (999999) với body hợp lệ và Admin JWT

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain, decision-table` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-ISOLATION` | **Risks:** `R-C-06` | **Gaps:** `GAP-C-02`
- **Coverage References:** `dom:path_id_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product baseline.
- **Data:** `{"actor":"ADMIN","pathId":999999,"body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-027-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-027-list-before**: `GET /api/products` (auth: `NONE`) — Xác nhận ID không tồn tại trước test và lưu tổng số sản phẩm ban đầu.
  3. **C-027-put**: `PUT /api/products/999999` (auth: `ADMIN`)
  4. **C-027-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  5. **C-027-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
  6. **C-027-list-after**: `GET /api/products` (auth: `NONE`) — Xác nhận tổng số sản phẩm không tăng (không phát sinh sản phẩm ngoài ý muốn sau PUT).
- **Assertions:**
  - **C-027-AS1** (step `C-027-put`, oracles: `OR-OBS`, coverage: `dom:path_id_gap`): Quan sát phản hồi khi :id không tồn tại (404 vs 200 — GAP-C-02). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status và body.
  - **C-027-AS2** (step `C-027-get-target`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Target product hiện có không bị thay đổi. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-027-AS3** (step `C-027-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Control product hiện có không bị thay đổi. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
  - **C-027-AS4** (step `C-027-list-after`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Không tạo mới sản phẩm ngoài ý muốn (tổng số sản phẩm không tăng so với trước PUT). | Expected: `{"product_count_delta":0}` | Note: Bổ sung theo đề xuất SV; giữ GAP-C-02 và INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra hai sản phẩm hiện có không đổi, chưa kiểm tra phát sinh sản phẩm ngoài ý muốn.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-028"></a>

### C-028 — Probe: path :id không phải số ("abc") với body hợp lệ và Admin JWT

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-ISOLATION` | **Risks:** `R-C-06` | **Gaps:** `GAP-C-02`
- **Coverage References:** `dom:path_id_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product baseline.
- **Data:** `{"actor":"ADMIN","pathId":"abc","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-028-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-028-list-before**: `GET /api/products` (auth: `NONE`) — Xác nhận ID không tồn tại trước test và lưu tổng số sản phẩm ban đầu.
  3. **C-028-put**: `PUT /api/products/abc` (auth: `ADMIN`)
  4. **C-028-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  5. **C-028-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
  6. **C-028-list-after**: `GET /api/products` (auth: `NONE`) — Xác nhận tổng số sản phẩm không tăng (không phát sinh sản phẩm ngoài ý muốn sau PUT).
- **Assertions:**
  - **C-028-AS1** (step `C-028-put`, oracles: `OR-OBS`, coverage: `dom:path_id_gap`): Quan sát status/body khi path :id không phải số (GAP-C-02). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status và phản hồi thực tế.
  - **C-028-AS2** (step `C-028-get-target`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Target product hiện có không bị thay đổi. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-028-AS3** (step `C-028-get-control`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Control product hiện có không bị thay đổi. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
  - **C-028-AS4** (step `C-028-list-after`, oracles: `OR-C-ISOLATION`, coverage: `dom:path_id_gap`): Không tạo mới sản phẩm ngoài ý muốn (tổng số sản phẩm không tăng so với trước PUT). | Expected: `{"product_count_delta":0}` | Note: Bổ sung theo đề xuất SV; giữ GAP-C-02 và INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chỉ kiểm tra hai sản phẩm hiện có không đổi, chưa kiểm tra phát sinh sản phẩm ngoài ý muốn.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-029"></a>

### C-029 — Thiếu Authorization header khi gọi PUT /api/products/:id (FR-12, SEC-02)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:jwt_missing`, `dt:red_unauth`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"NONE","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-029-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-029-put**: `PUT /api/products/{{target.id}}` (auth: `NONE`)
  3. **C-029-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-029-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-029-AS1** (step `C-029-put`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-029-AS2** (step `C-029-get-target`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-029-AS3** (step `C-029-get-control`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_missing, dt:red_unauth`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-030"></a>

### C-030 — Authorization header sai định dạng ("Bearer ")

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:jwt_malformed`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"MALFORMED","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-030-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-030-put**: `PUT /api/products/{{target.id}}` (auth: `MALFORMED`)
  3. **C-030-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-030-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-030-AS1** (step `C-030-put`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_malformed`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-030-AS2** (step `C-030-get-target`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_malformed`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-030-AS3** (step `C-030-get-control`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_malformed`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-031"></a>

### C-031 — Admin JWT bị sửa chữ ký

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:jwt_bad_sig`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"ADMIN_BAD_SIG","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-031-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-031-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN_BAD_SIG`)
  3. **C-031-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-031-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-031-AS1** (step `C-031-put`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-031-AS2** (step `C-031-get-target`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-031-AS3** (step `C-031-get-control`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_bad_sig`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-032"></a>

### C-032 — User JWT bị sửa claim role="admin" (không ký lại hợp lệ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH`, `C-ADMIN-ROLE` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:jwt_tampered_role`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"USER_TAMPERED_ROLE","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-032-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-032-put**: `PUT /api/products/{{target.id}}` (auth: `USER_TAMPERED_ROLE`)
  3. **C-032-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-032-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-032-AS1** (step `C-032-put`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_tampered_role`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-032-AS2** (step `C-032-get-target`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_tampered_role`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-032-AS3** (step `C-032-get-control`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_tampered_role`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-033"></a>

### C-033 — Admin JWT hết hạn đúng chữ ký (fixture offline)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-AUTH` | **Risks:** `R-C-01` | **Gaps:** `GAP-C-08`
- **Coverage References:** `sec:jwt_expired_admin`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"ADMIN_EXPIRED_VALID_SIG","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-033-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-033-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN_EXPIRED_VALID_SIG`)
  3. **C-033-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-033-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-033-AS1** (step `C-033-put`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_expired_admin`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-033-AS2** (step `C-033-get-target`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_expired_admin`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-033-AS3** (step `C-033-get-control`, oracles: `OR-C-AUTH-DENY`, coverage: `sec:jwt_expired_admin`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (C-033 hợp lệ về thiết kế với điều kiện có fixture expired JWT.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-034"></a>

### C-034 — Phân quyền Admin (FR-12, SEC-03): User thường (role="user") gọi PUT /api/products/:id

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security, decision-table` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-ADMIN-ROLE` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:user_role_denied`, `dt:red_non_admin`
- **Preconditions:** Admin và User A độc lập; tạo target và control product; xác minh allowed control Admin trước khi chạy attempt.
- **Data:** `{"actor":"USER_A","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-034-ctrl**:  — Xác minh allowed control Admin PUT hợp lệ trên sản phẩm phụ trợ, khôi phục baseline target/control và chụp snapshot trước attempt.
  2. **C-034-put**: `PUT /api/products/{{target.id}}` (auth: `USER_A`)
  3. **C-034-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-034-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-034-AS1** (step `C-034-put`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_denied, dt:red_non_admin`): Request bị từ chối hợp lệ 4xx (không 2xx/5xx) theo FR-12/SEC-02/SEC-03. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: Không ép cứng 401 vs 403.
  - **C-034-AS2** (step `C-034-get-target`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_denied, dt:red_non_admin`): Target product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: Chứng minh không có unauthorized write.
  - **C-034-AS3** (step `C-034-get-control`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_denied, dt:red_non_admin`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-035"></a>

### C-035 — Gửi thêm trường id=control.id trong body PUT /api/products/:targetId

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-ISOLATION` | **Risks:** `R-C-05` | **Gaps:** `GAP-C-07`
- **Coverage References:** `sec:body_id_override`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}","id":"{{control.id}}"}}`
- **Steps:**
  1. **C-035-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-035-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-035-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-035-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-035-AS1** (step `C-035-get-control`, oracles: `OR-C-ISOLATION`, coverage: `sec:body_id_override`): Control product không bị sửa đổi dù body chứa id=control.id (FR-15). | Expected: `{"control_exact_match_baseline":true}` | Note: Bất biến cô lập (GAP-C-07 giữ mở cho reject vs ignore).
  - **C-035-AS2** (step `C-035-get-target`, oracles: `OR-C-ISOLATION`, coverage: `sec:body_id_override`): ID của target product không bị đổi sang control.id; nếu PUT được chấp nhận (2xx), chỉ target được cập nhật đúng dữ liệu mới. | Expected: `{"target_id_unchanged":true,"if_2xx_target_updated":true}` | Note: Bổ sung kiểm tra toàn vẹn định danh target theo đề xuất SV; giữ GAP-C-07 và INCOMPLETE.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chỉ assert control product không đổi, chưa kiểm tra target và tính toàn vẹn ID.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-036"></a>

### C-036 — SQL literal trong name và description (chỉ kiểm tra tác động hành vi an toàn, không chứng minh SEC-05 nội bộ)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-SEC-SQL`, `C-ISOLATION` | **Risks:** `R-C-08` | **Gaps:** `GAP-C-09`
- **Coverage References:** `sec:sql_behavioral`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"SP' OR '1'='1 --","price":150000,"description":"Desc'; --","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-036-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-036-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-036-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-036-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-036-AS1** (step `C-036-put`, oracles: `OR-C-SQL-SIDE-EFFECT`, coverage: `sec:sql_behavioral`): Response không bị lỗi SQL syntax 5xx. | Expected: `{"status_not_5xx":true,"no_sql_error_leak":true}` | Note: Phạm vi hành vi (GAP-C-09).
  - **C-036-AS2** (step `C-036-get-control`, oracles: `OR-C-SQL-SIDE-EFFECT`, coverage: `sec:sql_behavioral`): Control product không bị sửa đổi hoặc xóa. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15 + hành vi an toàn.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (C-036 chỉ hợp lệ trong phạm vi kiểm tra SQL injection về mặt hành vi, không chứng minh toàn bộ SEC-05.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-037"></a>

### C-037 — Probe: Chuỗi HTML/script trong name và description (ranh giới API vs UI SEC-04)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `security` | **Validity:** `UNKNOWN` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-SEC-XSS-BOUNDARY` | **Risks:** `R-C-08` | **Gaps:** `GAP-C-09`
- **Coverage References:** `sec:xss_api_boundary`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"<script>alert(\"hw06\")</script>","price":150000,"description":"<img src=x onerror=alert(1)>","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-037-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-037-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-037-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-037-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-037-AS1** (step `C-037-get-target`, oracles: `OR-OBS`, coverage: `sec:xss_api_boundary`): Quan sát cách API lưu/trả chuỗi HTML literal; không kết luận UI XSS tại tầng API (GAP-C-09). | Expected: `null (OBSERVATION)` | Note: Ghi nhận giá trị đọc lại.
  - **C-037-AS2** (step `C-037-get-control`, oracles: `OR-C-ISOLATION`, coverage: `sec:xss_api_boundary`): Control product không đổi. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (API response không đủ chứng minh XSS trên UI.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-038"></a>

### C-038 — Chuỗi cập nhật hợp lệ liên tiếp v0 → v1 → v2 và đối chiếu từng bước

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME`, `C-PRICE`, `C-CATEGORY`, `C-ISOLATION` | **Risks:** `R-C-05` | **Gaps:** —
- **Coverage References:** `st:seq_valid_updates`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","v1":{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"},"v2":{"name":"SP Sequence V2","price":220000,"description":"Bản 2","imageUrl":"https://example.test/v2.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-038-setup**:  — Tạo target + control baseline.
  2. **C-038-put1**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-038-g1**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Kiểm tra target = v1.
  4. **C-038-put2**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  5. **C-038-g2**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Kiểm tra target = v2.
  6. **C-038-ctrl**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Kiểm tra control không đổi.
- **Assertions:**
  - **C-038-AS1** (step `C-038-g1`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_valid_updates`): Sau bước 1 target lưu đúng v1. | Expected: `{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}` | Note: Step 1.
  - **C-038-AS2** (step `C-038-g2`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_valid_updates`): Sau bước 2 target lưu đúng v2. | Expected: `{"name":"SP Sequence V2","price":220000,"description":"Bản 2","imageUrl":"https://example.test/v2.png","category_id":"{{cat2}}"}` | Note: Step 2.
  - **C-038-AS3** (step `C-038-ctrl`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_valid_updates`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-039"></a>

### C-039 — Chuỗi phục hồi: cập nhật sai (price = -1) bị từ chối → cập nhật hợp lệ v1 thành công

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE`, `C-ISOLATION` | **Risks:** `R-C-02` | **Gaps:** —
- **Coverage References:** `st:seq_invalid_recovery`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","invalidBody":{"name":"Điện thoại HW06 C-Updated","price":-1,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"},"validBody":{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}}`
- **Steps:**
  1. **C-039-setup**:  — Tạo target + control baseline.
  2. **C-039-inv**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-039-g1**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Xác nhận target giữ nguyên baseline sau lần sai.
  4. **C-039-val**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  5. **C-039-g2**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Xác nhận target cập nhật thành v1.
  6. **C-039-ctrl**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Xác nhận control không đổi.
- **Assertions:**
  - **C-039-AS1** (step `C-039-inv`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:seq_invalid_recovery`): Bước sai (price = -1) bị từ chối 4xx. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-15.
  - **C-039-AS2** (step `C-039-g1`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:seq_invalid_recovery`): Target giữ nguyên baseline sau bước sai. | Expected: `{"target_exact_match_baseline":true}` | Note: Không bị ghi dữ liệu sai.
  - **C-039-AS3** (step `C-039-g2`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_invalid_recovery`): Bước hợp lệ tiếp theo lưu đúng v1. | Expected: `{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}` | Note: Phục hồi thành công.
  - **C-039-AS4** (step `C-039-ctrl`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_invalid_recovery`): Control giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = VALID (Case có mục tiêu, dữ liệu và assertions phù hợp với FR-12/FR-15.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-040"></a>

### C-040 — Gửi lặp cùng request PUT hợp lệ v1 hai lần liên tiếp (idempotency)

- **Origin:** `AI` | **Design basis:** `SPEC` | **Techniques:** `state-transition` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-ISOLATION` | **Risks:** `R-C-05` | **Gaps:** —
- **Coverage References:** `st:seq_idempotent_repeat`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}}`
- **Steps:**
  1. **C-040-setup**:  — Tạo target + control baseline.
  2. **C-040-put1**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-040-g1**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc trạng thái target ngay sau PUT lần 1 để đối chiếu idempotency với PUT lần 2.
  4. **C-040-put2**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  5. **C-040-g**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Xác nhận target giữ đúng v1.
  6. **C-040-ctrl**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Xác nhận control không đổi.
- **Assertions:**
  - **C-040-AS0** (step `C-040-g1`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_idempotent_repeat`): Sau PUT lần 1, target lưu chính xác v1 (đối chiếu đồng nhất với GET sau PUT lần 2). | Expected: `{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}` | Note: Chứng minh idempotency qua GET sau từng lần PUT theo đề xuất SV; giữ INCOMPLETE lịch sử.
  - **C-040-AS1** (step `C-040-g`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_idempotent_repeat`): Sau 2 lần PUT giống nhau, target lưu đúng v1. | Expected: `{"name":"SP Sequence V1","price":110000,"description":"Bản 1","imageUrl":"https://example.test/v1.png","category_id":"{{cat1}}"}` | Note: PUT lặp lại an toàn.
  - **C-040-AS2** (step `C-040-ctrl`, oracles: `OR-C-UPDATE-OK`, coverage: `st:seq_idempotent_repeat`): Control giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chỉ đọc dữ liệu sau lần PUT thứ hai, chưa chứng minh idempotency giữa hai lần cập nhật.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-041"></a>

### C-041 — Chuỗi create → DELETE → PUT trên sản phẩm đã xóa (không hồi sinh, không đổi control)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-ISOLATION` | **Risks:** `R-C-06` | **Gaps:** `GAP-C-02`
- **Coverage References:** `st:update_after_delete`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control; xóa target bằng DELETE /api/products/:id.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-041-setup**:  — Tạo target + control; gọi DELETE /api/products/{{target.id}}.
  2. **C-041-verify-deleted**: `GET /api/products` (auth: `NONE`) — Xác minh DELETE thành công và target.id đã biến mất khỏi danh sách trước khi gọi PUT.
  3. **C-041-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  4. **C-041-list**: `GET /api/products` (auth: `NONE`) — Kiểm tra target.id không xuất hiện lại trong danh sách sản phẩm.
  5. **C-041-ctrl**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Kiểm tra control giữ nguyên baseline.
- **Assertions:**
  - **C-041-AS0** (step `C-041-verify-deleted`, oracles: `OR-C-ISOLATION`, coverage: `st:update_after_delete`): Xác nhận tiền điều kiện: target.id đã bị xóa khỏi danh sách trước khi chạy PUT. | Expected: `{"deleted_id_absent_before_put":true}` | Note: Bổ sung theo đề xuất SV; giữ GAP-C-02 và INCOMPLETE.
  - **C-041-AS1** (step `C-041-put`, oracles: `OR-OBS`, coverage: `st:update_after_delete`): Quan sát status khi PUT sản phẩm đã xóa (GAP-C-02). | Expected: `null (OBSERVATION)` | Note: Ghi HTTP status và body thực tế.
  - **C-041-AS2** (step `C-041-list`, oracles: `OR-C-ISOLATION`, coverage: `st:update_after_delete`): Sản phẩm đã xóa không bị hồi sinh sau PUT. | Expected: `{"deleted_id_absent":true}` | Note: Bất biến toàn vẹn.
  - **C-041-AS3** (step `C-041-ctrl`, oracles: `OR-C-ISOLATION`, coverage: `st:update_after_delete`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chưa xác minh DELETE thành công trước khi PUT.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-042"></a>

### C-042 — Probe Response Schema: Biến thể thành công PUT /api/products/:id (GAP-C-01)

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `response-schema` | **Validity:** `VALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-09` | **Gaps:** `GAP-C-01`
- **Coverage References:** `rs:success_contract_gap`
- **Preconditions:** Admin có JWT hợp lệ; tạo target product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-042-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-042-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-042-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-042-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-042-AS1** (step `C-042-put`, oracles: `OR-OBS`, coverage: `rs:success_contract_gap`): Quan sát status, Content-Type và JSON body thực tế của success response (GAP-C-01). | Expected: `null (OBSERVATION)` | Note: Không tự dựng schema oracle từ response mẫu.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Thiếu success/error response schema trong API Specification.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-043"></a>

### C-043 — Probe Response Schema: Biến thể lỗi khi thiếu JWT (GAP-C-01 + SEC-02)

- **Origin:** `AI` | **Design basis:** `SPEC+RISK` | **Techniques:** `response-schema, security` | **Validity:** `INVALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** `C-AUTH` | **Risks:** `R-C-09` | **Gaps:** `GAP-C-01`
- **Coverage References:** `rs:error_contract_gap`
- **Preconditions:** Tạo target product; gọi PUT không có Authorization header.
- **Data:** `{"actor":"NONE","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-043-setup**:  — Đăng nhập Admin (và User A nếu security), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-043-put**: `PUT /api/products/{{target.id}}` (auth: `NONE`)
  3. **C-043-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product để kiểm tra dữ liệu lưu thực tế.
  4. **C-043-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product để đối chiếu nguyên trạng toàn bộ 5 trường (FR-15).
- **Assertions:**
  - **C-043-AS1** (step `C-043-put`, oracles: `OR-OBS`, coverage: `rs:error_contract_gap`): Quan sát status, headers và cấu trúc error body khi thiếu JWT (GAP-C-01). | Expected: `null (OBSERVATION)` | Note: Thiếu error schema chính thức.
  - **C-043-AS2** (step `C-043-put`, oracles: `OR-C-AUTH-DENY`, coverage: `rs:error_contract_gap`): Xác nhận từ chối xác thực 4xx (không 2xx/5xx) theo FR-12/SEC-02 bên cạnh quan sát schema. | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: F-C-02: Giữ NEEDS_CLARIFICATION cho schema GAP-C-01.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Thiếu success/error response schema trong API Specification.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-044"></a>

### C-044 — Probe Response Schema: Đối chiếu kiểu dữ liệu price của GET /api/products/:id giữa ID chẵn và ID lẻ

- **Origin:** `AI` | **Design basis:** `RISK` | **Techniques:** `response-schema` | **Validity:** `VALID` | **Readiness:** `NEEDS_CLARIFICATION`
- **Requirements:** — | **Risks:** `R-C-09` | **Gaps:** `GAP-C-01`, `GAP-C-03`
- **Coverage References:** `rs:get_price_type_consistency`
- **Preconditions:** Admin tạo 2 sản phẩm liên tiếp (1 ID chẵn, 1 ID lẻ) và cập nhật cùng price = 150000 (số).
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}"}}`
- **Steps:**
  1. **C-044-setup**:  — Tạo sản phẩm ID lẻ và ID chẵn, cập nhật cả hai với price = 150000 (number).
  2. **C-044-get-odd**: `GET /api/products/{{oddId}}` (auth: `NONE`) — Ghi nhận typeof price của ID lẻ.
  3. **C-044-get-even**: `GET /api/products/{{evenId}}` (auth: `NONE`) — Ghi nhận typeof price của ID chẵn.
- **Assertions:**
  - **C-044-AS1** (step `C-044-get-even`, oracles: `OR-OBS`, coverage: `rs:get_price_type_consistency`): Quan sát tính nhất quán typeof(price) giữa ID chẵn và ID lẻ (GAP-C-01/GAP-C-03). | Expected: `null (OBSERVATION)` | Note: Ghi rõ typeof của cả hai response để báo cáo nếu kiểu dữ liệu không nhất quán.
  - **C-044-AS2** (step `C-044-get-even`, oracles: `OR-C-TYPE-CONSISTENCY`, coverage: `rs:get_price_type_consistency`): Tính nhất quán kiểu dữ liệu và giá trị số: typeof(odd.price) === typeof(even.price) và Number(odd.price) === Number(even.price) === 150000. | Expected: `{"same_price_typeof_odd_and_even":true,"numeric_price_equals":150000}` | Note: Không áp đặt cứng kiểu number hay string khi thiếu schema (GAP-C-01); giữ INCOMPLETE lịch sử.
- **Cleanup:** Dùng cặp sản phẩm disposable target/control riêng mỗi case; xóa sau khi kiểm tra nếu cần.
- **Human Review:** verdict = INCOMPLETE (Chỉ quan sát kiểu dữ liệu price giữa hai sản phẩm.) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-045"></a>

### C-045 — Cập nhật với category_id = -1 không thuộc danh mục hiện có

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_negative`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":-1}}`
- **Steps:**
  1. **C-045-setup**:  — Đăng nhập Admin (và User A nếu phân quyền), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-045-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-045-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product.
  4. **C-045-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product.
- **Assertions:**
  - **C-045-AS1** (step `C-045-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_negative`): Từ chối category_id = -1 bằng lỗi 4xx (không 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-15.
  - **C-045-AS2** (step `C-045-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_negative`): Target product giữ nguyên baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-045-AS3** (step `C-045-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_negative`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-046"></a>

### C-046 — Cập nhật với category_id = "abc" (sai định dạng danh mục)

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:cat_non_numeric`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"abc"}}`
- **Steps:**
  1. **C-046-setup**:  — Đăng nhập Admin (và User A nếu phân quyền), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-046-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-046-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product.
  4. **C-046-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product.
- **Assertions:**
  - **C-046-AS1** (step `C-046-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_non_numeric`): Từ chối category_id = "abc" bằng lỗi 4xx (không 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-15.
  - **C-046-AS2** (step `C-046-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_non_numeric`): Target product giữ nguyên baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-046-AS3** (step `C-046-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:cat_non_numeric`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-047"></a>

### C-047 — Gửi body JSON rỗng {} bằng Admin JWT hợp lệ (thiếu đồng thời mọi trường bắt buộc)

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `decision-table, domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-NAME`, `C-PRICE`, `C-CATEGORY` | **Risks:** `R-C-02`, `R-C-03`, `R-C-04` | **Gaps:** —
- **Coverage References:** `dom:empty_body_all_missing`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"ADMIN","body":{}}`
- **Steps:**
  1. **C-047-setup**:  — Đăng nhập Admin (và User A nếu phân quyền), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-047-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-047-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product.
  4. **C-047-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product.
- **Assertions:**
  - **C-047-AS1** (step `C-047-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:empty_body_all_missing`): Từ chối body rỗng {} bằng lỗi 4xx (không 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-15.
  - **C-047-AS2** (step `C-047-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:empty_body_all_missing`): Target product giữ nguyên baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-047-AS3** (step `C-047-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `dom:empty_body_all_missing`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-048"></a>

### C-048 — Tạo danh mục mới chưa có sản phẩm, xóa danh mục đó rồi dùng ID đã xóa để cập nhật sản phẩm

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `state-transition, domain` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-CATEGORY` | **Risks:** `R-C-04` | **Gaps:** —
- **Coverage References:** `st:cat_deleted_update`
- **Preconditions:** Admin tạo danh mục tạm tempCat, xóa tempCat qua DELETE /api/categories/:id, xác nhận tempCat không còn trong GET /api/categories.
- **Data:** `{"actor":"ADMIN","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{deletedCatId}}"}}`
- **Steps:**
  1. **C-048-setup**:  — Tạo target + control; tạo tempCat qua POST /api/categories, xóa qua DELETE /api/categories/:id.
  2. **C-048-verify-cat-deleted**: `GET /api/categories` (auth: `NONE`) — Xác nhận deletedCatId không còn trong danh sách danh mục.
  3. **C-048-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  4. **C-048-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Xác nhận target không đổi sang danh mục đã xóa.
  5. **C-048-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Xác nhận control giữ nguyên baseline.
- **Assertions:**
  - **C-048-AS0** (step `C-048-verify-cat-deleted`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:cat_deleted_update`): Tiền điều kiện: deletedCatId đã biến mất khỏi danh sách danh mục. | Expected: `{"deleted_cat_absent":true}` | Note: FR-14/FR-15.
  - **C-048-AS1** (step `C-048-put`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:cat_deleted_update`): Từ chối cập nhật sản phẩm sang danh mục đã xóa (4xx, không 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-15.
  - **C-048-AS2** (step `C-048-get-target`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:cat_deleted_update`): Target giữ nguyên baseline (không lưu category_id đã xóa). | Expected: `{"target_exact_match_baseline":true}` | Note: FR-15.
  - **C-048-AS3** (step `C-048-get-control`, oracles: `OR-C-INPUT-REJECT`, coverage: `st:cat_deleted_update`): Control giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-049"></a>

### C-049 — User thường (JWT hợp lệ) gửi PUT sản phẩm kèm thêm role="admin" trong body

- **Origin:** `HUMAN` | **Design basis:** `SPEC+RISK` | **Techniques:** `security` | **Validity:** `INVALID` | **Readiness:** `READY`
- **Requirements:** `C-ADMIN-ROLE` | **Risks:** `R-C-01` | **Gaps:** —
- **Coverage References:** `sec:user_role_body_tamper`
- **Preconditions:** User A (role="user") có JWT hợp lệ; tạo target và control product độc lập.
- **Data:** `{"actor":"USER_A","body":{"name":"Điện thoại HW06 C-Updated","price":150000,"description":"Mô tả cập nhật hợp lệ","imageUrl":"https://example.test/img-updated.png","category_id":"{{cat2}}","role":"admin"}}`
- **Steps:**
  1. **C-049-setup**:  — Đăng nhập Admin (và User A nếu phân quyền), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-049-put**: `PUT /api/products/{{target.id}}` (auth: `USER_A`)
  3. **C-049-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product.
  4. **C-049-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product.
- **Assertions:**
  - **C-049-AS1** (step `C-049-put`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_body_tamper`): Từ chối user thường dù body có role="admin" (4xx, không 2xx/5xx). | Expected: `{"status_4xx_not_5xx":true,"has_error_message":true}` | Note: FR-12 & SEC-03.
  - **C-049-AS2** (step `C-049-get-target`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_body_tamper`): Target product giữ nguyên baseline. | Expected: `{"target_exact_match_baseline":true}` | Note: FR-12.
  - **C-049-AS3** (step `C-049-get-control`, oracles: `OR-C-ADMIN-DENY`, coverage: `sec:user_role_body_tamper`): Control product giữ nguyên baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

<a id="c-050"></a>

### C-050 — Gửi đầy đủ body nhưng chỉ thay đổi price, giữ nguyên 4 trường còn lại theo baseline

- **Origin:** `HUMAN` | **Design basis:** `SPEC` | **Techniques:** `domain` | **Validity:** `VALID` | **Readiness:** `READY`
- **Requirements:** `C-PRICE`, `C-ISOLATION` | **Risks:** `R-C-05` | **Gaps:** —
- **Coverage References:** `dom:single_field_price_update`
- **Preconditions:** Admin có JWT hợp lệ; tạo target và control product baseline.
- **Data:** `{"actor":"ADMIN","body":{"name":"{{baselineTarget.name}}","price":275000,"description":"{{baselineTarget.description}}","imageUrl":"{{baselineTarget.imageUrl}}","category_id":"{{baselineTarget.category_id}}"}}`
- **Steps:**
  1. **C-050-setup**:  — Đăng nhập Admin (và User A nếu phân quyền), tạo cặp sản phẩm disposable target + control, GET xác nhận baseline cả hai.
  2. **C-050-put**: `PUT /api/products/{{target.id}}` (auth: `ADMIN`)
  3. **C-050-get-target**: `GET /api/products/{{target.id}}` (auth: `NONE`) — Đọc lại target product.
  4. **C-050-get-control**: `GET /api/products/{{control.id}}` (auth: `NONE`) — Đọc lại control product.
- **Assertions:**
  - **C-050-AS1** (step `C-050-put`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:single_field_price_update`): PUT trả phản hồi thành công 2xx. | Expected: `{"status_2xx":true}` | Note: FR-15.
  - **C-050-AS2** (step `C-050-get-target`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:single_field_price_update`): Chỉ price của target đổi sang 275000; 4 trường name/description/imageUrl/category_id giữ nguyên baseline. | Expected: `{"price":275000,"other_4_fields_match_baseline":true}` | Note: Cập nhật độc lập 1 trường.
  - **C-050-AS3** (step `C-050-get-control`, oracles: `OR-C-UPDATE-OK`, coverage: `dom:single_field_price_update`): Control product giữ nguyên toàn bộ 5 trường baseline. | Expected: `{"control_exact_match_baseline":true}` | Note: FR-15.
- **Cleanup:** Dùng sản phẩm/danh mục disposable riêng cho từng case; đối chiếu target và control trước/sau.
- **Human Review:** Case tự bổ sung bởi SV (§6.3) | **Execution:** `Not Run` | **Actual:** `null`

