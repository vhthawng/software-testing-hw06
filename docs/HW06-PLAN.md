> Kế hoạch hiện hành, đã điều chỉnh cách phân công review. Bản plan lịch sử giữ trong bằng chứng cũ; trạng thái mới nhất xem [progress.json](progress.json).

# Kế hoạch hoàn thành HW06 — API Testing theo từng giai đoạn

## 1. Mục tiêu và phương án đã chốt

Hoàn thành ba API thuộc **Pool A, B, C** theo chu trình: phân tích → AI generate → human audit → human extension → execute → report bugs; có commit và bằng chứng tại từng giai đoạn.

- **Bạn cung cấp ba API sau**, xác nhận bộ ba không trùng hoàn toàn với thành viên nhóm.
- **Giữ nguyên SUT**; lỗi thật được báo cáo trên GitHub Issues kèm ảnh.
- Dùng **Postman + Newman**, xuất báo cáo HTML.
- **Giữ commit riêng từng bước theo §12**; HUMAN có thể ủy quyền AI commit/push từng mốc. Commit không mặc định đồng nghĩa đã review mọi file trong mốc đó.
- Có diagram do bạn tự thiết kế/vẽ, pseudocode, skills và **video demo một API**.
- **CI thực hiện tăng dần:** commit đầu chạy hai test pass; commit sau thêm một test tái hiện bug thật; sau đó mở rộng chạy toàn bộ suite.

Mục tiêu lập kế hoạch là **≥35 case AI/API và ≥5 case tự bổ sung/API**, tương ứng khoảng ≥120 case duy nhất. Số lượng không được tăng bằng test trùng, cách đếm assertion thành case hoặc quy tắc tự đặt.

Giai đoạn 0–1 đã commit/push; phần AI của Giai đoạn 2 đã hoàn tất, diagram hiện có đã được đối chiếu. Chưa sinh/chạy bộ test nghiệp vụ của ba API HW06.


## Phân công review theo đề

| Căn cứ | Việc HUMAN thực hiện | Cách tổ chức |
|---|---|---|
| §2 Human review | Đọc, hiểu, chịu trách nhiệm và sửa kết quả AI dùng trong bài nộp | Review gộp các đầu ra có ý nghĩa: phân tích/test design, generator và báo cáo; không tạo checkpoint riêng cho từng file phụ trợ. Không bỏ yêu cầu này của đề. |
| §6.2 Audit | Gắn VALID/INVALID/INCOMPLETE và lý do cho từng case AI của cả ba API; sửa case sai/thiếu | Đây là mốc review từng mục bắt buộc trước khi chốt bộ case để thực thi. |
| §6.3 Extend | Tự nghĩ ít nhất 5 case mới/API và giải thích AI bỏ sót | HUMAN tạo ý tưởng; AI chỉ hỗ trợ định dạng và tích hợp. |
| §7, §11 | Tự quyết định thiết kế và tự vẽ diagram | Diagram hiện có đã đủ các bước; không yêu cầu vẽ lại. |
| §9–10, §14–15 | Kiểm tra disclosure/audit, viết critique cá nhân, tự chấm và xác nhận nội dung bài nộp | Gộp ở mốc hoàn thiện báo cáo; không ép SV duyệt từng log tự động. |

AI tự kiểm tra contract, fixture, pseudocode consistency, validator, references, code/scripts, dependency, coverage calculations, pipeline, raw results và links. Chỉ báo HUMAN khi có quyết định nghiệp vụ/thiết kế chưa rõ, việc cá nhân/tài khoản AI không làm được, hoặc đến mốc HUMAN nêu trên. Đầu ra kỹ thuật vẫn để mở cho SV đọc theo §2, nhưng không yêu cầu verdict riêng cho từng helper file, không dùng việc chưa review helper làm điều kiện chặn giai đoạn.

Làm việc từng giai đoạn và từng kỹ thuật vẫn được giữ theo §2. Dừng ở cuối giai đoạn để bàn giao và chờ chỉ dẫn bước tiếp theo theo lựa chọn làm việc của SV; không gọi mọi lần bàn giao là một human review bắt buộc của đề. AI không tự điền verdict hoặc tuyên bố HUMAN đã review.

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
- Cung cấp quyền truy cập tài khoản nếu AI chưa có; AI tự xác minh repo công khai và nội dung public.
- **Commit/push baseline**, sau đó commit phần thiết lập môi trường.

Các công việc đã làm được ghi nhận tại baseline thực tế; không dựng lại lịch sử commit trước đó.

### Giai đoạn 2 — Hoàn thiện generator

**AI thực hiện**

- Đối chiếu skills với tài liệu phương pháp và contract chung.
- Chuẩn bị pseudocode, mô tả routing, coverage merge và AI review.
- Kiểm tra generator bằng dữ liệu giả lập độc lập; sửa lỗi tích hợp trước khi dùng cho bài chính.
- Giữ provenance `origin = AI/HUMAN`, human verdict và lịch sử sửa trong dữ liệu test.

**Bạn thực hiện**

- Diagram hiện có đã đáp ứng; không cần bổ sung lại các bước.
- Review gộp thiết kế generator khi dùng làm đầu ra bài nộp theo §2; không có mốc duyệt riêng contract, pseudocode, fixture hoặc validator.
- Giữ mốc commit/push thiết kế generator; HUMAN có thể giao AI thực hiện.

Không có human checkpoint bên trong workflow generator. AI tự review và sửa phần kỹ thuật, bàn giao gói thiết kế cùng giới hạn để SV có thể xem; không chặn giai đoạn vì thiếu verdict của từng file phụ trợ.

### Giai đoạn 3 — Chu kỳ cho từng API

Thực hiện lần lượt **API-A → API-B → API-C**. Trong mỗi API, chia thành nhiều lượt trao đổi cụ thể, không giao một prompt sinh và chạy toàn bộ.

| Chặng | AI thực hiện | Bạn thực hiện | Commit do bạn thực hiện |
|---|---|---|---|
| **Phân tích** | Trích input/context/rules/oracles; áp dụng từng kỹ thuật phù hợp; lập coverage obligations | Hướng dẫn AI từng bước; quyết định gaps nghiệp vụ cần HUMAN, review phân tích gộp với test design theo §2 | `API-X analysis` |
| **Generate** | Sinh mục tiêu ≥35 case, lưu bản ban đầu và bản AI self-review; deduplicate có truy vết | Không thêm vòng duyệt riêng; đánh giá output tại chặng Human audit ngay sau đó | `API-X generation` |
| **Human audit** | Cung cấp bảng review và áp dụng phản hồi | Gắn **VALID/INVALID/INCOMPLETE từng case**, dẫn nguồn, quyết định sửa/loại | `API-X human-audit` |
| **Human extension** | Định dạng, kiểm tra trùng và tích hợp ý tưởng bạn cung cấp | **Tự nghĩ ≥5 case mới/API**, giải thích vì sao AI bỏ sót | `API-X human-extension` |
| **Execute** | Tạo collection/data/assertions; chạy Newman; lưu raw output, HTML và actual results | Cung cấp thao tác/tài khoản nếu cần; ảnh và output phải từ run thật (§11). AI tự kiểm tra scripts/kết quả | `API-X execution` |
| **Report bugs** | Phân loại failures, tái hiện bug thật, soạn issue và report | Review gộp bug report trong kết quả bài nộp (§2); hỗ trợ chụp nếu AI không thể thu ảnh thật | `API-X bugs` |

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

- Thao tác GUI/chụp minh chứng thật chỉ khi AI không thu được bằng chứng hợp lệ; đề không bắt buộc mọi thao tác Runner do HUMAN.
- Review gộp kết quả suite và bug report theo §2; không thêm mốc duyệt scripts hoặc từng run.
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
- Review gộp các báo cáo và đầu ra AI dùng trong bộ nộp theo §2; không duyệt riêng từng file phụ trợ.
- Viết nhận xét cá nhân cho **AI Critique 200–300 từ**: AI sai/thiếu gì, nguyên nhân và bài học cộng tác.
- Kiểm tra audit/disclosure và kết luận theo mẫu sử dụng; phân biệt với AI Critique bắt buộc. Không gán việc xác nhận audit thành đã review tất cả artifacts.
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

- Hai case dùng lại human audit §6.2; không cần duyệt lại. AI tự kiểm tra pipeline.
- **Commit/push thứ nhất.**
- Kiểm tra GitHub Actions chạy xanh; chụp ảnh và lưu commit SHA/run URL.

**Tiêu chí đạt:** hai case đều pass; pipeline thành công; bằng chứng ghi đúng phạm vi hai case.

### Commit CI thứ hai — Bổ sung một case bug thật

**AI**

- Giữ hai case trước và assertions của chúng.
- Thêm đúng **một case đã tái hiện bug thật ổn định** trên SUT gốc.
- Giữ expected đúng đặc tả và liên kết case với GitHub Issue.

**Bạn — HUMAN**

- Case dùng lại human audit §6.2; không tạo mốc duyệt diff/pipeline riêng.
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
2. Hướng dẫn AI từng bước; review theo §2 và audit từng case theo §6.2, không duyệt riêng mọi helper artifact.
3. Gắn verdict từng case và tự đề xuất ≥5 case mới/API.
4. Tự thiết kế/vẽ diagram cuối.
5. Giữ commit riêng sau baseline, môi trường, thiết kế và từng chặng của mỗi API; có thể ủy quyền AI thao tác Git.
6. Thực hiện riêng hai commit CI mẫu; không gộp thành một commit.
7. Chụp minh chứng Postman Console, bugs, GitHub Issues và CI runs.
8. Quay/đăng video demo.
9. Xác nhận AI Critique, disclosure, tự chấm, ký và nộp Moodle.
10. Chuẩn bị vấn đáp **5–7 phút** nếu được chọn; AI hỗ trợ luyện câu hỏi dựa trên công việc thật.

AI tự kiểm tra staging, secrets và thay đổi, chuẩn bị commit message; thực hiện Git khi đã được giao đúng mốc. Không coi review staging là yêu cầu HUMAN bắt buộc của đề.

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

Trước đóng gói, AI kiểm tra chạy tái lập, ID/provenance, coverage tới assertions, thống kê khớp raw results, ảnh và links truy cập được, PDF hiển thị đúng. Bạn review gộp nội dung cuối theo §2, xác nhận tính độc lập của bài kể cả prompts và **tự nộp Moodle đúng hạn**.

**Mốc hiện tại:** Giai đoạn 2 hoàn tất phần AI; chờ chỉ dẫn commit/push hoặc bước tiếp theo. Không chờ review riêng contract/fixture. Giai đoạn 3 thực hiện từng chặng, giữ human audit từng case và human extension theo đề; không chạy hết bài một lần.
