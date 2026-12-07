# Giai đoạn 0 — Snapshot artifacts

Các file được tạo ở lượt chốt phạm vi. Báo cáo HW02 chỉ dùng để xác định pool/tính năng. Chưa có test cases hoặc kết quả chạy API. Verdict chờ SV review.

<a id="a11"></a>
## A11

### docs/HW06-PLAN.md

````markdown
> Bản lưu nguyên văn plan được chốt trong chat. Trạng thái/đầu vào mới nhất xem [Giai đoạn 0](phase-00-scope.md) và [progress.json](progress.json).

# Kế hoạch hoàn thành HW06 — API Testing theo từng giai đoạn

## 1. Mục tiêu và phương án đã chốt

Hoàn thành ba API thuộc **Pool A, B, C** theo chu trình: phân tích → AI generate → human audit → human extension → execute → report bugs; có commit và bằng chứng tại từng giai đoạn.

- **Bạn cung cấp ba API sau**, xác nhận bộ ba không trùng hoàn toàn với thành viên nhóm.
- **Giữ nguyên SUT**; lỗi thật được báo cáo trên GitHub Issues kèm ảnh.
- Dùng **Postman + Newman**, xuất báo cáo HTML.
- **Bạn trực tiếp commit/push**; AI chuẩn bị thay đổi, kiểm tra và đề xuất commit message.
- Có diagram do bạn tự thiết kế/vẽ, pseudocode, skills và **video demo một API**.
- **CI thực hiện tăng dần:** commit đầu chạy hai test pass; commit sau thêm một test tái hiện bug thật; sau đó mở rộng chạy toàn bộ suite.

Mục tiêu lập kế hoạch là **≥35 case AI/API và ≥5 case tự bổ sung/API**, tương ứng khoảng ≥120 case duy nhất. Số lượng không được tăng bằng test trùng, cách đếm assertion thành case hoặc quy tắc tự đặt.

Hiện đã có skills và audit; chưa có bộ test API HW06 được thực thi. Repo mới có một commit; cần commit baseline hiện tại trước khi bắt đầu các giai đoạn tiếp theo.

## 2. Trình tự thực hiện bài tập

### Giai đoạn 0 — Chốt phạm vi và đầu vào

**AI thực hiện**

- Lập checklist truy vết toàn bộ yêu cầu đề tới artifact và bằng chứng.
- Kiểm tra ba endpoint đúng Pool A/B/C, các API phụ trợ và yêu cầu liên quan.
- Đối chiếu SRS/API contract, ghi gaps và mâu thuẫn.
- Xác định applicability của domain, state transition, security SEC-01–SEC-07 và response schema; phần không áp dụng hoặc chưa thể xác minh phải có lý do.

**Bạn thực hiện**

- Cung cấp endpoint, MSSV, họ tên/lớp và deadline trên Moodle.
- Xác nhận bộ ba không trùng nhóm.
- Đọc bài giảng API Testing; cung cấp tài liệu môn học còn thiếu.
- Chốt các câu hỏi nghiệp vụ ảnh hưởng expected result.

**Mốc hoàn tất:** phạm vi được xác nhận; gap được giải quyết hoặc ghi rõ phần chưa thể kết luận.

### Giai đoạn 1 — Baseline và môi trường

**AI thực hiện**

- Chuẩn bị ignore rules, cấu trúc artifacts và lệnh chạy tái lập.
- Thiết lập Newman, HTML reporter và ghi phiên bản công cụ.
- Chuẩn bị fixture kiểm thử riêng, accounts/tokens/resources, recipes setup/reset/cleanup; giữ SUT gốc.
- Kiểm tra backend, GitHub và khả năng sử dụng Postman.
- Bật audit liên tục và sync bù các lượt lập kế hoạch từ log gốc.

**Bạn thực hiện**

- Xử lý đăng nhập/kết nối tài khoản khi cần.
- Xác nhận repository công khai, kiểm tra nội dung sẽ đưa lên repo.
- **Commit/push baseline**, sau đó commit phần thiết lập môi trường.

Các công việc đã làm được ghi nhận tại baseline thực tế; không dựng lại lịch sử commit trước đó.

### Giai đoạn 2 — Hoàn thiện generator

**AI thực hiện**

- Đối chiếu skills với tài liệu phương pháp và contract chung.
- Chuẩn bị pseudocode, mô tả routing, coverage merge và AI review.
- Kiểm tra generator bằng dữ liệu giả lập độc lập; sửa lỗi tích hợp trước khi dùng cho bài chính.
- Giữ provenance `origin = AI/HUMAN`, human verdict và lịch sử sửa trong dữ liệu test.

**Bạn thực hiện**

- **Tự hoàn thiện diagram cuối**, có các nhánh security/schema và vòng review.
- Review pseudocode, thiết kế và thay đổi skill.
- **Commit/push thiết kế generator.**

Human review nằm giữa các giai đoạn làm bài; không thêm checkpoint làm gián đoạn bên trong workflow generator.

### Giai đoạn 3 — Chu kỳ cho từng API

Thực hiện lần lượt **API-A → API-B → API-C**. Trong mỗi API, chia thành nhiều lượt trao đổi cụ thể, không giao một prompt sinh và chạy toàn bộ.

| Chặng | AI thực hiện | Bạn thực hiện | Commit do bạn thực hiện |
|---|---|---|---|
| **Phân tích** | Trích input/context/rules/oracles; áp dụng từng kỹ thuật phù hợp; lập coverage obligations | Chủ động yêu cầu từng bước, review bảng phân tích và chốt gaps | `API-X analysis` |
| **Generate** | Sinh mục tiêu ≥35 case, lưu bản ban đầu và bản AI self-review; deduplicate có truy vết | Kiểm tra phạm vi và tính đa dạng của output | `API-X generation` |
| **Human audit** | Cung cấp bảng review và áp dụng phản hồi | Gắn **VALID/INVALID/INCOMPLETE từng case**, dẫn nguồn, quyết định sửa/loại | `API-X human-audit` |
| **Human extension** | Định dạng, kiểm tra trùng và tích hợp ý tưởng bạn cung cấp | **Tự nghĩ ≥5 case mới/API**, giải thích vì sao AI bỏ sót | `API-X human-extension` |
| **Execute** | Tạo collection/data/assertions; chạy Newman; lưu raw output, HTML và actual results | Review scripts, kiểm chứng trên Postman và chụp bằng chứng | `API-X execution` |
| **Report bugs** | Phân loại failures, tái hiện bug thật, soạn issue và report | Review kết luận, chụp ảnh thực tế, xác nhận nội dung issue | `API-X bugs` |

Quy tắc bắt buộc:

- Phân hoạch từng parameter; chọn biên và expected có nguồn.
- State tests có đường setup khả thi, guard/actor và kiểm tra trạng thái sau từng bước.
- Security tests có đối chứng, ownership và kiểm tra tác động khi liên quan.
- Schema assertions bám contract; không tự biến response mẫu thành schema đầy đủ.
- Giữ ID ổn định, bản AI sinh ban đầu và lịch sử sửa.
- Test AI được bạn sửa **không tính vào năm case tự bổ sung**.
- Năm case tự bổ sung phải chưa xuất hiện trong tập AI đã lưu; AI không nghĩ thay rồi ghi nguồn HUMAN.
- Mọi request thuộc suite, kể cả setup, có `X-Student-Id: {StudentID}`.
- Có pre-request script ghi header ra console và ảnh chụp thật.
- Newman output dùng đúng hostname thực thi; `localhost/127.0.0.1` được chấp nhận.
- Phân biệt lỗi collection/fixture, spec gap và bug SUT. Giữ FAIL phát hiện bug thật.
- Bug có trong Markdown và GitHub Issues, mỗi issue kèm ảnh.

**Khi đã xác minh được hai case pass và một case tái hiện bug ổn định, thực hiện hai mốc CI ở Mục 3 trước khi tiếp tục mở rộng suite.** Không cần đợi hoàn thành cả ba API.

### Giai đoạn 4 — Hoàn thiện Postman và toàn bộ regression suite

Sau hai commit CI mẫu:

**AI thực hiện**

- Tiếp tục hoàn thiện chu kỳ của các API còn lại.
- Tích hợp bộ test đã audit và human extension vào full suite.
- Sử dụng workspace/collections, environments, variables, token extraction, pre-request/test scripts, schema checks, data-driven inputs, Collection Runner và Newman khi phù hợp.
- Chạy full suite trên fixture sạch; lưu mọi kết quả, kể cả nhiều bug cùng fail.
- Lập danh sách Postman features thực sự đã dùng, kèm vị trí/bằng chứng.

**Bạn thực hiện**

- Chạy Collection Runner với data file, kiểm tra console và chụp minh chứng.
- Review full suite, kết quả và các issue mới.
- **Commit/push từng phần mở rộng và lần thực thi hoàn chỉnh.**

Monitors và mock servers là tính năng cân nhắc thêm, không bắt buộc dùng tất cả. Mock responses không thay bằng chứng kiểm thử SUT thật.

### Giai đoạn 5 — Demo và báo cáo

**AI thực hiện**

- Chuẩn bị kịch bản video demo generator cho một API.
- Tạo Excel gồm cases, human review, traceability, actual/status và test summary.
- Soạn báo cáo chính, bug report, CI/CD report và danh sách Postman features.
- Cập nhật audit nguyên văn cùng artifact và verdict bạn cung cấp.
- Hỗ trợ biên tập AI Critique từ nhận xét thực tế của bạn.
- Xuất Markdown/PDF; kiểm tra bố cục, ảnh, bảng và liên kết.

**Bạn thực hiện**

- Quay demo thật, giải thích workflow và đăng YouTube.
- Review các báo cáo AI tạo.
- Viết nhận xét cá nhân cho **AI Critique 200–300 từ**: AI sai/thiếu gì, nguyên nhân và bài học cộng tác.
- Review kết luận audit theo mẫu; phân biệt với AI Critique bắt buộc.
- Điền thông tin, disclosure và xác nhận phần bản thân thực hiện.
- **Commit/push báo cáo đã review.**

## 3. CI/CD — Hai commit mẫu và mở rộng sau đó

### Chuẩn bị chung

AI thiết lập pipeline để cài dependencies, chuẩn bị fixture sạch, khởi động backend, kiểm tra readiness, chạy Newman và lưu HTML/raw logs kể cả khi fail.

Hai lần chạy mẫu phải dùng cùng SUT baseline, cấu hình môi trường và recipes fixture. Mỗi test được chọn phải có ID, expected theo đặc tả và đã được bạn review.

### Commit CI thứ nhất — Hai test pass

**AI**

- Chọn đúng **hai case đã thực thi và xác minh PASS**, ổn định, tái lập được.
- Tạo CI collection gồm hai case này và setup cần thiết.
- Ghi rõ đây là **suite CI ban đầu gồm hai case**.

**Bạn — HUMAN**

- Review hai case và pipeline.
- **Commit/push thứ nhất.**
- Kiểm tra GitHub Actions chạy xanh; chụp ảnh và lưu commit SHA/run URL.

**Tiêu chí đạt:** hai case đều pass; pipeline thành công; bằng chứng ghi đúng phạm vi hai case.

### Commit CI thứ hai — Bổ sung một case bug thật

**AI**

- Giữ hai case trước và assertions của chúng.
- Thêm đúng **một case đã tái hiện bug thật ổn định** trên SUT gốc.
- Giữ expected đúng đặc tả và liên kết case với GitHub Issue.

**Bạn — HUMAN**

- Review case và diff.
- **Commit/push thứ hai.**
- Xác nhận run có **hai case pass, một case fail do bug đã xác minh**, pipeline báo thất bại.
- Chụp ảnh, lưu commit SHA/run URL và liên kết issue.

**Tiêu chí đạt:** failure đến từ bug SUT, không phải lỗi script, setup hoặc dependency. Nếu kết quả chưa ổn định, xử lý fixture/test và chạy lại trước khi dùng làm minh chứng.

### Các commit tiếp theo — Full suite

- Tiếp tục thêm các case đã audit cho cả ba API.
- Chạy toàn bộ suite và giữ nguyên mọi bug tìm được.
- Pipeline full suite có thể đỏ khi phát hiện bug thật; raw results phải thể hiện đúng.
- Báo cáo CI phân biệt rõ: **run 1 có hai case, run 2 có ba case, các run sau là suite mở rộng/full suite**.
- Không mô tả run xanh hai case như bằng chứng toàn bộ bộ test cuối đều pass.

Phương án CI này đã được chốt cho kế hoạch; không còn mốc chờ quyết định CI.

## 4. Các mốc HUMAN và quản lý commit

Bạn trực tiếp thực hiện:

1. Chọn/xác nhận ba API, cung cấp thông tin sinh viên và deadline.
2. Hướng dẫn AI từng bước, review và quyết định trên artifacts.
3. Gắn verdict từng case và tự đề xuất ≥5 case mới/API.
4. Tự thiết kế/vẽ diagram cuối.
5. Commit/push sau baseline, môi trường, thiết kế và từng chặng của mỗi API.
6. Thực hiện riêng hai commit CI mẫu; không gộp thành một commit.
7. Chụp minh chứng Postman Console, bugs, GitHub Issues và CI runs.
8. Quay/đăng video demo.
9. Xác nhận AI Critique, disclosure, tự chấm, ký và nộp Moodle.
10. Chuẩn bị vấn đáp **5–7 phút** nếu được chọn; AI hỗ trợ luyện câu hỏi dựa trên công việc thật.

AI chuẩn bị commit message và danh sách thay đổi; bạn kiểm tra staging rồi commit. Mỗi mốc phải có artifacts đủ review trước khi chuyển bước.

## 5. Kiểm kê và điều kiện hoàn thành

Bộ nộp phải có:

- Ba API đúng pool và đủ generate → audit → extend → execute → bugs.
- Postman collection `.json`, environment/data/scripts cần thiết.
- Raw Newman output và **HTML report**, đúng hostname thực thi.
- Ảnh console chứng minh `X-Student-Id`.
- Bug report Markdown, GitHub Issues và ảnh cho từng issue.
- Pipeline, hai commit/run mẫu, screenshots và URLs.
- **Excel test cases và test summary**.
- Diagram tự vẽ, pseudocode, skills và link video demo.
- Báo cáo chính **Markdown + PDF**.
- AI Audit Report và AI Critique **Markdown + PDF**.
- Git commit log dạng text từ lịch sử thật.
- `README.md` có bảng tự chấm **30 + 30 + 30 + 10**, số API, cases AI sinh/tự thêm/executed/pass/fail và số bug; ghi blocked/inconclusive nếu có.
- Link GitHub repository công khai chứa collections, scripts và reports.
- ZIP tên `<StudentID>_HW06_AI_API_<SelfAssessedGrade>.zip`, điểm tự chấm ba chữ số `000–100`.

OpenAPI chuyển đổi là tùy chọn; nếu AI tạo thì phải audit.

Trước đóng gói, AI kiểm tra chạy tái lập, ID/provenance, coverage tới assertions, thống kê khớp raw results, ảnh và links truy cập được, PDF hiển thị đúng. Bạn review bộ ZIP, xác nhận tính độc lập của bài kể cả prompts và **tự nộp Moodle đúng hạn**.

**Bước triển khai tiếp theo chỉ là Giai đoạn 0 và baseline.** Sau đó hoàn thành từng chặng, bàn giao để bạn review/commit, rồi mới chuyển tiếp.

````

<a id="a12"></a>
## A12

### docs/requirements-checklist.md

````markdown
# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Ngày đối chiếu: 07/12/2026.

`Chưa thực hiện` không đồng nghĩa thiếu yêu cầu trong plan. Chỉ chuyển `Đạt` sau khi có artifact và bằng chứng tương ứng. `Có nền tảng` chưa phải hoàn tất yêu cầu. Các mục CI bên dưới ghi rõ phạm vi hai run mẫu theo quyết định của SV.

| ID | Yêu cầu / căn cứ đề | Giai đoạn / người thực hiện | Artifact hoặc bằng chứng nghiệm thu | Trạng thái ban đầu |
|---|---|---|---|---|
| HW06-01 | Bài cá nhân; hạn Moodle; không nộp trễ — §1, §17 | 0, cuối bài — HUMAN | Danh tính, deadline SV cung cấp, xác nhận nộp | Đã có tên/MSSV; deadline điền sau |
| HW06-02 | Chọn 3 API, một từ A/B/C; không dùng D — §5 | 0 — AI đối chiếu, HUMAN chốt | PUT users/me; POST checkout; PUT products/:id | Đã chốt trong chat |
| HW06-03 | Bộ ba không trùng hoàn toàn với thành viên nhóm — §5 | 0 — HUMAN | Xác nhận của SV | SV đã xác nhận không trùng |
| HW06-04 | Đọc bài giảng API Testing trước thiết kế — §6 | 0/2 — HUMAN | Xác nhận đọc và nguồn bài giảng | Chờ xác nhận; có 2 PDF phương pháp |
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

````

<a id="a13"></a>
## A13

### docs/phase-00-scope.md

````markdown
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
| IN-02 | Xác nhận đã đọc bài giảng API Testing và nguồn phương pháp còn thiếu | Hiện có Decision Table/State Transition; chưa có xác nhận đọc bài của SV | SV đọc/cung cấp thêm trước thiết kế chính |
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
- [ ] SV xác nhận đã đọc tài liệu môn học liên quan trước khi bắt đầu thiết kế test chính.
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

````

### docs/progress.json

````json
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
    "Confirm reading relevant course API-testing lectures",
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
  }
}

````

### docs/sut-baseline.json

````json
{
  "captured_at_utc": "2026-12-07T11:48:03.745741+00:00",
  "purpose": "Source fingerprint only; no SUT execution or validation",
  "workspace_git_head": "70b2f6188bf7649ba368aabfe411bb4f8a96b2c3",
  "sut_root": "eshop-sut",
  "upstream_revision_verified": false,
  "files": [
    {
      "path": "eshop-sut/api_specification.md",
      "bytes": 5895,
      "sha256": "488cbcb790099ba9cbb34c7c80ba04c6aec9e9ebb598f031ffa575737547b139"
    },
    {
      "path": "eshop-sut/backend/database.js",
      "bytes": 5162,
      "sha256": "50012f35c2cf0776dd837482d76adf701f0ee40cdcb9d80143278fccde034717"
    },
    {
      "path": "eshop-sut/backend/database.sqlite",
      "bytes": 36864,
      "sha256": "c63f00544180ba1fbb1427a9b9dd3f1784842698809972f33ce90482e7420ba6"
    },
    {
      "path": "eshop-sut/backend/package-lock.json",
      "bytes": 60850,
      "sha256": "15663a68dea9ceb74b8c0ebb6078f7637977c5368b4f175a10112214f003f205"
    },
    {
      "path": "eshop-sut/backend/package.json",
      "bytes": 418,
      "sha256": "b42d2fd7a0d11e136fa893df1c44b37c648e8efb995abe9fe806ff872c5ac417"
    },
    {
      "path": "eshop-sut/backend/server.js",
      "bytes": 18110,
      "sha256": "e2263811a1690a63a7dbb4446c3fd33fb87f50d073d9f8cdfab7083a52f5e8ed"
    },
    {
      "path": "eshop-sut/backend/test_profile.js",
      "bytes": 401,
      "sha256": "c6c40d8c9055ab8388edea20d32a0fb7482b2a037a7d25fe8dfb391de13965c9"
    },
    {
      "path": "eshop-sut/frontend-admin/.gitignore",
      "bytes": 277,
      "sha256": "d50ab07e11fa4bf3b1c7c3312e1d7baeab56cca756832ccf40476823ad2a38b7"
    },
    {
      "path": "eshop-sut/frontend-admin/eslint.config.js",
      "bytes": 589,
      "sha256": "9f9b44b8e55768eaf86e417b96919510b12055d87806e0e2f0703c5a0eb64817"
    },
    {
      "path": "eshop-sut/frontend-admin/index.html",
      "bytes": 379,
      "sha256": "5b07a50393b8680ba8bb6a934f97481bc70f21d74562eafef40b97cd41796c6b"
    },
    {
      "path": "eshop-sut/frontend-admin/package-lock.json",
      "bytes": 129646,
      "sha256": "e6849174a2b04edc42e86e2da2250d960c67440db2dca11773c626ebbb33166e"
    },
    {
      "path": "eshop-sut/frontend-admin/package.json",
      "bytes": 789,
      "sha256": "7480710172139223a6101dc9ae314ab9239d1d85308882b21c577ebf0d6fc722"
    },
    {
      "path": "eshop-sut/frontend-admin/postcss.config.js",
      "bytes": 86,
      "sha256": "374f669f08b18e67d0a7264fa45b71228017e604fe7f6db8a5c1bd5ba27e5c98"
    },
    {
      "path": "eshop-sut/frontend-admin/public/favicon.svg",
      "bytes": 9522,
      "sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66"
    },
    {
      "path": "eshop-sut/frontend-admin/public/icons.svg",
      "bytes": 5055,
      "sha256": "7ca2d67c9c3aebf50cdc8709ee8aacf8cdb8cc7ea6325ea94939caef5da1c53d"
    },
    {
      "path": "eshop-sut/frontend-admin/README.md",
      "bytes": 1043,
      "sha256": "a2648adf2f4e92d188d79e14c2b26e207bb0654e90beb5d99e7eb594d995fe65"
    },
    {
      "path": "eshop-sut/frontend-admin/src/App.css",
      "bytes": 3075,
      "sha256": "c2571ce7245629994b8adc84f6c48e1920f047a4e7e29c89a4aeb51eeb1b5433"
    },
    {
      "path": "eshop-sut/frontend-admin/src/App.jsx",
      "bytes": 34892,
      "sha256": "f43a7ed720eb2608563ab5329edc2858f4aab913ecfb57784b30a467803c5b5f"
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/hero.png",
      "bytes": 13057,
      "sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c"
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/react.svg",
      "bytes": 4126,
      "sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5"
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/vite.svg",
      "bytes": 8710,
      "sha256": "2f1f6c6f90a0ef7422cbb4cfafcd8ad329c507a18afdc34cc21fa72179b9c54a"
    },
    {
      "path": "eshop-sut/frontend-admin/src/index.css",
      "bytes": 194,
      "sha256": "fe45b8b501f6e1017fb3b854a55e110e88a4e72ccc7eabc637f64fad1fea701b"
    },
    {
      "path": "eshop-sut/frontend-admin/src/main.jsx",
      "bytes": 245,
      "sha256": "6bf20ed84acf549812a5aca0ace32c7fdbbc1a9e93897e240aaa69cd10964844"
    },
    {
      "path": "eshop-sut/frontend-admin/tailwind.config.js",
      "bytes": 193,
      "sha256": "af56bf883fdeb1a969e93a860f72b9afd5f3bbca20686c47a2314a82369ff670"
    },
    {
      "path": "eshop-sut/frontend-admin/vite.config.js",
      "bytes": 228,
      "sha256": "737f549c50a6b05933222c95662e8cb6a1d75e2b94011aab5647d87f2ff50a9d"
    },
    {
      "path": "eshop-sut/frontend-mobile/.gitignore",
      "bytes": 481,
      "sha256": "e251834bb25ee532544443f249277daffe44e9eab5e7c65d34a5bd8cdd1fa683"
    },
    {
      "path": "eshop-sut/frontend-mobile/App.js",
      "bytes": 42872,
      "sha256": "f32d1e6288602407d82b34ec2e1b39efb652ec82d1c4173dd6a4bf477795de1b"
    },
    {
      "path": "eshop-sut/frontend-mobile/app.json",
      "bytes": 685,
      "sha256": "02ea75559cb0b38dc12665de47236c88b7d3614771fa0602a8d8c70edcd3797f"
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/adaptive-icon.png",
      "bytes": 17547,
      "sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8"
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/favicon.png",
      "bytes": 1466,
      "sha256": "24272cdaeff82cc5facdaccd982a6f05b60c4504704bbf94c19a6388659880bb"
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/icon.png",
      "bytes": 22380,
      "sha256": "74c64047eb557b1341bba7a2831eedde9ddb705e6451a9ad9f5552bf558f13de"
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/splash-icon.png",
      "bytes": 17547,
      "sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8"
    },
    {
      "path": "eshop-sut/frontend-mobile/index.js",
      "bytes": 315,
      "sha256": "eeb521c7e92449108273176e095741230773d345d528455c1f70cf7f2e9c7ee1"
    },
    {
      "path": "eshop-sut/frontend-mobile/package-lock.json",
      "bytes": 342580,
      "sha256": "00a7e18e1ea354ebb71769f8905e8a88a754b1fd9c673cd753e36cd55c9d7878"
    },
    {
      "path": "eshop-sut/frontend-mobile/package.json",
      "bytes": 394,
      "sha256": "4dd021b710ae0cffe614eed6947bd041802127b83c33799ef7f20957c2c9ea54"
    },
    {
      "path": "eshop-sut/frontend-web/.gitignore",
      "bytes": 277,
      "sha256": "d50ab07e11fa4bf3b1c7c3312e1d7baeab56cca756832ccf40476823ad2a38b7"
    },
    {
      "path": "eshop-sut/frontend-web/eslint.config.js",
      "bytes": 589,
      "sha256": "9f9b44b8e55768eaf86e417b96919510b12055d87806e0e2f0703c5a0eb64817"
    },
    {
      "path": "eshop-sut/frontend-web/index.html",
      "bytes": 377,
      "sha256": "fc737b6e08805db5d332d646bd0dbceda8ee9c08a5a7ee4be316a75a5d27c077"
    },
    {
      "path": "eshop-sut/frontend-web/package-lock.json",
      "bytes": 129642,
      "sha256": "3a2f77044ea23f8aabcfeda91ce374bf04f8e5cd719171756ec6436df7b42608"
    },
    {
      "path": "eshop-sut/frontend-web/package.json",
      "bytes": 787,
      "sha256": "d4060489ce1e9aa1fc7427bc411feb648596e7aec30dce1417b9a79ffb3d2cdb"
    },
    {
      "path": "eshop-sut/frontend-web/postcss.config.js",
      "bytes": 86,
      "sha256": "374f669f08b18e67d0a7264fa45b71228017e604fe7f6db8a5c1bd5ba27e5c98"
    },
    {
      "path": "eshop-sut/frontend-web/public/favicon.svg",
      "bytes": 9522,
      "sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66"
    },
    {
      "path": "eshop-sut/frontend-web/public/icons.svg",
      "bytes": 5055,
      "sha256": "7ca2d67c9c3aebf50cdc8709ee8aacf8cdb8cc7ea6325ea94939caef5da1c53d"
    },
    {
      "path": "eshop-sut/frontend-web/README.md",
      "bytes": 1043,
      "sha256": "a2648adf2f4e92d188d79e14c2b26e207bb0654e90beb5d99e7eb594d995fe65"
    },
    {
      "path": "eshop-sut/frontend-web/src/App.css",
      "bytes": 3075,
      "sha256": "c2571ce7245629994b8adc84f6c48e1920f047a4e7e29c89a4aeb51eeb1b5433"
    },
    {
      "path": "eshop-sut/frontend-web/src/App.jsx",
      "bytes": 2785,
      "sha256": "87183b80b99bd8a7e51777642f9b4ae1ad849ee4669ec7ed123f62eca68c3fed"
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/hero.png",
      "bytes": 13057,
      "sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c"
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/react.svg",
      "bytes": 4126,
      "sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5"
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/vite.svg",
      "bytes": 8710,
      "sha256": "2f1f6c6f90a0ef7422cbb4cfafcd8ad329c507a18afdc34cc21fa72179b9c54a"
    },
    {
      "path": "eshop-sut/frontend-web/src/context/AuthContext.jsx",
      "bytes": 1330,
      "sha256": "562a306cbeaae152a5ebaf2f9feaf75a0da9f78618b798668ce1491ef0b4e968"
    },
    {
      "path": "eshop-sut/frontend-web/src/context/CartContext.jsx",
      "bytes": 841,
      "sha256": "9183a9c420522f26954aa995105100ae88070a2143ff2ccbe9e6163b4a1c104d"
    },
    {
      "path": "eshop-sut/frontend-web/src/index.css",
      "bytes": 234,
      "sha256": "6e36b259af03bf74eb83cc4e8126ed4e601f596c17c88435182f408d8e601344"
    },
    {
      "path": "eshop-sut/frontend-web/src/main.jsx",
      "bytes": 245,
      "sha256": "6bf20ed84acf549812a5aca0ace32c7fdbbc1a9e93897e240aaa69cd10964844"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Cart.jsx",
      "bytes": 2703,
      "sha256": "503d1f8a0f5b5e5f3eb91dd819795c1e04e6ca7a48cd4f8d5c99c8ffebe2c521"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Checkout.jsx",
      "bytes": 5540,
      "sha256": "c8246642b7935dc3feb93056f8b61990584a7f16f1f1759d7ecbc9172521287a"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/ForgotPassword.jsx",
      "bytes": 3588,
      "sha256": "a2005b8860b2cb24da63386ac38641c0278f274c441bdf0ad5a038ba829e49df"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Home.jsx",
      "bytes": 3618,
      "sha256": "d6bf712e66f605256afc1ccf6642adfd3cac5ef344aa3dac231dafb6c2547a52"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Login.jsx",
      "bytes": 2218,
      "sha256": "1809a1ec12da8e26217c84848c0f48d9008979cf985626dac6f68f2238e513dd"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/ProductDetail.jsx",
      "bytes": 2535,
      "sha256": "f9211ecb9a0a033029ad1ebd30b9fa5ce3c30beab7a657d7bba1f0e2b052dbe2"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Profile.jsx",
      "bytes": 7074,
      "sha256": "847f893bf17b311373d6670e027d0083f79bafa50d6552771e4c20fc29bd1469"
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Register.jsx",
      "bytes": 2897,
      "sha256": "813676211c74de395eb613808e2aa09d66a76b3544dd1b6364ed9882117e041c"
    },
    {
      "path": "eshop-sut/frontend-web/tailwind.config.js",
      "bytes": 193,
      "sha256": "af56bf883fdeb1a969e93a860f72b9afd5f3bbca20686c47a2314a82369ff670"
    },
    {
      "path": "eshop-sut/frontend-web/vite.config.js",
      "bytes": 168,
      "sha256": "5cabb639b6b62e19064337abc9f5b4fda0f83e50a47396ca9a3bba388abfdd13"
    },
    {
      "path": "eshop-sut/README.md",
      "bytes": 16759,
      "sha256": "7859599624a8f94e7b28859f5e3edbee71f275e1a71043e3efcab10d5ee14cdd"
    },
    {
      "path": "eshop-sut/run_servers.sh",
      "bytes": 225,
      "sha256": "d2fdf9305c21adb008b6a8957bf87a443c5b3b8557ca71dcd3763666c39e338f"
    },
    {
      "path": "eshop-sut/setup_guide.md",
      "bytes": 4347,
      "sha256": "78e6f4e8a9a46e62c770d818990349f430becefbb5ed0c9cb903779ea98ba072"
    }
  ]
}

````

### README.md

````markdown
# HW06 — API Testing

Sinh viên: **Võ Hữu Thắng — 23120355**. Lớp/khóa và deadline: sinh viên sẽ bổ sung sau.

## Trạng thái thực hiện

**Giai đoạn 0 — chờ sinh viên review và commit.** Chưa chuyển sang dựng môi trường hoặc sinh/chạy test API HW06.

| Pool | Tính năng | API mục tiêu |
|---|---|---|
| A | FR-04 Profile | `PUT /api/users/me` |
| B | FR-08 Checkout | `POST /api/checkout` |
| C | FR-15 Cập nhật sản phẩm | `PUT /api/products/:id` |

Sinh viên đã xác nhận bộ ba không trùng nhóm. Báo cáo HW02 chỉ được dùng để xác định tính năng/pool; HW06 thiết kế test mới từ SRS và API contract hiện tại.

## Tài liệu điều hướng

- [Plan đã chốt](docs/HW06-PLAN.md).
- [Phạm vi và bàn giao Giai đoạn 0](docs/phase-00-scope.md).
- [Checklist yêu cầu và bằng chứng](docs/requirements-checklist.md).
- [Tiến độ có cấu trúc](docs/progress.json) và [baseline nguồn SUT](docs/sut-baseline.json).
- [AI Audit Report](AI-Audit-Report.md) và [nhật ký liên tục](audit-evidence/live-conversation.md).
- [Đề bài](2026.HW06.API%20Testing_En.pdf).

## Quy trình

Mỗi chặng: HUMAN đưa yêu cầu → AI thực hiện → HUMAN review/quyết định → AI sửa theo phản hồi → HUMAN commit/push → chuyển chặng. Generation, human audit, human extension và execution của mỗi API có mốc commit riêng.

Giữ nguyên SUT. CI tăng dần: commit đầu có hai case thật đang pass; commit sau thêm một case tái hiện bug thật để có đúng một case fail; sau đó tiếp tục full suite và ghi toàn bộ kết quả. Báo cáo ghi đúng số case của từng run.

## Test summary — chưa có kết quả thực thi

| Chỉ số | Hiện tại |
|---|---|
| API mục tiêu đã chọn | 3 |
| Test case AI đã sinh cho HW06 | 0 |
| Test case HUMAN tự bổ sung cho HW06 | 0 |
| Test case HW06 đã thực thi | 0 |
| Pass / Fail từ thực thi HW06 | 0 / 0 |
| Bug HW06 đã tái hiện/xác nhận | 0 |
| Newman / CI runs HW06 | Chưa chạy |

Các số 0 chỉ phản ánh chưa thực hiện, không phải hệ thống không có lỗi hoặc bài đã đạt yêu cầu. Các unit tests của audit logger không tính là test API HW06.

## Tự đánh giá — HUMAN điền cuối bài

| Tiêu chí | Điểm tối đa | Điểm SV tự chấm |
|---|---|---|
| API-A: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-B: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-C: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| AI-driven API test generator | 10 | Chưa chấm |
| Tổng | 100 | Chưa chấm |

Link repository theo cấu hình origin: [vhthawng/software-testing-hw06](https://github.com/vhthawng/software-testing-hw06). Trạng thái public và khả năng truy cập sẽ được kiểm tra ở Giai đoạn 1.

````
