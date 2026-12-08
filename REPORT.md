# HW06 — API Testing Report (Main Report)

**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (ĐHQG-HCM)**  
**Môn học:** CS423 / CSC13003 – Kiểm chứng Phần mềm (AI-augmented · 2026)

| Thông tin | Chi tiết |
|---|---|
| **Họ và tên sinh viên** | Võ Hữu Thắng |
| **MSSV** | `23120355` |
| **Lớp / Khóa** | `[SV bổ sung trước khi nộp]` |
| **Deadline Moodle** | `[SV bổ sung trước khi nộp]` |
| **Repository công khai** | https://github.com/vhthawng/software-testing-hw06 |
| **SUT Baseline** | `eshop-sut` commit `85af3ba875c88283615e22cb108f13e2fccaf0e9` (**giữ nguyên 100%, không chỉnh sửa mã nguồn**) |
| **Công cụ kiểm thử** | Postman CLI, Newman `6.2.3`, `newman-reporter-htmlextra` `1.23.1`, Node.js `v24.20.0`, GitHub Actions |
| **Công cụ AI khai báo** | Codex (Giai đoạn 0 → API-A); Antigravity (chốt Issue #2 API-A → Giai đoạn 5) |
| **Video Demo YouTube (§7)** | `[SV điền link sau khi quay theo docs/VIDEO-DEMO-SCRIPT.md]` |

---

## 1. Phạm vi, lựa chọn ba API và nguyên tắc thực hiện

### 1.1. Ba API mục tiêu (Pool A, B, C)

Sinh viên chọn ba API thuộc ba nhóm tính năng riêng biệt theo §5 (không sử dụng Pool D và đã xác nhận không trùng hoàn toàn bộ ba với thành viên nhóm). Báo cáo HW02 chỉ được dùng để chốt phạm vi tính năng/pool; toàn bộ test case, phân tích và quyết định của HW06 được thiết kế mới hoàn toàn từ `SRS` và `api_specification.md` hiện hành.

| Mã | Pool | Tính năng & Yêu cầu liên quan | Endpoint mục tiêu | API phụ trợ trong workflow |
|---|---|---|---|---|
| **API-A** | Pool A | FR-04 (Personal Profile Management), SEC-02/03/05/06 | `PUT /api/users/me` | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/users/me` |
| **API-B** | Pool B | FR-08 (Checkout), FR-07 (Cart), FR-10 (Order State Machine), FR-11, FR-12, SEC-02/03/04/05/06 | `POST /api/checkout` | `POST /api/cart`, `GET /api/cart`, `GET /api/orders`, `GET /api/orders/:id`, `PUT /api/orders/:id/cancel`, `PUT /api/admin/orders/:id/status` |
| **API-C** | Pool C | FR-15 (Product Management — Update), FR-12 (Admin Access Control), FR-14, SEC-02/03/04/05/06 | `PUT /api/products/:id` | `POST /api/products`, `GET /api/products`, `GET /api/products/:id`, `DELETE /api/products/:id`, `POST/DELETE /api/categories` |

### 1.2. Nguyên tắc xuyên suốt
- **Không một prompt chung chung (§2):** Mỗi API đi tuần tự qua 6 chặng có commit Git riêng: `Analysis → Generation → Human Audit (§6.2) → Human Extension (§6.3) → Execution (§6.4) → Bug Reporting (§6.5)`.
- **Truy vết & nguồn gốc dữ liệu:** Mọi test case khóa cố định `origin` (`AI` hoặc `HUMAN`), `human_review` (nhãn `VALID`/`INVALID`/`INCOMPLETE` và lý do nguyên văn từ sinh viên) và `revision_history` dạng append-only. Kết quả chạy `Pass`/`Fail` không bao giờ ghi đè nhãn audit lịch sử.
- **Bắt buộc `X-Student-Id: 23120355` (§6.4, §11):** Chèn tự động qua collection-level pre-request script cho **mọi** request (gồm cả setup, kiểm soát, hậu kiểm GET và cleanup).
- **Trung thực với Spec Gaps & SUT Bugs:** Không tự bịa response schema hay business rule khi đặc tả còn thiếu (`INCOMPLETE` / `Inconclusive`); không sửa SUT và không làm yếu assertion để tạo CI xanh giả.

---

## 2. Thiết kế AI-Driven API Test Generator & Reusable Agent Skills (§7)

### 2.1. Kiến trúc tự thiết kế (Self-Drawn Diagram)

Diagram kiến trúc dưới đây do sinh viên trực tiếp quyết định thiết kế và tự vẽ bằng Excalidraw ([test-diagram.excalidraw](test-diagram.excalidraw), bản xuất [test-diagram.png](test-diagram.png)), sau đó đối chiếu và chuyển hóa thành pseudocode ([docs/generator-pseudocode.md](docs/generator-pseudocode.md)) cùng bộ 6 Agent Skills tái sử dụng.

![AI-Driven API Test Generator Diagram (Self-Drawn)](test-diagram.png)

### 2.2. Luồng điều phối & bộ 6 Agent Skills tái sử dụng

Bộ generator trong `.agents/skills/` được triển khai theo **Contract v1.1** ([.agents/skills/api-test-generator/references/contract.md](.agents/skills/api-test-generator/references/contract.md)) gồm:
1. **`api-test-generator` (Orchestrator):** Chuẩn hóa nguồn đặc tả, đánh giá applicability của cả 5 nhánh kỹ thuật (`SELECTED` / `NOT_APPLICABLE` / `DEFERRED`), gọi từng skill chuyên môn ở chế độ `analysis_only` để tránh sinh trùng bộ test, hợp nhất **Coverage Obligations** trước khi sinh test, lưu snapshot bất biến ban đầu, chạy vòng **AI Self-Review có giới hạn** (tối đa 2 vòng) và xuất artifacts có truy vết.
2. **5 Skill chuyên môn độc lập:**
   - `domain-testing`: phân hoạch tương đương (EP) và phân tích giá trị biên (BVA 2-point / 3-point).
   - `decision-table-testing`: bảng quyết định nguyên bản, rút gọn có chứng minh và không làm mất luật.
   - `state-transition-testing`: mô hình trạng thái, đường setup khả thi, chuyển đổi hợp lệ/bị cấm, chuỗi N-switch.
   - `security-testing`: kiểm thử dựa trên trust boundaries, permission matrix, đối chứng ownership A/B và tác động dữ liệu (`SEC-01`–`SEC-07`).
   - `response-schema-testing`: phân biệt schema chính thức với ví dụ minh họa và cấu trúc quan sát, tránh biến response mẫu thành oracle giả.

### 2.3. Kiểm chứng kỹ thuật trước khi áp dụng cho 3 API chính
- Kiểm thử đơn vị và tích hợp trên dữ liệu giả lập độc lập (`evidence/generator/synthetic-label-publish/`): **12/12 tests PASS** qua `npm run generator:test`, xác minh bảo toàn `origin`, `human_review`, append-only `revision_history` và kiểm tra tính nhất quán export qua `tools/validate-generator-design.mjs` (0 lỗi trên cả 3 API).
- Quyết định thiết kế quan trọng từ phản biện sinh viên (P03): **không đặt human checkpoint chặn giữa luồng `GENERATE`**; thay vào đó AI tự hoàn tất phân tích + self-review có giới hạn rồi bàn giao đầy đủ để con người thực hiện Human Audit (§6.2) và Human Extension (§6.3) một cách có hệ thống.

---

## 3. Kết quả kiểm thử ba API mục tiêu (Full Pipeline)

### 3.1. Tổng hợp số lượng, Human Audit và Thực thi

| API | Endpoint | AI gốc (§6.1) | Human Audit (§6.2: V / INV / INC) | AI sau tách | HUMAN thêm (§6.3) | Tổng chạy | Pass | Fail | Inconclusive | Blocked | Số nhóm bug |
|---|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **API-A** | `PUT /api/users/me` | 42 | `25 / 0 / 17` | 42 | 6 (`A-043`–`048`) | **48** | 19 | 14 | 15 | 0 | **2** (`#1`–`#2`) |
| **API-B** | `POST /api/checkout` | 46 | `20 / 0 / 26` | 46 | 6 (`B-047`–`052`) | **52** | 16 | 23 | 13 | 0 | **7** (`#3`–`#9`) |
| **API-C** | `PUT /api/products/:id` | 44 | `27 / 0 / 17` | 45 *(tách `C-024B`)* | 6 (`C-045`–`050`) | **51** | 9 | 28 | 14 | 0 | **6** (`#10`–`#15`) |
| **Tổng** | **3 API (Pool A, B, C)** | **132** | **`72 / 0 / 60`** | **133** | **18** | **151** | **44** | **65** | **42** | **0** | **15** (`#1`–`#15`) |

> **Giải thích chênh lệch `132` vs `133` case AI:** Ở API-C, sinh viên yêu cầu tách `C-024` (vốn thay đổi đồng thời cả `description=""` và `imageUrl=""`) thành hai case độc lập `C-024` và `C-024B` để cô lập nguyên nhân lỗi; cả hai giữ `origin = AI` và nhãn `INCOMPLETE` nên tổng case AI sau tách là 45 (toàn bộ 3 API là 133 AI + 18 HUMAN = **151 case duy nhất**). Mọi chi tiết từng case được tổng hợp đầy đủ trong file Excel [HW06-Test-Cases-and-Summary.xlsx](HW06-Test-Cases-and-Summary.xlsx).

### 3.2. Tóm tắt từng API

#### A. API-A — `PUT /api/users/me` (FR-04 Profile)
- **Thiết kế & Audit:** Sinh 42 case AI → Human Audit gắn **25 VALID / 0 INVALID / 17 INCOMPLETE** (chủ yếu do thiếu đặc tả response schema, kiểu dữ liệu/coercion và quy định độ dài `name`/`shipping_address`). Sau review vòng 2, sinh viên siết chặt assertion từ chối xác thực cho `A-024`–`A-029`, giữ prefix ASCII `0` ở `A-014`, chuẩn bị fixture expired JWT cho `A-029` và thay `A-047`/`A-048` bằng hai tổ hợp đa điều kiện có căn cứ trực tiếp FR-04/SEC-06.
- **Human Extension (6 cases `A-043`–`A-048`):** Positive ownership bằng token B (`A-043`), thiếu JWT + phone sai (`A-044`), chuỗi phục hồi invalid → valid (`A-045`), lặp PUT idempotent (`A-046`), kết hợp `role=admin` + `user_id=B` (`A-047`), kết hợp phone sai + `role=admin` (`A-048`).
- **Thực thi (`1796749922638-6accaf75`):** **19 Pass, 14 Fail, 15 Inconclusive, 0 Blocked**. Phát hiện **2 nhóm bug**: `API-A-001` (phone sai vẫn lưu — [Issue #1](https://github.com/vhthawng/software-testing-hw06/issues/1)) và `API-A-002` (leo thang đặc quyền `role="admin"` — [Issue #2](https://github.com/vhthawng/software-testing-hw06/issues/2)). Chi tiết: [docs/API-A-EXECUTION-REPORT.md](docs/API-A-EXECUTION-REPORT.md).

#### B. API-B — `POST /api/checkout` (FR-08 Checkout & FR-10 Order State Machine)
- **Thiết kế & Audit:** Sinh 43 case đầu → AI self-review lên 46 case AI → Human Audit gắn **20 VALID / 0 INVALID / 26 INCOMPLETE**. Sinh viên phát hiện nhiều case AI có assertion chưa đủ mạnh (`B-026`, `B-029`, `B-031`, `B-039`–`B-043`), sửa 17 case AI và tính lại designed coverage trung thực của tập AI ban đầu từ `100%` xuống `42/46 (91,30%)`.
- **Human Extension (6 cases `B-047`–`B-052`):** Thêm cùng sản phẩm 2 lần vào giỏ (`B-047`), địa chỉ checkout khác địa chỉ mặc định (`B-048`), gửi đồng thời 2 request checkout (`B-049`), empty cart A + giả mạo tổng tiền của B (`B-050`), Admin `confirmed → canceled` (`B-051`), Admin `shipping → pending` (`B-052`).
- **Thực thi (`1796764056746-6168fe43`):** **16 Pass, 23 Fail, 13 Inconclusive, 0 Blocked**. Phát hiện **7 nhóm bug** ([Issue #3](https://github.com/vhthawng/software-testing-hw06/issues/3)–[#9](https://github.com/vhthawng/software-testing-hw06/issues/9)), nổi bật gồm: tin `total_amount` từ client (`#3`), không xóa giỏ & cho phép double order đồng thời (`#4`), thiếu quyền admin trên endpoint đổi trạng thái đơn (`#5`), IDOR xem đơn người khác (`#6`), user hủy được đơn `shipping` (`#7`), chuyển `canceled → delivered` (`#8`), và **bug thuần do HUMAN `B-047` tìm thấy**: `POST /api/cart` tạo dòng trùng thay vì cộng dồn `quantity` (`#9`). Chi tiết: [docs/API-B-EXECUTION-REPORT.md](docs/API-B-EXECUTION-REPORT.md).

#### C. API-C — `PUT /api/products/:id` (FR-15 Product Update & FR-12 Admin AuthZ)
- **Thiết kế & Audit:** Sinh 41 case đầu → AI self-review lên 44 case AI → Human Audit gắn **27 VALID / 0 INVALID / 17 INCOMPLETE**, tách `C-024`/`C-024B`, siết 11 case AI (`C-010`, `C-015`, `C-027`–`028`, `C-035`, `C-040`, `C-041`, `C-044`), và tính lại coverage tập AI ban đầu còn `33/39 (84,62%)`.
- **Human Extension (6 cases `C-045`–`C-050`):** `category_id = -1` (`C-045`), `category_id = "abc"` (`C-046`), body rỗng `{}` (`C-047`), gán `category_id` của danh mục đã xóa (`C-048`), user thường gửi kèm `role="admin"` trong body (`C-049`), chỉ đổi `price` giữ nguyên 4 trường còn lại (`C-050`).
- **Thực thi (`1796765725143-60ee21fb`):** **9 Pass, 28 Fail, 14 Inconclusive, 0 Blocked**. Runner `tools/run-api-c.mjs` bổ sung cơ chế tự phát hiện và khởi động lại backend khi gặp crash thật nên không gây hiệu ứng dây chuyền `Blocked` sang các case sau. Phát hiện **6 nhóm bug** ([Issue #10](https://github.com/vhthawng/software-testing-hw06/issues/10)–[#15](https://github.com/vhthawng/software-testing-hw06/issues/15)), gồm: hoàn toàn thiếu JWT & Admin check (`#10`), **Critical DoS**: thiếu/null `price` hoặc `{}` lưu `NULL` và làm sập tiến trình Node.js tại `server.js:162` (`#11`), chấp nhận giá `<= 0` / chữ (`#12`), chấp nhận tên rỗng/`>255` (`#13`), chấp nhận `category_id` không tồn tại/đã xóa (`#14`), và **bug phát hiện từ Human Audit `C-044`**: `GET /api/products/:id` trả `price` kiểu `string` cho ID chẵn nhưng `number` cho ID lẻ (`#15`). Chi tiết: [docs/API-C-EXECUTION-REPORT.md](docs/API-C-EXECUTION-REPORT.md).

---

## 4. Bộ Full Regression Suite, Postman & Newman Features (§6)

Toàn bộ 151 case được hợp nhất trong [postman/HW06-Full-Regression.postman_collection.json](postman/HW06-Full-Regression.postman_collection.json) và thực thi tái lập cục bộ qua `npm run test:api:all` (run `1796766658278-faa9150c`, báo cáo HTML tại [evidence/full-suite/runs/1796766658278-faa9150c/index.html](evidence/full-suite/runs/1796766658278-faa9150c/index.html)) với kết quả khớp 100% các lần chạy riêng lẻ: **44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked**.

### Danh mục tính năng Postman & Newman đã sử dụng (chi tiết tại [docs/POSTMAN-FEATURES.md](docs/POSTMAN-FEATURES.md))
1. **Collections v2.1 & cấu trúc thư mục:** 3 collection riêng theo API + 1 Full Regression Collection (151 case).
2. **Environments & Variables:** Tách `baseUrl`, `studentId`, tokens và baseline fixtures bằng template (`tools/postman-environment.template.json`), không hardcode credential vào repo công khai.
3. **Dynamic Token & Value Extraction:** Trích xuất `freshTokenA`, `lastOrderId`, `oddPriceType`, `productsBeforeCount` giữa các bước bằng `pm.environment.set(...)`.
4. **Collection-level Pre-request Scripts:** Tự động gắn `X-Student-Id: 23120355` trên mọi request và ghi log ra console.
5. **Test Scripts & Multi-Assertion Oracles:** Kiểm chứng status `2xx`/`4xx` (loại trừ `5xx`), persistence qua `GET`, ownership A/B, FR-10 state transitions và FR-15 target/control isolation.
6. **Data-Driven Testing (`iterationData`):** Chạy bộ dữ liệu biên giá ngoài ([postman/data/api-c-price-bva.json](postman/data/api-c-price-bva.json)) qua [API-C-DataDriven-PriceBVA.postman_collection.json](postman/API-C-DataDriven-PriceBVA.postman_collection.json) (`4 iterations`, `8 requests`, `12 assertions`, bắt đúng 3 lỗi thật `C-011`–`C-013`, không đếm trùng vào 151 case).
7. **Response Type/Structural Consistency Checks:** Kiểm tra nhất quán kiểu dữ liệu giữa các response (`C-044` phát hiện `API-C-006`) mà không bịa JSON Schema khi thiếu đặc tả.
8. **Postman CLI (`postman collection run`):** Chạy xác minh tương thích trực tiếp trên cả 3 API (`A-003`, `B-035`, `C-001`) và giai đoạn smoke hạ tầng.
9. **Newman CLI + `htmlextra` HTML Reporter:** Xuất báo cáo HTML gốc (`skipSensitiveData: true`), redact JWT/password trước khi lưu công khai.

*Tính năng tùy chọn không dùng:* **Mock Servers** (vì đề yêu cầu kiểm thử SUT thật, mock không phát hiện được bug backend) và **Monitors** (đã thay bằng CI tự động trên GitHub Actions mỗi lần push).

---

## 5. Tích hợp CI/CD trên GitHub Actions (§6)

Workflow [.github/workflows/api-tests.yml](.github/workflows/api-tests.yml) tự động checkout submodules (`eshop-sut` nguyên trạng), cài đặt trên Node 24 (`ubuntu-latest`), khởi chạy bản sao SUT cô lập, chạy Newman, luôn upload Newman HTML/JSON artifacts qua `if: always()` (không dùng `continue-on-error` che lỗi) và dừng backend sạch sẽ.

| Mốc CI | Commit SHA | Phạm vi thực thi | GitHub Actions Run | Kết quả & trạng thái pipeline |
|---|---|---|---|---|
| **Mốc 1 — All-Pass mẫu** | `5bedead` | 2 case (`A-003`, `A-004`) | [48114952562](https://github.com/vhthawng/software-testing-hw06/actions/runs/48114952562) | **2 Pass, 0 Fail** → **SUCCESS (xanh)** |
| **Mốc 2 — 1-Fail mẫu** | `bdae8c7` | 3 case (thêm bug `A-002`) | [48115249862](https://github.com/vhthawng/software-testing-hw06/actions/runs/48115249862) | **2 Pass, 1 Fail (`A-002` — Issue #1)** → **FAILURE (đỏ)** |
| **Mở rộng API-A** | `485d315` | 48 case API-A | [48117255609](https://github.com/vhthawng/software-testing-hw06/actions/runs/48117255609) | **19 Pass, 14 Fail, 15 Inconclusive, 0 Blocked** → **FAILURE (đỏ)** |
| **Full Suite (3 API)** | `08bd680` | **151 case (A + B + C)** | [48170414535](https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535) | **44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked** (42s, artifact `newman-full-suite-48170414535`) → **FAILURE (đỏ do 15 bug thật)** |

> **Tính minh bạch của CI:** Mốc 1 (2 case xanh) chỉ chứng minh cấu hình pipeline ổn định cho tập case đang pass, **không** đại diện toàn bộ bộ test cuối. Full regression suite (151 case) báo đỏ trên GitHub Actions là hành vi đúng kỳ vọng vì SUT gốc chứa 15 nhóm bug thật chưa được sửa.

![Mốc 1: GitHub Actions CI Run Xanh (2 cases — 48114952562)](evidence/ci/green-run.png)

![Mốc 2: GitHub Actions CI Run Đỏ phát hiện bug thật A-002 (3 cases — 48115249862)](evidence/ci/red-run.png)

Chi tiết đầy đủ xem tại [docs/CI-REPORT.md](docs/CI-REPORT.md).

---

## 6. Tổng hợp 15 nhóm Bug thật (§6.5)

Chi tiết đầy đủ từng lỗi, bước tái hiện, payload và đối chiếu mã nguồn được tổng hợp trong [BUG-REPORT.md](BUG-REPORT.md) và 15 tệp riêng trong thư mục `bugs/`.

| Bug ID | API | Mức độ | Tóm tắt nguyên nhân gốc | GitHub Issue |
|---|---|---|---|---|
| `API-A-001` | API-A | Medium | Chấp nhận và lưu số điện thoại sai định dạng FR-04 | [#1](https://github.com/vhthawng/software-testing-hw06/issues/1) |
| `API-A-002` | API-A | **Critical** | Cho phép user tự nâng quyền `role="admin"` qua `PUT /api/users/me` | [#2](https://github.com/vhthawng/software-testing-hw06/issues/2) |
| `API-B-001` | API-B | **Critical** | Tin `total_amount` giả mạo từ client thay vì tự tính lại từ giỏ hàng | [#3](https://github.com/vhthawng/software-testing-hw06/issues/3) |
| `API-B-002` | API-B | **High** | Không xóa giỏ hàng sau checkout; concurrency (`B-049`) tạo 2 đơn trùng | [#4](https://github.com/vhthawng/software-testing-hw06/issues/4) |
| `API-B-003` | API-B | **High** | `PUT /api/admin/orders/:id/status` thiếu kiểm tra quyền admin | [#5](https://github.com/vhthawng/software-testing-hw06/issues/5) |
| `API-B-004` | API-B | **High** | `GET /api/orders/:id` lộ đơn hàng của user khác (IDOR) | [#6](https://github.com/vhthawng/software-testing-hw06/issues/6) |
| `API-B-005` | API-B | Medium | User thường hủy được đơn đang ở trạng thái `shipping` | [#7](https://github.com/vhthawng/software-testing-hw06/issues/7) |
| `API-B-006` | API-B | Medium | Cho phép chuyển từ trạng thái cuối `canceled` sang `delivered` | [#8](https://github.com/vhthawng/software-testing-hw06/issues/8) |
| `API-B-007` | API-B | Medium | `POST /api/cart` tạo dòng trùng thay vì cộng dồn `quantity` *(HUMAN `B-047`)* | [#9](https://github.com/vhthawng/software-testing-hw06/issues/9) |
| `API-C-001` | API-C | **Critical** | `PUT /api/products/:id` hoàn toàn thiếu JWT & kiểm tra quyền admin | [#10](https://github.com/vhthawng/software-testing-hw06/issues/10) |
| `API-C-002` | API-C | **Critical** | Thiếu/null `price` hoặc `{}` lưu `NULL` gây **crash server** tại `server.js:162` | [#11](https://github.com/vhthawng/software-testing-hw06/issues/11) |
| `API-C-003` | API-C | **High** | Chấp nhận giá `0`, số âm và chuỗi không phải số | [#12](https://github.com/vhthawng/software-testing-hw06/issues/12) |
| `API-C-004` | API-C | Medium | Chấp nhận `name` rỗng, `null`, thiếu trường và `>255` ký tự | [#13](https://github.com/vhthawng/software-testing-hw06/issues/13) |
| `API-C-005` | API-C | Medium | Chấp nhận `category_id` không tồn tại, đã xóa (`C-048`), `0`, `-1`, `"abc"` | [#14](https://github.com/vhthawng/software-testing-hw06/issues/14) |
| `API-C-006` | API-C | Medium | `GET /api/products/:id` trả `price` kiểu string cho ID chẵn, number cho ID lẻ *(Audit `C-044`)* | [#15](https://github.com/vhthawng/software-testing-hw06/issues/15) |

---

## 7. AI Audit Report & AI Critique (§9, §10)

### 7.1. Tóm tắt AI Audit Report (Phụ lục bắt buộc)
- **Báo cáo chi tiết:** [AI-Audit-Report.md](AI-Audit-Report.md) (và bản PDF `AI-Audit-Report.pdf`).
- **Tách bạch hai nhật ký nguyên văn theo công cụ:**
  - Chặng Codex (Giai đoạn 0 → API-A): [audit-evidence/live-conversation.md](audit-evidence/live-conversation.md) (160 messages / 41 turns) + Phụ lục A–D (`conversation.md`, `skill-outputs.md`, `checks.md`, `student-review.md`).
  - Chặng Antigravity (chốt API-A Issue #2 → Giai đoạn 5): [audit-evidence/antigravity-conversation.md](audit-evidence/antigravity-conversation.md) + `antigravity-conversation.jsonl` (đồng bộ nguyên văn từ transcript thật, giữ nguyên bộ log Codex lịch sử).
- **Trạng thái audit artifact:** Mọi artifact được lập bảng 5 cột theo mẫu FIT@HCMUS; **không tự gắn `VALID`** cho artifact chưa được sinh viên duyệt. Toàn bộ nhãn `VALID`/`INVALID`/`INCOMPLETE` cho 132 case AI (72 VALID / 0 INVALID / 60 INCOMPLETE) đều giữ nguyên văn theo đánh giá của sinh viên.

### 7.2. AI Critique (200–300 từ — Dự thảo biên tập từ review của sinh viên)

> Xem bản độc lập (kèm đối chiếu căn cứ) tại [AI-Critique.md](AI-Critique.md) và `AI-Critique.pdf`. Sinh viên rà soát và tinh chỉnh câu chữ trước khi nộp:

Trong HW06, AI giúp tăng tốc phân tích đặc tả và tạo khung 132 test case ban đầu cho ba API, nhưng vẫn bộc lộ nhiều thiếu sót và thiên lệch rõ rệt. Về chất lượng kiểm chứng, AI thường tự báo phủ 100% nghĩa vụ thiết kế trong khi assertion còn lỏng hoặc lệch mục tiêu: ở API-B, nhiều case bảo mật và trạng thái (`B-026`, `B-029`, `B-031`, `B-039`–`B-043`) chưa đối chiếu đủ dữ liệu của actor B hoặc chấp nhận cả mã 500; ở API-C, `C-024` gộp hai biến gây khó cô lập lỗi, `C-040` chưa kiểm tra sau từng lần cập nhật, còn `C-044` chỉ quan sát thụ động mà thiếu assertion nhất quán kiểu dữ liệu. Về bao phủ nghiệp vụ, AI thiên về kiểm tra tham số đơn lẻ tuần tự, nên bỏ sót các tổ hợp nhiều điều kiện sai (`A-044`, `A-047`, `A-048`, `B-050`, `C-047`, `C-049`), thao tác đồng thời (`B-049`) và chuỗi vòng đời đa bước như thêm trùng sản phẩm vào giỏ (`B-047`) hay gán danh mục đã xóa (`C-048`). Nguyên nhân chính là AI tối ưu theo checklist cục bộ từng endpoint và xử lý thụ động các khoảng trống đặc tả, thay vì suy luận luồng dữ liệu liên endpoint hay khai thác các bất biến sẵn có trong SRS. Nguyên tắc rút ra là chỉ dùng AI như trợ lý triển khai từng bước theo ràng buộc rõ ràng, không coi số case hay coverage tự báo là bằng chứng chất lượng; con người phải kiểm toán từng assertion, giữ minh bạch `INCOMPLETE`/`Inconclusive`, và tự thiết kế các tình huống phân quyền, đồng thời, vòng đời dữ liệu.

---

## 8. Bảng tự đánh giá (§15) & Kiểm kê hồ sơ nộp (§14)

### 8.1. Bảng tự đánh giá (HUMAN điền trước khi đóng gói ZIP)

| STT | Tiêu chí | Điểm tối đa | Điểm tự chấm (SV điền) |
|---:|---|---:|---:|
| 1 | API 1 (`API-A: PUT /api/users/me`) — full pipeline | 30 | `[Chưa chấm]` |
| 2 | API 2 (`API-B: POST /api/checkout`) — full pipeline | 30 | `[Chưa chấm]` |
| 3 | API 3 (`API-C: PUT /api/products/:id`) — full pipeline | 30 | `[Chưa chấm]` |
| 4 | Agent Skills (AI-driven API test generator + diagram + pseudocode + demo) | 10 | `[Chưa chấm]` |
| | **Tổng cộng** | **100** | **`[000–100]`** |

### 8.2. Kiểm kê tài liệu nộp theo §14

| Thành phần yêu cầu (§14) | Đường dẫn trong repo | Trạng thái |
|---|---|---|
| Main Report (Markdown + PDF) | `REPORT.md`, `REPORT.pdf` | Đã tạo (SV review & điền thông tin cá nhân) |
| Public GitHub Repository | https://github.com/vhthawng/software-testing-hw06 | Công khai, đã xác minh |
| Postman Collections + Newman HTML + Features list | `postman/*.json`, `evidence/full-suite/runs/.../index.html`, `docs/POSTMAN-FEATURES.md` | Hoàn tất |
| CI/CD Report + 2 sample runs + Full suite run | `docs/CI-REPORT.md`, `docs/CI-REPORT.pdf`, `evidence/ci/*` | Hoàn tất |
| Excel Test Cases & Test Summary | `HW06-Test-Cases-and-Summary.xlsx` | Hoàn tất (6 sheets, 151 cases, công thức khớp raw data) |
| AI Test-Generator Diagram + Pseudocode + Skills | `test-diagram.png`, `test-diagram.excalidraw`, `docs/generator-pseudocode.md`, `.agents/skills/*` | Hoàn tất |
| Bug Report + GitHub Issues | `BUG-REPORT.md`, `BUG-REPORT.pdf`, `bugs/*.md`, Issues `#1`–`#15` | Hoàn tất báo cáo; SV bổ sung ảnh chụp cho Issues `#3`–`#15` |
| AI Critique + AI Audit Report (Markdown + PDF) | `AI-Critique.md/.pdf`, `AI-Audit-Report.md/.pdf`, `audit-evidence/*` | Đã tạo (SV rà soát, ký Disclosure) |
| Git Commit Log (text) | `git-commit-log.txt` | Hoàn tất (cập nhật lại sau commit cuối trước khi nén ZIP) |
| README có Test Summary & Self-Assessment | `README.md` | Đã cập nhật số liệu; SV điền bảng tự chấm |
| Ảnh chụp Postman Console có `X-Student-Id` (§11) | `evidence/postman-console-x-student-id.png` *(đường dẫn gợi ý)* | **Chờ SV chụp trên Postman Desktop** |
| Video Demo YouTube (§7) | Kịch bản tại `docs/VIDEO-DEMO-SCRIPT.md` | **Chờ SV quay & dán link** |
