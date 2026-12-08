# Kịch bản Video Demo — AI-Driven API Test Generator (HW06)

- **Mục đích (§7):** Quay video demo thực tế (~5–6 phút) đăng YouTube minh họa **AI-driven API test generator** (triển khai bằng bộ Agent Skills tái sử dụng trong `.agents/skills/`) sinh bộ test cho một API của SUT EShop, kết hợp Human Audit, Human Extension và thực thi bằng Postman/Newman.
- **API khuyến nghị để demo:** `API-C: PUT /api/products/:id` (vì demo được đủ 5 nhánh phân tích, tách case khi audit `C-024`/`C-024B`, human audit phát hiện bug kiểu `price` chẵn/lẻ `C-044`, human extension `C-047` gây crash server thật `server.js:162`, và chạy data-driven BVA cực trực quan).
- **Công cụ chuẩn bị trước khi bấm quay:**
  - Mở VS Code / IDE tại thư mục `d:\university\software-testing\HW06`.
  - Mở sẵn 4 tab: `test-diagram.png`, `docs/generator-pseudocode.md`, `.agents/skills/api-test-generator/SKILL.md`, `api-tests/API-C/test-cases.md`.
  - Terminal sẵn sàng ở root repo (`npm run env:start` chạy trước hoặc chạy trực tiếp trong demo).
  - Mở sẵn GitHub repo `https://github.com/vhthawng/software-testing-hw06` (tab Issues và Actions).

---

## Timeline & Lời thoại gợi ý (5 phút 30 giây)

### 0:00 – 0:45 | Giới thiệu & Kiến trúc tự vẽ (Diagram + Pseudocode)
- **Màn hình hiển thị:** `test-diagram.png` (và `test-diagram.excalidraw`) → chuyển sang `docs/generator-pseudocode.md`.
- **Nội dung trình bày:**
  - Chào thầy/cô và các bạn, em là **Võ Hữu Thắng (MSSV: 23120355)**. Đây là video demo bộ **AI-driven API Test Generator** em thiết kế và đóng gói thành bộ **Agent Skills** cho bài tập HW06 trên hệ thống EShop SUT (giữ nguyên mã nguồn commit `85af3ba`).
  - Chỉ vào `test-diagram.png` (diagram do em tự quyết định thiết kế và tự vẽ bằng Excalidraw): luồng không gọi một prompt chung chung để sinh toàn bộ test mà đi qua 5 bước có kỷ luật:
    1. Trích xuất đặc tả (`SRS` + `api_specification.md`) và định tuyến vào **5 kỹ thuật chuyên môn** ở chế độ `analysis_only` (Domain/BVA, Decision Table, State Transition, Security `SEC-01`–`07`, Response Schema).
    2. Hợp nhất **Coverage Obligations** trước khi sinh test, giữ nguyên mọi `spec gaps` thay vì tự bịa oracle.
    3. Sinh test case duy nhất, lưu snapshot ban đầu và chạy vòng **AI Self-Review có giới hạn** (tối đa 2 vòng, không ghi đè lịch sử).
    4. Bảo toàn trường nguồn gốc `origin = AI / HUMAN`, `human_review` và `revision_history` để phục vụ Human Audit (§6.2) và Human Extension (§6.3).
    5. Xuất sang Postman Collection v2.1 / Newman có sẵn pre-request script chèn `X-Student-Id: 23120355`.

### 0:45 – 1:45 | Cấu trúc bộ Reusable Agent Skills
- **Màn hình hiển thị:** Cây thư mục `.agents/skills/` và mở nhanh `.agents/skills/api-test-generator/SKILL.md` + `references/output-contract.md`.
- **Nội dung trình bày:**
  - Bộ generator gồm **1 orchestrator** (`api-test-generator`) và **5 skill chuyên môn độc lập** (`domain-testing`, `decision-table-testing`, `state-transition-testing`, `security-testing`, `response-schema-testing`), giao tiếp qua cùng contract phiên bản `1.1`.
  - Nhấn mạnh điểm tránh sinh test trùng lặp: ở pha phân tích, 5 skill chỉ trả về bảng phân vùng, bảng quyết định, mô hình trạng thái, ma trận bảo mật và coverage obligations (`analysis_only`); orchestrator mới hợp nhất và sinh một bộ test case hợp nhất duy nhất.
  - Chạy nhanh lệnh kiểm chứng cấu trúc bộ generator:
    ```powershell
    npm run generator:test
    ```
    (Hiển thị 12/12 unit test kiểm tra contract, append-only history và provenance đều PASS).

### 1:45 – 3:00 | Minh họa sinh test cho `API-C (PUT /api/products/:id)`
- **Màn hình hiển thị:** Mở lần lượt:
  1. `api-tests/API-C/analysis.md` và `api-tests/API-C/obligations-initial.json`
  2. `api-tests/API-C/snapshots/initial-test-cases.json` (41 case ban đầu) → `api-tests/API-C/review-report.md` (AI tự rà soát lên 44 case)
  3. `api-tests/API-C/human-review.md` và `api-tests/API-C/human-extension.json`
- **Nội dung trình bày:**
  - Khi đưa đặc tả FR-12 và FR-15 vào generator cho `PUT /api/products/:id`, chặng phân tích lập đủ 5 nhánh và xác định 9 spec gaps (ví dụ thiếu response schema chính thức `GAP-C-01`).
  - Chặng sinh test tạo 41 case ban đầu, sau vòng AI Self-Review bổ sung thành 44 case AI (`C-001`–`C-044`), tất cả gắn `origin = AI`, `execution_status = Not Run`.
  - **Bước Human Audit (§6.2):** Em rà soát từng case AI và gắn nhãn **27 VALID / 0 INVALID / 17 INCOMPLETE**, không để AI tự nâng nhãn:
    - Tách `C-024` thành `C-024` (`description=""`) và `C-024B` (`imageUrl=""`) để cô lập nguyên nhân lỗi.
    - Bổ sung assertion tính nhất quán kiểu dữ liệu cho `C-044` (thay vì chỉ quan sát thụ động) — chính sửa đổi này sau đó phát hiện bug thật **API-C-006**.
  - **Bước Human Extension (§6.3):** Em tự bổ sung 6 case mới (`C-045`–`C-050`, gắn `origin = HUMAN`) mà AI bỏ sót như `category_id` đã bị xóa (`C-048`), body rỗng `{}` (`C-047`), leo thang quyền bằng `role="admin"` trong body (`C-049`), cập nhật đơn lẻ chỉ riêng `price` (`C-050`).

### 3:00 – 4:30 | Thực thi thật với Newman, Data-Driven & Phát hiện Bug
- **Màn hình hiển thị:** Terminal chạy trực tiếp lệnh test (hoặc chạy demo Data-Driven + Postman CLI để nhanh gọn trong 10 giây):
  ```powershell
  npm run env:start
  npm run test:api:data-driven
  ```
- **Nội dung trình bày:**
  - Cho thấy SUT chạy thật tại `http://127.0.0.1:3000`, pre-request script in rõ `X-Student-Id: 23120355` trên mọi request.
  - Data-Driven run (`postman/data/api-c-price-bva.json`) lặp qua 4 giá trị biên `price` (`0`, `-1`, `-1000`, `1`) → phát hiện ngay 3 lỗi thật `C-011`–`C-013` (giá `<= 0` vẫn được lưu vào DB).
  - Mở báo cáo HTML thực tế của toàn bộ suite (`evidence/full-suite/runs/1796766658278-faa9150c/index.html` hoặc `evidence/api-c/runs/1796765725143-60ee21fb/index.html`):
    - Riêng API-C (51 case): **9 Pass, 28 Fail, 14 Inconclusive, 0 Blocked** → phát hiện 6 nhóm bug (`#10`–`#15`), nổi bật nhất là **Issue #11** (`C-016`/`C-017`/`C-047` làm sập tiến trình Node.js backend tại `server.js:162` do `row.price.toString()` khi `price` bị lưu `NULL`).
    - Tổng cả 3 API (151 case): **44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked**, tổng **15 nhóm bug thật** (`#1`–`#15`).

### 4:30 – 5:30 | CI/CD trên GitHub Actions & Kết luận
- **Màn hình hiển thị:** Trang GitHub Issues (`#1`–`#15`) và GitHub Actions (mở nhanh run xanh `48114952562`, run đỏ mẫu `48115249862` và full-suite run `48170414535`).
- **Nội dung trình bày:**
  - Chỉ rõ chiến lược CI tăng dần:
    - Mốc 1 (`5bedead`): 2 case pass → CI **xanh**.
    - Mốc 2 (`bdae8c7`): thêm 1 case bug thật `A-002` → CI **đỏ** do bug SUT.
    - Full regression (`08bd680`, run `48170414535`): chạy đủ 151 case trên `ubuntu-latest` trong 42 giây, khớp 100% số liệu local (44/65/42/0) và tự động upload Newman HTML report ngay cả khi fail.
  - Dừng backend (`npm run env:stop`) và kết thúc phần trình bày.

---

## Gợi ý chuẩn bị vấn đáp 5–7 phút (§13 — nếu được chọn ngẫu nhiên)

| Câu hỏi có thể gặp | Trả lời ngắn gọn dựa trên công việc thật |
|---|---|
| Vì sao chọn 3 API này? | Đúng 3 pool: A (`PUT /api/users/me` — FR-04), B (`POST /api/checkout` — FR-08 + FR-10), C (`PUT /api/products/:id` — FR-15 + FR-12); đã xác nhận không trùng thành viên nhóm và không kế thừa case cũ từ HW02. |
| Vì sao có nhiều case `INCOMPLETE` (60/132) và `Inconclusive` (42/151)? | Vì `api_specification.md` thiếu response schema chính thức và nhiều input policy (whitespace, coercion, partial update, empty cart, URL format). Thay vì để AI tự bịa oracle hay ép Pass giả, hệ thống giữ minh bạch trạng thái `INCOMPLETE`/`Inconclusive` và tách riêng phần invariant đã có căn cứ đặc tả. |
| Tại sao full regression suite trên GitHub Actions báo ĐỎ? | Vì SUT gốc (`85af3ba`) không được sửa và có 15 nhóm bug thật (65 case fail, 0 blocked). Pipeline không dùng `continue-on-error` hay làm yếu assertion để giả xanh; mốc CI xanh đã được chứng minh riêng ở Commit 1 (`5bedead`, run `48114952562`). |
| Human Audit và Human Extension đóng góp gì cụ thể mà AI bỏ sót? | Phát hiện trực tiếp 4 nhóm lỗi/tình huống quan trọng: `B-047` (trùng dòng giỏ hàng `API-B-007`), `B-049` (concurrency tạo 2 đơn từ 1 giỏ), `C-044` (bổ sung assertion kiểu dữ liệu phát hiện `API-C-006` ID chẵn/lẻ), `C-047` (body rỗng `{}` tái hiện crash DoS `API-C-002`) và `C-048` (gán danh mục đã xóa `API-C-005`). |
| Làm sao kiểm soát AI không sinh 100 case rác trùng lặp? | Thiết kế generator tách `analysis_only` cho 5 skill, hợp nhất thành coverage obligations duy nhất trước khi sinh test, khóa provenance `origin`/`revision_history` và kiểm tra tự động bằng `tools/validate-generator-design.mjs`. |
