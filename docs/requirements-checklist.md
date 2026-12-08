# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Ngày đối chiếu: 07/12/2026.

`Chưa thực hiện` không đồng nghĩa thiếu yêu cầu trong plan. Chỉ chuyển `Đạt` sau khi có artifact và bằng chứng tương ứng. `Có nền tảng` chưa phải hoàn tất yêu cầu. Các mục CI bên dưới ghi rõ phạm vi hai run mẫu theo quyết định của SV.

## Cách sử dụng

Đây là checklist **toàn bộ bài HW06**, không phải danh sách cần làm hết ở Giai đoạn 0. Đọc để kiểm tra kế hoạch có bỏ sót yêu cầu hoặc phân công sai; mỗi mục được cập nhật ở giai đoạn tương ứng khi có bằng chứng. Không đánh dấu hoàn thành các mục tương lai chỉ vì đã đọc checklist.

SV đã chốt bộ ba API và các quyết định trong [phạm vi Giai đoạn 0](phase-00-scope.md). Môi trường Giai đoạn 1 đã được kiểm chứng; SV đã yêu cầu AI commit/push mốc bàn giao. Giai đoạn 2 đã có pseudocode và kiểm tra giả lập, diagram hiện có đã được đối chiếu; AI tự kiểm tra đầu ra kỹ thuật, không đặt mốc review riêng từng file. SV đã xác nhận đọc bài giảng API Testing; không cần xác nhận lại mục đó. Việc review checklist khác với human audit từng test case ở Giai đoạn 3.3.

## Danh sách yêu cầu

| ID | Yêu cầu / căn cứ đề | Giai đoạn / người thực hiện | Artifact hoặc bằng chứng nghiệm thu | Trạng thái ban đầu |
|---|---|---|---|---|
| HW06-01 | Bài cá nhân; hạn Moodle; không nộp trễ — §1, §17 | 0, cuối bài — HUMAN | Danh tính, deadline SV cung cấp, xác nhận nộp | Đã có tên/MSSV; deadline điền sau |
| HW06-02 | Chọn 3 API, một từ A/B/C; không dùng D — §5 | 0 — AI đối chiếu, HUMAN chốt | PUT users/me; POST checkout; PUT products/:id | Đã chốt trong chat |
| HW06-03 | Bộ ba không trùng hoàn toàn với thành viên nhóm — §5 | 0 — HUMAN | Xác nhận của SV | SV đã xác nhận không trùng |
| HW06-04 | Đọc bài giảng API Testing trước thiết kế — §6 | 0/2 — HUMAN | Xác nhận đọc và nguồn bài giảng | SV đã xác nhận đọc ngày 07/12/2026; workspace có 2 PDF phương pháp |
| HW06-05 | Làm việc với AI từng bước theo kỹ thuật, không một prompt làm hết — §2, §6 | Mỗi chặng — HUMAN dẫn dắt, AI thực hiện | Prompt/output thật, bảng phân tích và quyết định | Đã có plan theo chặng |
| HW06-06 | Mục tiêu ≥35 test case AI/API — §6.1 | 3.2 — AI, HUMAN review | Snapshot AI ban đầu, IDs duy nhất và số lượng/API | API-A: 42 case (25 READY, 16 probes, 1 BLOCKED); B/C chưa sinh |
| HW06-07 | Domain partitions trên mọi parameter — §6.1 | 3.1 — AI, HUMAN review | Input/context inventory, classes, boundaries và traceability | API-A đã phân tích; gaps được giữ; B/C chưa bắt đầu |
| HW06-08 | State transitions, FR-10 và cancellation rules — §6.1 | 3.1/3.5 — AI, HUMAN review | Model/table/sequences, valid/invalid attempts, actual checks | Chưa thiết kế; cần supporting workflow cho API-B |
| HW06-09 | Security theo SEC-01–SEC-07 và rủi ro phù hợp — §6.1 | 3.1/3.5 — AI, HUMAN review | Applicability matrix, security checks, oracle/evidence | Chưa phân tích; không tự nhận full coverage |
| HW06-10 | Response shape/schema theo spec — §6.1 | 3.1/3.5 — AI, HUMAN review | Variant/constraint inventory, schemas/assertions có nguồn | Chưa phân tích; contract gaps đã ghi |
| HW06-11 | Human audit từng case: VALID/INVALID/INCOMPLETE, lý do và sửa — §6.2 | 3.3 — HUMAN, AI ghi/chỉnh theo phản hồi | Review từng ID; before/after và nguồn | API-A: HUMAN đã audit 42 case (25 VALID/17 INCOMPLETE); giữ lý do và gaps |
| HW06-12 | ≥5 case tự bổ sung/API, giải thích AI bỏ sót — §6.3 | 3.4 — HUMAN; AI định dạng | Case origin HUMAN riêng, chưa có trong output AI; rationale | API-A: 6 case HUMAN A-043–A-048 kèm lý do bỏ sót; B/C chưa thực hiện |
| HW06-13 | Execute bằng Postman + Newman hoặc công cụ thay thế — §6.4 | 3.5 — AI chạy CLI, HUMAN kiểm chứng | Collection/data, raw results, HTML report | Newman/HTML đã chạy smoke hạ tầng ở Giai đoạn 1; suite bài tập chưa chạy |
| HW06-14 | Mọi request có X-Student-Id — §6.4 | 1/3.5 — AI thiết lập, HUMAN xác nhận | Header 23120355 kể cả setup trong suite | Smoke hạ tầng và helper setup đã cấu hình 23120355; suite nghiệp vụ chưa tạo |
| HW06-15 | Ảnh console thật từ pre-request script chứng minh header — §11 | 3.5 — HUMAN | Screenshot Postman Console gắn với request/run thật | Chưa có |
| HW06-16 | Newman output thật, hostname khớp deployment; localhost hợp lệ — §11 | 3.5 — AI tạo qua chạy thật, HUMAN review | Raw console/output + HTML, base URL và run metadata | Chưa có |
| HW06-17 | Bug thật ghi Markdown và GitHub Issues, mỗi issue có ảnh — §6.5 | 3.6 — AI tái hiện/soạn, HUMAN review/chụp | Steps/data/expected/actual, issue URL, screenshot | Chưa thực thi; không nhập findings HW02 |
| HW06-18 | Dùng nhiều tính năng Postman phù hợp và liệt kê thực tế — §6 | 1/3/4 — AI + HUMAN | Workspace/collection/variables/environment/scripts/data-driven runs và bằng chứng | Chưa thiết lập |
| HW06-19 | Tích hợp API tests vào CI/CD — §6 | Sau khi có cases đã kiểm chứng — AI + HUMAN | Pipeline chạy backend/fixtures/Newman, lưu artifacts kể cả fail | Chưa có |
| HW06-20 | Hai commit/run mẫu: all-pass và một case fail — §6 | CI tăng dần — HUMAN commit/push, AI hỗ trợ | Run 1: 2 case pass; run 2: giữ 2 case + 1 bug case fail; SHA/URLs/ảnh ghi rõ phạm vi | Đã chốt phương án; chưa thực hiện |
| HW06-21 | Sau hai run, tiếp tục full suite và giữ kết quả bug thật — phương án SV chốt | 4 — AI + HUMAN | Full-suite results riêng; không gọi run 2-case là all-pass của full suite cuối | Chưa thực hiện |
| HW06-22 | Báo cáo CI ngắn: config, hai runs, screenshots/links — §6, §14 | 5 — AI soạn, HUMAN review/chụp | Báo cáo CI, scopes/counts, commit SHAs/run links | Chưa có |
| HW06-23 | Thiết kế AI-driven test generator; diagram tự thiết kế/vẽ — §7, §11 | 2 — HUMAN diagram, AI hỗ trợ phân tích | File diagram gốc và PNG; phân biệt Mermaid AI trong lịch sử | PNG/Excalidraw hiện có đã đủ các bước thiết kế; AI đã đối chiếu và đính chính checklist |
| HW06-24 | Pseudocode của generator — §7, §14 | 2 — AI soạn, HUMAN review | Pseudocode .md/.py khớp thiết kế | Có docs/generator-pseudocode.md; AI đã kiểm tra; SV review gộp generator theo §2 |
| HW06-25 | Skill reusable được khuyến khích — §7 | 2 — AI tạo, HUMAN review | Skills, contract, test tích hợp | Skills đã review nội dung; có synthetic design/export và 12 kiểm tra tích hợp, chưa kiểm chứng trên ba API bài tập |
| HW06-26 | Video YouTube demo sinh test cho một API được khuyến khích — §7 | 5 — HUMAN quay/đăng, AI chuẩn bị | Video thật và URL | SV chọn thực hiện; chưa quay |
| HW06-27 | AI Audit Report bắt buộc; công cụ/thời gian/prompt/output từng tương tác — §2, §9 | Liên tục — AI sync, HUMAN review | Audit .md/.pdf, log nguyên văn, mapping và verdict | Có audit/logger; sẽ mở rộng theo artifact |
| HW06-28 | AI Critique 200–300 từ, lỗi/thiếu/nguyên nhân/bài học — §10 | 5 — HUMAN nhận xét, AI biên tập | Bản critique .md/.pdf được SV duyệt | Chưa viết |
| HW06-29 | Commit riêng từng bước; git log file text — §12 | Mọi mốc — HUMAN commit, AI xuất log thật | Commits analysis/generation/audit/extension/execution/bugs; git-log.txt | Giai đoạn 0 đã commit/push 729f896; Giai đoạn 1 được SV ủy quyền AI commit/push; các mốc nghiệp vụ chưa thực hiện |
| HW06-30 | Main report Markdown + PDF, có API testing và audit — §14 | 5 — AI soạn/render, HUMAN review | Report .md/.pdf, phụ lục và liên kết | Chưa có main report HW06 |
| HW06-31 | Excel test cases và test summary — §14 | 5 — AI tạo, HUMAN kiểm tra | Workbook, dữ liệu khớp canonical cases và raw results | Chưa tạo |
| HW06-32 | Public GitHub repository chứa collections/scripts/reports — §14 | 1/cuối bài — HUMAN + AI | Repo URL công khai và files mở được | Đã xác minh repo PUBLIC; baseline Giai đoạn 1 được SV yêu cầu publish; chưa có test artifacts nghiệp vụ |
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
