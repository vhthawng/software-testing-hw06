# Giai đoạn 0 — Xác nhận đã đọc bài giảng

Cập nhật từ phát biểu nguyên văn của SV trong nhật ký. Không thay verdict review checklist hoặc xác nhận commit. Snapshots ban đầu trong phase-00-outputs.md được giữ nguyên.

## docs/phase-00-scope.md

``````text
# Giai đoạn 0 — Phạm vi và đầu vào HW06

Ngày lập: 07/12/2026, Asia/Bangkok. Trạng thái: **READY_FOR_HUMAN_REVIEW**. Chưa chuyển sang thiết lập môi trường hoặc sinh test case.

## 1. Thông tin đã được sinh viên cung cấp

| Mục | Giá trị | Tình trạng |
|---|---|---|
| Họ tên | Võ Hữu Thắng | SV cung cấp trong chat |
| MSSV / giá trị StudentID | `23120355` | Dùng cho `X-Student-Id` khi tạo suite |
| Lớp / khóa | Chưa cung cấp | SV quyết định điền sau |
| Deadline Moodle | Chưa cung cấp | SV quyết định điền sau; phải chốt trước lịch nộp |
| Bộ ba không trùng thành viên nhóm | SV xác nhận không trùng | Đã xác nhận trong chat |
| Công cụ | Postman + Newman, HTML reporter | Phương án đã chọn; thiết lập ở Giai đoạn 1 |
| Thực thi | SUT gốc; fixture riêng và localhost được phép | Chưa khởi chạy trong giai đoạn này |
| Sửa SUT | Giữ nguyên SUT; lỗi thật báo GitHub Issues kèm ảnh | Đã chốt |
| Commit/push | Sinh viên thực hiện theo từng mốc | AI chuẩn bị artifact và đề xuất message |
| Video demo | Có, demo generator cho một API | SV quay và đăng YouTube |

## 2. Ba API mục tiêu

| Mã làm việc | Pool / tính năng | Endpoint mục tiêu | Căn cứ yêu cầu hiện tại |
|---|---|---|---|
| API-A | Pool A — FR-04 Profile | `PUT /api/users/me` | FR-04, SEC-02, SEC-06; API specification mục 2.2 |
| API-B | Pool B — FR-08 Checkout | `POST /api/checkout` | FR-08, SEC-02; liên hệ FR-10 khi thiết kế workflow đơn hàng; API specification mục 4.3 |
| API-C | Pool C — FR-15 Product Management, thao tác cập nhật | `PUT /api/products/:id` | FR-12, FR-15, SEC-02, SEC-03; API specification mục 3.3 |

Phạm vi là backend API. Mobile và các hành vi chỉ thuộc UI không được tự coi là validation API. Product CRUD là phạm vi rộng trong HW02; HW06 đã được SV chốt cụ thể thành **PUT cập nhật**, không lấy toàn bộ CRUD làm ba API khác nhau.

Các request phụ trợ như đăng nhập, đọc profile/product, danh mục, giỏ và đơn hàng chỉ được bổ sung vào setup/oracle/workflow khi có mục tiêu rõ. Ghi riêng khỏi ba API mục tiêu; không dùng chúng để tăng số API đã chọn. Với FR-10, bước phân tích phải chỉ ra chuỗi setup/event/assertion và endpoints phụ trợ cần thiết; chỉ tạo đơn chưa chứng minh đã phủ cả lifecycle.

## 3. Nguồn và giới hạn sử dụng

| Nguồn | Vai trò | Cách sử dụng |
|---|---|---|
| [Đề HW06](../2026.HW06.API%20Testing_En.pdf) | Yêu cầu bài tập và bằng chứng nộp | Nguồn cho checklist và kế hoạch |
| [SRS hiện tại](../eshop-sut/README.md) | Quy tắc nghiệp vụ | Nguồn expected có dẫn FR/SEC |
| [API specification hiện tại](../eshop-sut/api_specification.md) | Endpoint, tham số và giao tiếp được mô tả | Nguồn request và schema/status nếu có định nghĩa |
| [Setup guide](../eshop-sut/setup_guide.md) | Cách dựng môi trường | Không dùng làm oracle thay SRS |
| Báo cáo HW02 do SV gửi | Chọn tính năng/pool | Chỉ dùng statement phạm vi ở dòng 7: A04 Profile, B08 Checkout, C15 Product Management, D Mobile Register; HW06 bỏ D |
| Hai PDF trong `resources/` | Phương pháp Decision Table và State Transition | Đối chiếu kỹ thuật, không tạo nghiệp vụ mới |

Đường dẫn nguồn HW02: `D:/university/software-testing/HW02/23120355_HW02_AI_DomainTesting_100/report.md`.

Theo yêu cầu SV, **không chuyển test cases, expected, assumptions/quyết định nghiệp vụ cũ, bugs, kết quả, điểm số hoặc cấu trúc báo cáo HW02 sang HW06**. Source registry của bước thiết kế test chỉ đưa nội dung đặc tả hiện tại vào oracle; báo cáo cũ được gắn vai trò `feature-selection-only`.

## 4. Các điểm phải xử lý ở giai đoạn tiếp theo

Đây là danh sách đầu vào/gap ban đầu, chưa phải ma trận Domain, test cases hoặc bug report.

| ID | Nội dung | Nguồn / tình trạng | Bước xử lý |
|---|---|---|---|
| IN-01 | Lớp/khóa và deadline | SV chủ động để điền sau | SV bổ sung; chưa điền thay |
| IN-02 | Đọc bài giảng API Testing | SV đã xác nhận đọc trong chat ngày 07/12/2026 | Đã hoàn tất việc đọc; nguồn phương pháp trong workspace hiện có Decision Table/State Transition |
| GAP-01 | Response schemas và status/error variants của ba operation chưa được mô tả đầy đủ | API specification có cách gọi nhưng không đủ contract response chi tiết | Phân tích schema theo phần có nguồn; ghi gap, không tự lấy response/code làm chuẩn |
| GAP-02 | Các quy tắc input chưa mô tả phải tách khỏi SPEC constraints | Đối chiếu riêng FR-04/FR-08/FR-15 và contract | Phân tích từng parameter ở 3.1; không nhập assumptions từ HW02 |
| GAP-03 | Hành vi giao tiếp khi client total không có authority | FR-08 yêu cầu backend tính đúng; cách trả lỗi/tiếp tục cần căn cứ riêng | Không tự chốt reject/ignore từ bài cũ |
| GAP-04 | Applicability và cách quan sát SEC-01–SEC-07 | Ba API chỉ liên quan trực tiếp một phần security requirements | Lập matrix áp dụng/không áp dụng/chưa xác minh, có lý do; chưa tuyên bố đủ security coverage |
| GAP-05 | FR-10 và supporting endpoints trong workflow checkout | Cần thiết kế setup và assertions cho chuyển trạng thái | Chốt model từ đặc tả hiện tại khi phân tích API-B; không nhận coverage từ setup không được kiểm tra |
| ENV-01 | Thông tin tài khoản demo giữa setup guide và SRS có khác biệt | Chỉ là điểm cần xác minh fixture | Giai đoạn 1 xác minh seed/cách tạo account; không đổi expected theo implementation |
| ENV-02 | Công cụ/kết nối cần xác minh tại thời điểm dựng môi trường | Chưa cài Newman/chưa chạy backend trong lượt này | Giai đoạn 1 kiểm tra phiên bản, GitHub và readiness |

## 5. Baseline thực tế

- Git HEAD lúc khảo sát: `70b2f61` (`first commit`); phần lớn artifacts hiện có còn untracked.
- [Snapshot SUT](sut-baseline.json) ghi SHA-256 theo file tại thời điểm này, không phải kết quả thực thi hoặc revision upstream đã xác minh.
- Các skills và audit hiện có không được tính thành test cases HW06 đã chạy.
- Root README là trang điều hướng/progress, chưa phải báo cáo cuối đã tự chấm.
- Chưa stage/commit/push, chưa cài dependencies, chưa seed/reset DB, chưa gọi API, chưa tạo collection/CI/bug issue trong lượt này.

## 6. Bàn giao HUMAN và điều kiện đóng Giai đoạn 0

- [x] SV chọn bộ ba theo pool từ HW02, chốt API-C là PUT và xác nhận không trùng nhóm.
- [x] Đã ghi MSSV/họ tên; lớp/deadline được phép bổ sung sau.
- [x] Đã lưu plan CI tăng dần và checklist đề bài.
- [x] Có baseline hash nguồn; giữ nguyên SUT.
- [ ] SV review phạm vi này và checklist, xác nhận hoặc yêu cầu sửa.
- [x] SV xác nhận đã đọc bài giảng API Testing trước khi bắt đầu thiết kế test chính.
- [ ] SV commit/push mốc tài liệu Giai đoạn 0 và báo SHA/kết quả.

Commit tài liệu Giai đoạn 0 có thể thực hiện sau khi review:

```powershell
git add -- README.md docs/HW06-PLAN.md docs/requirements-checklist.md docs/phase-00-scope.md docs/progress.json docs/sut-baseline.json
git diff --cached --stat
git diff --cached
git commit -m "docs: record HW06 scope and phased execution plan"
git push
```

Đây là commit tài liệu Giai đoạn 0. Baseline đầy đủ của skills/SUT/audit cùng ignore rules sẽ chuẩn bị ở Giai đoạn 1 để SV kiểm tra trước khi stage; không dùng `git add .` cho toàn bộ working tree hiện tại.

Sau review/commit, chỉ chuyển sang **Giai đoạn 1 — baseline và môi trường**; chưa chạy toàn bộ bài.

``````

## docs/requirements-checklist.md

``````text
# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Ngày đối chiếu: 07/12/2026.

`Chưa thực hiện` không đồng nghĩa thiếu yêu cầu trong plan. Chỉ chuyển `Đạt` sau khi có artifact và bằng chứng tương ứng. `Có nền tảng` chưa phải hoàn tất yêu cầu. Các mục CI bên dưới ghi rõ phạm vi hai run mẫu theo quyết định của SV.

## Cách sử dụng

Đây là checklist **toàn bộ bài HW06**, không phải danh sách cần làm hết ở Giai đoạn 0. Đọc để kiểm tra kế hoạch có bỏ sót yêu cầu hoặc phân công sai; mỗi mục được cập nhật ở giai đoạn tương ứng khi có bằng chứng. Không đánh dấu hoàn thành các mục tương lai chỉ vì đã đọc checklist.

Hiện tại, SV chỉ cần review bộ ba API và các quyết định trong [phạm vi Giai đoạn 0](phase-00-scope.md), phản hồi chỗ cần sửa, rồi commit/push mốc tài liệu. SV đã xác nhận đọc bài giảng API Testing; không cần xác nhận lại mục đó. Việc review checklist khác với human audit từng test case ở Giai đoạn 3.3.

## Danh sách yêu cầu

| ID | Yêu cầu / căn cứ đề | Giai đoạn / người thực hiện | Artifact hoặc bằng chứng nghiệm thu | Trạng thái ban đầu |
|---|---|---|---|---|
| HW06-01 | Bài cá nhân; hạn Moodle; không nộp trễ — §1, §17 | 0, cuối bài — HUMAN | Danh tính, deadline SV cung cấp, xác nhận nộp | Đã có tên/MSSV; deadline điền sau |
| HW06-02 | Chọn 3 API, một từ A/B/C; không dùng D — §5 | 0 — AI đối chiếu, HUMAN chốt | PUT users/me; POST checkout; PUT products/:id | Đã chốt trong chat |
| HW06-03 | Bộ ba không trùng hoàn toàn với thành viên nhóm — §5 | 0 — HUMAN | Xác nhận của SV | SV đã xác nhận không trùng |
| HW06-04 | Đọc bài giảng API Testing trước thiết kế — §6 | 0/2 — HUMAN | Xác nhận đọc và nguồn bài giảng | SV đã xác nhận đọc ngày 07/12/2026; workspace có 2 PDF phương pháp |
| HW06-05 | Làm việc với AI từng bước theo kỹ thuật, không một prompt làm hết — §2, §6 | Mỗi chặng — HUMAN dẫn dắt, AI thực hiện | Prompt/output thật, bảng phân tích và quyết định | Đã có plan theo chặng |
| HW06-06 | Mục tiêu ≥35 test case AI/API — §6.1 | 3.2 — AI, HUMAN review | Snapshot AI ban đầu, IDs duy nhất và số lượng/API | Chưa sinh |
| HW06-07 | Domain partitions trên mọi parameter — §6.1 | 3.1 — AI, HUMAN review | Input/context inventory, classes, boundaries và traceability | Chưa phân tích |
| HW06-08 | State transitions, FR-10 và cancellation rules — §6.1 | 3.1/3.5 — AI, HUMAN review | Model/table/sequences, valid/invalid attempts, actual checks | Chưa thiết kế; cần supporting workflow cho API-B |
| HW06-09 | Security theo SEC-01–SEC-07 và rủi ro phù hợp — §6.1 | 3.1/3.5 — AI, HUMAN review | Applicability matrix, security checks, oracle/evidence | Chưa phân tích; không tự nhận full coverage |
| HW06-10 | Response shape/schema theo spec — §6.1 | 3.1/3.5 — AI, HUMAN review | Variant/constraint inventory, schemas/assertions có nguồn | Chưa phân tích; contract gaps đã ghi |
| HW06-11 | Human audit từng case: VALID/INVALID/INCOMPLETE, lý do và sửa — §6.2 | 3.3 — HUMAN, AI ghi/chỉnh theo phản hồi | Review từng ID; before/after và nguồn | Chưa có case để audit |
| HW06-12 | ≥5 case tự bổ sung/API, giải thích AI bỏ sót — §6.3 | 3.4 — HUMAN; AI định dạng | Case origin HUMAN riêng, chưa có trong output AI; rationale | Chưa thực hiện |
| HW06-13 | Execute bằng Postman + Newman hoặc công cụ thay thế — §6.4 | 3.5 — AI chạy CLI, HUMAN kiểm chứng | Collection/data, raw results, HTML report | Đã chọn Postman + Newman; chưa chạy |
| HW06-14 | Mọi request có X-Student-Id — §6.4 | 1/3.5 — AI thiết lập, HUMAN xác nhận | Header 23120355 kể cả setup trong suite | Đã có giá trị; chưa cấu hình request |
| HW06-15 | Ảnh console thật từ pre-request script chứng minh header — §11 | 3.5 — HUMAN | Screenshot Postman Console gắn với request/run thật | Chưa có |
| HW06-16 | Newman output thật, hostname khớp deployment; localhost hợp lệ — §11 | 3.5 — AI tạo qua chạy thật, HUMAN review | Raw console/output + HTML, base URL và run metadata | Chưa có |
| HW06-17 | Bug thật ghi Markdown và GitHub Issues, mỗi issue có ảnh — §6.5 | 3.6 — AI tái hiện/soạn, HUMAN review/chụp | Steps/data/expected/actual, issue URL, screenshot | Chưa thực thi; không nhập findings HW02 |
| HW06-18 | Dùng nhiều tính năng Postman phù hợp và liệt kê thực tế — §6 | 1/3/4 — AI + HUMAN | Workspace/collection/variables/environment/scripts/data-driven runs và bằng chứng | Chưa thiết lập |
| HW06-19 | Tích hợp API tests vào CI/CD — §6 | Sau khi có cases đã kiểm chứng — AI + HUMAN | Pipeline chạy backend/fixtures/Newman, lưu artifacts kể cả fail | Chưa có |
| HW06-20 | Hai commit/run mẫu: all-pass và một case fail — §6 | CI tăng dần — HUMAN commit/push, AI hỗ trợ | Run 1: 2 case pass; run 2: giữ 2 case + 1 bug case fail; SHA/URLs/ảnh ghi rõ phạm vi | Đã chốt phương án; chưa thực hiện |
| HW06-21 | Sau hai run, tiếp tục full suite và giữ kết quả bug thật — phương án SV chốt | 4 — AI + HUMAN | Full-suite results riêng; không gọi run 2-case là all-pass của full suite cuối | Chưa thực hiện |
| HW06-22 | Báo cáo CI ngắn: config, hai runs, screenshots/links — §6, §14 | 5 — AI soạn, HUMAN review/chụp | Báo cáo CI, scopes/counts, commit SHAs/run links | Chưa có |
| HW06-23 | Thiết kế AI-driven test generator; diagram tự thiết kế/vẽ — §7, §11 | 2 — HUMAN diagram, AI hỗ trợ phân tích | File diagram gốc và PNG; phân biệt Mermaid AI trong lịch sử | Có diagram ban đầu; cần SV hoàn thiện |
| HW06-24 | Pseudocode của generator — §7, §14 | 2 — AI soạn, HUMAN review | Pseudocode .md/.py khớp thiết kế | Có pseudocode trong skill; chưa duyệt bản nộp riêng |
| HW06-25 | Skill reusable được khuyến khích — §7 | 2 — AI tạo, HUMAN review | Skills, contract, test tích hợp | Có skills đã review nội dung; chưa kiểm chứng generator end-to-end |
| HW06-26 | Video YouTube demo sinh test cho một API được khuyến khích — §7 | 5 — HUMAN quay/đăng, AI chuẩn bị | Video thật và URL | SV chọn thực hiện; chưa quay |
| HW06-27 | AI Audit Report bắt buộc; công cụ/thời gian/prompt/output từng tương tác — §2, §9 | Liên tục — AI sync, HUMAN review | Audit .md/.pdf, log nguyên văn, mapping và verdict | Có audit/logger; sẽ mở rộng theo artifact |
| HW06-28 | AI Critique 200–300 từ, lỗi/thiếu/nguyên nhân/bài học — §10 | 5 — HUMAN nhận xét, AI biên tập | Bản critique .md/.pdf được SV duyệt | Chưa viết |
| HW06-29 | Commit riêng từng bước; git log file text — §12 | Mọi mốc — HUMAN commit, AI xuất log thật | Commits analysis/generation/audit/extension/execution/bugs; git-log.txt | Chỉ có 1 commit; chưa commit tài liệu hiện tại |
| HW06-30 | Main report Markdown + PDF, có API testing và audit — §14 | 5 — AI soạn/render, HUMAN review | Report .md/.pdf, phụ lục và liên kết | Chưa có main report HW06 |
| HW06-31 | Excel test cases và test summary — §14 | 5 — AI tạo, HUMAN kiểm tra | Workbook, dữ liệu khớp canonical cases và raw results | Chưa tạo |
| HW06-32 | Public GitHub repository chứa collections/scripts/reports — §14 | 1/cuối bài — HUMAN + AI | Repo URL công khai và files mở được | Có origin; chưa xác minh visibility/kết nối hiện tại |
| HW06-33 | README có self-assessment và counts API/generated/added/executed/pass/fail/bugs — §14 | 5/cuối bài — AI tổng hợp, HUMAN tự chấm | README và số liệu có căn cứ | Có khung ban đầu, chưa tự chấm |
| HW06-34 | Thang điểm 30/30/30/10 và tổng 100 — §15 | Cuối bài — HUMAN | Bảng tự chấm theo 4 tiêu chí | Chưa tự chấm |
| HW06-35 | ZIP đúng tên MSSV_HW06_AI_API_điểm-3-chữ-số.zip, đủ hồ sơ — §14, §17 | Cuối bài — AI kiểm kê/đóng gói, HUMAN kiểm tra/nộp | 23120355_HW06_AI_API_<000–100>.zip; đủ file bắt buộc | Chưa đóng gói |
| HW06-36 | Disclosure, độc lập bài làm kể cả prompts; nộp Moodle đúng hạn — §9, template, §14, §17 | Cuối bài — HUMAN | Disclosure được xác nhận/ký, kiểm tra độc lập và biên nhận nộp | Chưa ký/nộp |
| HW06-37 | Có thể vấn đáp: 30% SV, 5–7 phút tuần sau deadline — §13 | Sau bàn giao — HUMAN, AI hỗ trợ luyện | SV giải thích được test/oracle/bug/CI/AI decisions thật | Chưa đến giai đoạn |
| HW06-38 | OpenAPI chuyển đổi tùy chọn; AI sinh thì phải audit — §14 | Khi có nhu cầu — AI + HUMAN | File .yaml/.json và audit nếu thực hiện | Tùy chọn; chưa chọn |
| HW06-39 | LLM testing tools tùy chọn; khai báo công cụ thật — §8 | Khi có nhu cầu — AI + HUMAN | Tên công cụ, output và disclosure nếu dùng | Tùy chọn; chưa chọn |

## Quy tắc nghiệm thu xuyên suốt

- Requirement coverage không suy ra từ số case; phải có assertion có căn cứ và đường setup khả thi.
- Tách designed/executed/verified, human verdict và execution status. Observation-only không tự có Pass/Fail.
- Không sửa expected để khớp SUT; không sửa SUT để tạo run xanh.
- Hai commit CI được tạo tuần tự từ kết quả thật, không tái dựng lịch sử sau khi làm xong toàn bộ bài.
- Ghi rõ run 1 có 2 case, run 2 có 3 case; full suite cuối có báo cáo riêng.
- Hình header, Newman output và diagram phải có nguồn thật đúng quy định §11.
- Thiếu tài liệu bắt buộc bị quy định 0 điểm; checklist cuối phải kiểm từng file/link, không chỉ đếm tổng.

``````

## docs/progress.json

``````text
{
  "current_phase": "0",
  "phase_status": "READY_FOR_HUMAN_REVIEW",
  "student": {
    "name": "Võ Hữu Thắng",
    "student_id": "23120355",
    "class_or_cohort": null,
    "deadline_moodle": null,
    "deferred_by_student": [
      "class_or_cohort",
      "deadline_moodle"
    ]
  },
  "api_selection": {
    "status": "CONFIRMED",
    "feature_selection_source": "HW02 report: scope statement only",
    "old_cases_or_decisions_imported": false,
    "nonduplicate_group_confirmed": true,
    "apis": [
      {
        "id": "API-A",
        "pool": "A",
        "feature": "FR-04 Profile",
        "method": "PUT",
        "path": "/api/users/me"
      },
      {
        "id": "API-B",
        "pool": "B",
        "feature": "FR-08 Checkout",
        "method": "POST",
        "path": "/api/checkout"
      },
      {
        "id": "API-C",
        "pool": "C",
        "feature": "FR-15 Product update",
        "method": "PUT",
        "path": "/api/products/:id"
      }
    ]
  },
  "decisions": {
    "sut_modification_allowed": false,
    "commit_and_push_owner": "HUMAN",
    "video_demo_selected": true,
    "ci_strategy": "two verified passing cases -> add one verified bug case -> expand to full suite",
    "ci_scope_disclosure_required": true
  },
  "human_actions_pending": [
    "Review phase-00 scope and requirement checklist",
    "Commit/push phase-00 documents and provide commit SHA"
  ],
  "plan_source": {
    "source_ordinal": 905,
    "timestamp_utc": "2026-12-07T11:35:56.826Z",
    "sha256_utf8": "4c6d6d157e069e9c1126ef28f53ca7a019465f7e68c552d3078c88c43bbbc7a3"
  },
  "baseline": {
    "git_head": "70b2f6188bf7649ba368aabfe411bb4f8a96b2c3",
    "sut_file_count": 66,
    "manifest": "docs/sut-baseline.json"
  },
  "execution": {
    "api_calls_made": false,
    "dependencies_installed": false,
    "sut_seeded_or_reset": false,
    "test_cases_generated": 0,
    "test_cases_executed": 0,
    "ci_runs": 0
  },
  "phases": {
    "0": "READY_FOR_HUMAN_REVIEW",
    "1": "NOT_STARTED",
    "2": "NOT_STARTED",
    "3": "NOT_STARTED",
    "4": "NOT_STARTED",
    "5": "NOT_STARTED",
    "final_submission": "NOT_STARTED"
  },
  "course_reading": {
    "confirmed_by_student": true,
    "source_message_id": "M001100",
    "timestamp_utc": "2026-12-07T11:55:50.920Z"
  }
}

``````
