# Consolidated Bug Report — HW06 API Testing

- **Sinh viên:** Võ Hữu Thắng — MSSV `23120355`
- **SUT:** EShop (`eshop-sut` giữ nguyên revision gốc `85af3ba875c88283615e22cb108f13e2fccaf0e9`, không chỉnh sửa mã nguồn)
- **Môi trường thực thi:** Local `http://127.0.0.1:3000` (Newman v6.2.3, Node v24.20.0) và xác minh tái lập 100% trên GitHub Actions (`ubuntu-latest`, run [48170414535](https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535))
- **Tổng hợp:** **15 nhóm lỗi độc lập** (65 test case Fail quy nhóm theo nguyên nhân gốc, không đếm lặp biến thể), toàn bộ đã mở trên GitHub Issues (`#1`–`#15`):
  - **Critical:** 4 lỗi (`API-A-002`, `API-B-001`, `API-C-001`, `API-C-002`)
  - **High:** 4 lỗi (`API-B-002`, `API-B-003`, `API-B-004`, `API-C-003`)
  - **Medium:** 7 lỗi (`API-A-001`, `API-B-005`, `API-B-006`, `API-B-007`, `API-C-004`, `API-C-005`, `API-C-006`)

---

## 1. Bảng tổng hợp 15 nhóm lỗi

| Bug ID | API | Mức độ | Endpoint | Nguồn phát hiện | Case tái hiện | GitHub Issue | Chi tiết Markdown |
|---|---|---|---|---|---|---|---|
| `API-A-001` | API-A | Medium | `PUT /api/users/me` | AI (Audit xác nhận) | `A-002` (+9 biến thể) | [#1](https://github.com/vhthawng/software-testing-hw06/issues/1) | [API-A-001](bugs/API-A-001-phone-validation.md) |
| `API-A-002` | API-A | **Critical** | `PUT /api/users/me` | AI + HUMAN (`A-047`, `A-048`) | `A-030`, `A-047`, `A-048` | [#2](https://github.com/vhthawng/software-testing-hw06/issues/2) | [API-A-002](bugs/API-A-002-role-escalation.md) |
| `API-B-001` | API-B | **Critical** | `POST /api/checkout` | AI + HUMAN (`B-050`) | `B-004`–`B-012`, `B-019`, `B-033`, `B-034`, `B-050` (13) | [#3](https://github.com/vhthawng/software-testing-hw06/issues/3) | [API-B-001](bugs/API-B-001-client-total-amount-trusted.md) |
| `API-B-002` | API-B | **High** | `POST /api/checkout` | AI + HUMAN (`B-049` concurrency) | `B-001`–`B-003`, `B-022`, `B-049` (6) | [#4](https://github.com/vhthawng/software-testing-hw06/issues/4) | [API-B-002](bugs/API-B-002-cart-not-cleared-after-checkout.md) |
| `API-B-003` | API-B | **High** | `PUT /api/admin/orders/:id/status` | AI (Audit xác nhận) | `B-030` | [#5](https://github.com/vhthawng/software-testing-hw06/issues/5) | [API-B-003](bugs/API-B-003-admin-order-status-missing-role-check.md) |
| `API-B-004` | API-B | **High** | `GET /api/orders/:id` | AI + Human Audit | `B-029` | [#6](https://github.com/vhthawng/software-testing-hw06/issues/6) | [API-B-004](bugs/API-B-004-order-detail-idor-missing-ownership.md) |
| `API-B-005` | API-B | Medium | `PUT /api/orders/:id/cancel` | AI + Human Audit | `B-039` | [#7](https://github.com/vhthawng/software-testing-hw06/issues/7) | [API-B-005](bugs/API-B-005-user-can-cancel-shipping-order.md) |
| `API-B-006` | API-B | Medium | `PUT /api/admin/orders/:id/status` | AI + Human Audit | `B-041` | [#8](https://github.com/vhthawng/software-testing-hw06/issues/8) | [API-B-006](bugs/API-B-006-canceled-order-can-transition-to-delivered.md) |
| `API-B-007` | API-B | Medium | `POST /api/cart` | **HUMAN thuần (`B-047`)** | `B-047` | [#9](https://github.com/vhthawng/software-testing-hw06/issues/9) | [API-B-007](bugs/API-B-007-cart-duplicate-item-not-merged.md) |
| `API-C-001` | API-C | **Critical** | `PUT /api/products/:id` | AI + HUMAN (`C-049`) | `C-029`–`C-034`, `C-043`, `C-049` (8) | [#10](https://github.com/vhthawng/software-testing-hw06/issues/10) | [API-C-001](bugs/API-C-001-missing-auth-and-admin-role-check.md) |
| `API-C-002` | API-C | **Critical** | `PUT /api/products/:id` → `GET /api/products/:id` | AI + HUMAN (`C-047`) | `C-016`, `C-017`, `C-047` (3) | [#11](https://github.com/vhthawng/software-testing-hw06/issues/11) | [API-C-002](bugs/API-C-002-null-price-crashes-backend-server.md) |
| `API-C-003` | API-C | **High** | `PUT /api/products/:id` | AI (Audit xác nhận) | `C-011`–`C-013`, `C-018`, `C-039` (5) | [#12](https://github.com/vhthawng/software-testing-hw06/issues/12) | [API-C-003](bugs/API-C-003-invalid-price-accepted.md) |
| `API-C-004` | API-C | Medium | `PUT /api/products/:id` | AI (Audit xác nhận) | `C-004`, `C-005`, `C-007`, `C-008` (4) | [#13](https://github.com/vhthawng/software-testing-hw06/issues/13) | [API-C-004](bugs/API-C-004-invalid-name-accepted.md) |
| `API-C-005` | API-C | Medium | `PUT /api/products/:id` | AI + HUMAN (`C-045`, `C-046`, `C-048`) | `C-020`–`C-023`, `C-045`, `C-046`, `C-048` (7) | [#14](https://github.com/vhthawng/software-testing-hw06/issues/14) | [API-C-005](bugs/API-C-005-invalid-category-id-accepted.md) |
| `API-C-006` | API-C | Medium | `GET /api/products/:id` | **Human Audit (`C-044`)** | `C-044` | [#15](https://github.com/vhthawng/software-testing-hw06/issues/15) | [API-C-006](bugs/API-C-006-get-product-price-type-inconsistency.md) |

---

## 2. Phân tích giá trị đóng góp của Human Audit & Human Extension đối với việc tìm lỗi

Một kết quả nổi bật của quy trình cộng tác HUMAN–AI trong HW06 là **nhiều lỗ hổng nghiêm trọng chỉ lộ diện rõ hoặc được chứng minh đầy đủ nhờ bước rà soát và mở rộng của sinh viên**:

1. **`API-B-007` (Issue #9 — phát hiện thuần bởi HUMAN `B-047`):** Tập AI ban đầu chỉ thêm sản phẩm với `quantity = 2` trực tiếp; case HUMAN `B-047` gọi `POST /api/cart` hai lần liên tiếp cho cùng `product_id` và phát hiện backend tạo 2 dòng giỏ hàng trùng lặp thay vì cộng dồn `quantity` theo FR-07.
2. **`API-C-006` (Issue #15 — phát hiện nhờ Human Audit `C-044`):** Tập AI ban đầu chỉ ghi nhận kiểu dữ liệu `price` dưới dạng quan sát thụ động; sinh viên yêu cầu bổ sung assertion kiểm tra tính nhất quán kiểu giữa ID chẵn và ID lẻ, qua đó phát hiện trực tiếp bug `GET /api/products/:id` ép `price` sang `string` cho sản phẩm có ID chẵn trong khi ID lẻ trả `number`.
3. **`API-B-002` mở rộng mức độ nghiêm trọng qua HUMAN `B-049`:** Ngoài việc giỏ hàng không bị xóa sau checkout, `B-049` gửi đồng thời 2 request `POST /api/checkout` và chứng minh backend tạo 2 đơn hàng trùng lặp từ cùng 1 giỏ ban đầu.
4. **`API-C-002` (Issue #11 — Critical DoS) & `API-C-005` (Issue #14):** HUMAN `C-047` chứng minh chỉ cần body rỗng `{}` gửi tới `PUT /api/products/:id` là đủ lưu `price = NULL` và làm sập toàn bộ tiến trình Node.js khi gọi `GET /api/products/:id` cho ID chẵn (`TypeError: Cannot read properties of null (reading 'toString')` tại `server.js:162`). HUMAN `C-048` chứng minh thêm tính toàn vẹn tham chiếu động: xóa danh mục rồi vẫn gán được `category_id` đã xóa cho sản phẩm.
5. **Tăng cường assertion cho `API-B-004`, `API-B-005`, `API-B-006`:** Human Audit phát hiện bản AI ban đầu chỉ dùng kiểm tra lỏng (`status_not_2xx` hoặc chỉ đếm số dòng giỏ hàng), từ đó siết chặt kiểm tra thông báo lỗi theo FR-10 và đối chiếu từng dòng dữ liệu giỏ hàng/đơn hàng giữa actor A và B.

---

## 3. Tóm tắt chi tiết từng nhóm lỗi theo API

### 3.1. API-A — `PUT /api/users/me` (2 nhóm lỗi)
- **`API-A-001` (Medium — [Issue #1](https://github.com/vhthawng/software-testing-hw06/issues/1)):** Backend không kiểm tra ràng buộc số điện thoại (FR-04: đúng 10 chữ số bắt đầu bằng `0`), cho phép lưu các số 9 chữ số (`A-002`), 11 chữ số, không bắt đầu bằng `0`, chứa chữ/khoảng trắng hoặc bị ép kiểu số. Chi tiết: [bugs/API-A-001-phone-validation.md](bugs/API-A-001-phone-validation.md).
- **`API-A-002` (Critical — [Issue #2](https://github.com/vhthawng/software-testing-hw06/issues/2)):** Người dùng thường gửi thêm `"role": "admin"` trong body `PUT /api/users/me` được backend ghi đè trực tiếp xuống CSDL; đăng nhập lại bằng tài khoản đó nhận quyền `admin` (leo thang đặc quyền vi phạm FR-04 và SEC-06). Tái hiện cả ở case đơn lẻ `A-030` lẫn tổ hợp đa điều kiện `A-047`, `A-048`. Chi tiết: [bugs/API-A-002-role-escalation.md](bugs/API-A-002-role-escalation.md).

### 3.2. API-B — `POST /api/checkout` & Workflow FR-10 (7 nhóm lỗi)
- **`API-B-001` (Critical — [Issue #3](https://github.com/vhthawng/software-testing-hw06/issues/3)):** `POST /api/checkout` tin trực tiếp `total_amount` do client gửi lên (`0`, âm, nhỏ hơn hoặc lớn hơn tổng giỏ, `null`, hoặc bỏ trống) thay vì tự tính lại từ giỏ hàng theo FR-08. Chi tiết: [bugs/API-B-001-client-total-amount-trusted.md](bugs/API-B-001-client-total-amount-trusted.md).
- **`API-B-002` (High — [Issue #4](https://github.com/vhthawng/software-testing-hw06/issues/4)):** Sau khi tạo đơn thành công, giỏ hàng của người dùng không được làm trống; kết hợp với thiếu cơ chế chống race condition (`B-049`) cho phép tạo nhiều đơn hàng trùng từ cùng một giỏ hàng. Chi tiết: [bugs/API-B-002-cart-not-cleared-after-checkout.md](bugs/API-B-002-cart-not-cleared-after-checkout.md).
- **`API-B-003` (High — [Issue #5](https://github.com/vhthawng/software-testing-hw06/issues/5)):** Endpoint quản trị `PUT /api/admin/orders/:id/status` thiếu kiểm tra quyền `admin` (Broken Function-Level Authorization — FR-12/SEC-03), cho phép user thường đổi trạng thái đơn hàng. Chi tiết: [bugs/API-B-003-admin-order-status-missing-role-check.md](bugs/API-B-003-admin-order-status-missing-role-check.md).
- **`API-B-004` (High — [Issue #6](https://github.com/vhthawng/software-testing-hw06/issues/6)):** `GET /api/orders/:id` không kiểm tra xác thực và quyền sở hữu đối tượng (IDOR/BOLA — FR-11/SEC-03), làm lộ toàn bộ thông tin đơn hàng của người dùng khác. Chi tiết: [bugs/API-B-004-order-detail-idor-missing-ownership.md](bugs/API-B-004-order-detail-idor-missing-ownership.md).
- **`API-B-005` (Medium — [Issue #7](https://github.com/vhthawng/software-testing-hw06/issues/7)):** `PUT /api/orders/:id/cancel` cho phép người dùng thường hủy đơn đang ở trạng thái `shipping`, trái với luật chuyển trạng thái FR-10 (user chỉ được hủy khi `pending` hoặc `confirmed`). Chi tiết: [bugs/API-B-005-user-can-cancel-shipping-order.md](bugs/API-B-005-user-can-cancel-shipping-order.md).
- **`API-B-006` (Medium — [Issue #8](https://github.com/vhthawng/software-testing-hw06/issues/8)):** `PUT /api/admin/orders/:id/status` cho phép chuyển đơn từ trạng thái kết thúc `canceled` sang `delivered`, vi phạm bất biến trạng thái cuối của FR-10. Chi tiết: [bugs/API-B-006-canceled-order-can-transition-to-delivered.md](bugs/API-B-006-canceled-order-can-transition-to-delivered.md).
- **`API-B-007` (Medium — [Issue #9](https://github.com/vhthawng/software-testing-hw06/issues/9)):** `POST /api/cart` thêm dòng trùng lặp khi người dùng thêm cùng một sản phẩm nhiều lần thay vì cộng dồn `quantity` theo FR-07. Chi tiết: [bugs/API-B-007-cart-duplicate-item-not-merged.md](bugs/API-B-007-cart-duplicate-item-not-merged.md).

### 3.3. API-C — `PUT /api/products/:id` (6 nhóm lỗi)
- **`API-C-001` (Critical — [Issue #10](https://github.com/vhthawng/software-testing-hw06/issues/10)):** `PUT /api/products/:id` hoàn toàn không kiểm tra JWT và quyền `admin`; người dùng không đăng nhập, JWT sai/hết hạn hoặc user thường đều sửa được giá và thông tin sản phẩm (vi phạm FR-12, FR-15, SEC-02, SEC-03). Chi tiết: [bugs/API-C-001-missing-auth-and-admin-role-check.md](bugs/API-C-001-missing-auth-and-admin-role-check.md).
- **`API-C-002` (Critical — [Issue #11](https://github.com/vhthawng/software-testing-hw06/issues/11)):** Khi `price` bị thiếu, là `null` hoặc body là `{}` (`C-016`, `C-017`, `C-047`), backend lưu `NULL` vào DB; lần gọi `GET /api/products/:id` tiếp theo trên ID chẵn thực thi `row.price.toString()` tại `server.js:162` gây lỗi ngoại lệ chưa bắt làm **sập toàn bộ máy chủ Node.js (Denial of Service)**. Chi tiết: [bugs/API-C-002-null-price-crashes-backend-server.md](bugs/API-C-002-null-price-crashes-backend-server.md).
- **`API-C-003` (High — [Issue #12](https://github.com/vhthawng/software-testing-hw06/issues/12)):** Chấp nhận và lưu `price = 0`, giá âm (`-1`, `-1000`) và chuỗi không phải số (`"free"`), vi phạm ràng buộc `price > 0` của FR-15. Chi tiết: [bugs/API-C-003-invalid-price-accepted.md](bugs/API-C-003-invalid-price-accepted.md).
- **`API-C-004` (Medium — [Issue #13](https://github.com/vhthawng/software-testing-hw06/issues/13)):** Chấp nhận tên sản phẩm rỗng, `null`, thiếu trường hoặc vượt quá 255 ký tự (FR-15 yêu cầu `1..255` ký tự). Chi tiết: [bugs/API-C-004-invalid-name-accepted.md](bugs/API-C-004-invalid-name-accepted.md).
- **`API-C-005` (Medium — [Issue #14](https://github.com/vhthawng/software-testing-hw06/issues/14)):** Không kiểm tra tính hợp lệ và toàn vẹn tham chiếu của `category_id` (chấp nhận ID không tồn tại, danh mục đã xóa `C-048`, `0`, `-1`, `null`, thiếu trường và chuỗi `"abc"`). Chi tiết: [bugs/API-C-005-invalid-category-id-accepted.md](bugs/API-C-005-invalid-category-id-accepted.md).
- **`API-C-006` (Medium — [Issue #15](https://github.com/vhthawng/software-testing-hw06/issues/15)):** `GET /api/products/:id` trả trường `price` ở kiểu `string` cho sản phẩm có ID chẵn nhưng kiểu `number` cho sản phẩm có ID lẻ, phá vỡ tính nhất quán contract dữ liệu phía client. Chi tiết: [bugs/API-C-006-get-product-price-type-inconsistency.md](bugs/API-C-006-get-product-price-type-inconsistency.md).

---

## 4. Ảnh chụp trang GitHub Issues & Danh mục ảnh bằng chứng (15/15 Issues)

Toàn bộ 15 GitHub Issues (`#1`–`#15`) đều đã đính kèm ảnh chụp màn hình Newman HTML report thực tế (mở rộng chi tiết assertion lỗi) trên repository công khai https://github.com/vhthawng/software-testing-hw06/issues.

### 4.1. Trang danh sách GitHub Issues (`#1`–`#15`)

![Danh sách 15 GitHub Issues (#1–#15) trên vhthawng/software-testing-hw06](bugs/screenshots/github-issues-list.png)

### 4.2. Ảnh chụp minh họa các GitHub Issue chi tiết kèm bằng chứng Newman

![GitHub Issue #3 (API-B-001 Critical — tin total_amount từ client) kèm ảnh Newman Failed Tests](bugs/screenshots/github-issue-3-api-b-001.png)

![GitHub Issue #11 (API-C-002 Critical DoS — crash backend server.js:162) kèm ảnh Newman Failed Tests](bugs/screenshots/github-issue-11-api-c-002.png)

![GitHub Issue #15 (API-C-006 — bất nhất kiểu price ID chẵn/lẻ phát hiện qua Human Audit) kèm ảnh Newman Failed Tests](bugs/screenshots/github-issue-15-api-c-006.png)

### 4.3. Truy vết ảnh bằng chứng cho từng Issue (`#1`–`#15`)

| Issue | Bug ID | Case đại diện | Ảnh chụp Newman report đính kèm trên GitHub Issue & trong repo |
|---|---|---|---|
| [#1](https://github.com/vhthawng/software-testing-hw06/issues/1) | `API-A-001` | `A-002` | [A-002-report.png](evidence/api-a/runs/1796749499791-b1bb8112/A-002-report.png) |
| [#2](https://github.com/vhthawng/software-testing-hw06/issues/2) | `API-A-002` | `A-030` | [A-030-report.png](evidence/api-a/runs/1796750099615-d7cbc5b0/A-030-report.png) |
| [#3](https://github.com/vhthawng/software-testing-hw06/issues/3) | `API-B-001` | `B-004` | [B-004-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-004-report.png) |
| [#4](https://github.com/vhthawng/software-testing-hw06/issues/4) | `API-B-002` | `B-001` | [B-001-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-001-report.png) |
| [#5](https://github.com/vhthawng/software-testing-hw06/issues/5) | `API-B-003` | `B-030` | [B-030-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-030-report.png) |
| [#6](https://github.com/vhthawng/software-testing-hw06/issues/6) | `API-B-004` | `B-029` | [B-029-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-029-report.png) |
| [#7](https://github.com/vhthawng/software-testing-hw06/issues/7) | `API-B-005` | `B-039` | [B-039-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-039-report.png) |
| [#8](https://github.com/vhthawng/software-testing-hw06/issues/8) | `API-B-006` | `B-041` | [B-041-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-041-report.png) |
| [#9](https://github.com/vhthawng/software-testing-hw06/issues/9) | `API-B-007` | `B-047` | [B-047-report.png](evidence/api-b/runs/1796764056746-6168fe43/B-047-report.png) |
| [#10](https://github.com/vhthawng/software-testing-hw06/issues/10) | `API-C-001` | `C-029` | [C-029-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-029-report.png) |
| [#11](https://github.com/vhthawng/software-testing-hw06/issues/11) | `API-C-002` | `C-016` | [C-016-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-016-report.png) |
| [#12](https://github.com/vhthawng/software-testing-hw06/issues/12) | `API-C-003` | `C-011` | [C-011-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-011-report.png) |
| [#13](https://github.com/vhthawng/software-testing-hw06/issues/13) | `API-C-004` | `C-004` | [C-004-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-004-report.png) |
| [#14](https://github.com/vhthawng/software-testing-hw06/issues/14) | `API-C-005` | `C-020` | [C-020-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-020-report.png) |
| [#15](https://github.com/vhthawng/software-testing-hw06/issues/15) | `API-C-006` | `C-044` | [C-044-report.png](evidence/api-c/runs/1796765725143-60ee21fb/C-044-report.png) |
