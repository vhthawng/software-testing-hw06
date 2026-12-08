# HW06 — API Testing

Sinh viên: **Võ Hữu Thắng — 23120355**. Lớp/khóa và deadline: sinh viên sẽ bổ sung sau.

## Trạng thái thực hiện

**Giai đoạn 5 (phần AI) hoàn tất — Toàn bộ báo cáo chính, Excel 151 case, Bug Report, AI Critique dự thảo, kịch bản video demo và bản xuất PDF đã sẵn sàng cho sinh viên review và đóng gói nộp:**
- **API-A:** 48 case (19 Pass, 14 Fail, 15 Inconclusive, 0 Blocked; 2 nhóm bug #1–#2).
- **API-B:** 52 case (16 Pass, 23 Fail, 13 Inconclusive, 0 Blocked; 7 nhóm bug #3–#9).
- **API-C:** 51 case (9 Pass, 28 Fail, 14 Inconclusive, 0 Blocked; 6 nhóm bug #10–#15).
- **Full-suite CI run thật:** [48170414535](https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535) (44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked).
- **Việc HUMAN còn lại trước khi nén ZIP nộp Moodle:** chụp ảnh Postman Console có `X-Student-Id: 23120355` (§11), bổ sung ảnh cho Issues `#3`–`#15`, quay/đăng video demo YouTube, rà soát/chỉnh sửa `AI-Critique.md` + ký Disclosure trong `AI-Audit-Report.md`, điền lớp/deadline và bảng tự chấm điểm bên dưới.

| Pool | Tính năng | API mục tiêu |
|---|---|---|
| A | FR-04 Profile | `PUT /api/users/me` |
| B | FR-08 Checkout | `POST /api/checkout` |
| C | FR-15 Cập nhật sản phẩm | `PUT /api/products/:id` |

Sinh viên đã xác nhận bộ ba không trùng nhóm. Báo cáo HW02 chỉ được dùng để xác định tính năng/pool; HW06 thiết kế test mới từ SRS và API contract hiện tại.

## Tài liệu điều hướng

- **Hồ sơ nộp Giai đoạn 5 (Markdown + PDF + Excel):**
  - [Main Report](REPORT.md) ([PDF](REPORT.pdf))
  - [Excel 151 Test Cases & Summary](HW06-Test-Cases-and-Summary.xlsx)
  - [Consolidated Bug Report — 15 nhóm lỗi](BUG-REPORT.md) ([PDF](BUG-REPORT.pdf))
  - [AI Critique (279 từ — dự thảo SV review)](AI-Critique.md) ([PDF](AI-Critique.pdf))
  - [AI Audit Report](AI-Audit-Report.md) ([PDF](AI-Audit-Report.pdf)) và [nhật ký Codex](audit-evidence/live-conversation.md) + [nhật ký Antigravity](audit-evidence/antigravity-conversation.md)
  - [Kịch bản Video Demo & Ôn tập Vấn đáp](docs/VIDEO-DEMO-SCRIPT.md)
  - [Git Commit Log](git-commit-log.txt)
- [Danh sách Postman features đã dùng](docs/POSTMAN-FEATURES.md) và [Full Regression Collection](postman/HW06-Full-Regression.postman_collection.json).
- [API-C: kết quả thực thi & 6 nhóm bug](docs/API-C-EXECUTION-REPORT.md).
- [API-C: bàn giao sau Human Audit & Extension](docs/phase-03-api-c-handover.md).
- [API-B: kết quả thực thi & 7 nhóm bug](docs/API-B-EXECUTION-REPORT.md).
- [API-B: bàn giao sau Human Audit & Extension](docs/phase-03-api-b-handover.md).
- [API-A: kết quả thực thi](docs/API-A-EXECUTION-REPORT.md).
- [CI: hai run mẫu thật](docs/CI-REPORT.md).
- [API-A: bàn giao và review 42 case](docs/phase-03-api-a-handover.md).
- [Generator: bàn giao và việc review Giai đoạn 2](docs/phase-02-generator.md).
- [Pseudocode generator](docs/generator-pseudocode.md).
- [Plan đã chốt](docs/HW06-PLAN.md).
- [Phạm vi và bàn giao Giai đoạn 0](docs/phase-00-scope.md).
- [Checklist yêu cầu và bằng chứng](docs/requirements-checklist.md).
- [Môi trường, lệnh chạy và bàn giao Giai đoạn 1](docs/phase-01-environment.md).
- [Xem response API từ Postman CLI](evidence/environment/postman-cli-smoke/run-1796665706588/response.md).
- [Postman CLI smoke đã chạy](evidence/environment/postman-cli-check.json); Desktop import là tùy chọn.
- [HTML smoke hạ tầng](evidence/environment/newman-smoke.html), [console](evidence/environment/newman-smoke-console.txt) và [verification](evidence/environment/phase-01-verification.json).
- [Tiến độ có cấu trúc](docs/progress.json) và [baseline nguồn SUT](docs/sut-baseline.json).
- [AI Audit Report](AI-Audit-Report.md) và [nhật ký liên tục](audit-evidence/live-conversation.md).
- [Đề bài](2026.HW06.API%20Testing_En.pdf).

## Quy trình

Mỗi chặng: HUMAN hướng dẫn → AI thực hiện và tự kiểm tra → HUMAN review ở các mốc theo đề → commit/push từng bước (có thể giao AI) → chuyển chặng. Không yêu cầu duyệt riêng mọi file kỹ thuật. Generation, human audit, human extension và execution của mỗi API có mốc commit riêng.

Giữ nguyên SUT. CI tăng dần: commit đầu có hai case thật đang pass; commit sau thêm một case tái hiện bug thật để có đúng một case fail; sau đó tiếp tục full suite và ghi toàn bộ kết quả. Báo cáo ghi đúng số case của từng run.

## Test summary — kết quả hiện tại

| Chỉ số | Hiện tại |
|---|---|
| API mục tiêu đã chọn | 3 |
| Test case AI đã sinh cho HW06 | 133 (API-A: 42 [25 VALID / 0 INVALID / 17 INCOMPLETE]; API-B: 46 [20 VALID / 0 INVALID / 26 INCOMPLETE]; API-C: 45 gồm 44 gốc + 1 tách `C-024B` [27 VALID / 0 INVALID / 17 INCOMPLETE]) |
| Test case HUMAN tự bổ sung cho HW06 | 18 (API-A: 6 `A-043–A-048`; API-B: 6 `B-047–B-052`; API-C: 6 `C-045–C-050`) |
| Test case HW06 đã thực thi | 151 (API-A: 48; API-B: 52; API-C: 51) |
| Pass / Fail từ thực thi HW06 | 44 Pass / 65 Fail; Inconclusive 42, Blocked 0 (API-A: 19/14/15/0; API-B: 16/23/13/0; API-C: 9/28/14/0) |
| Bug HW06 đã tái hiện/xác nhận | 15 nhóm lỗi (API-A: 2 [#1](https://github.com/vhthawng/software-testing-hw06/issues/1)–[#2](https://github.com/vhthawng/software-testing-hw06/issues/2); API-B: 7 [#3](https://github.com/vhthawng/software-testing-hw06/issues/3)–[#9](https://github.com/vhthawng/software-testing-hw06/issues/9); API-C: 6 [#10](https://github.com/vhthawng/software-testing-hw06/issues/10)–[#15](https://github.com/vhthawng/software-testing-hw06/issues/15)) |
| Newman của bộ test nghiệp vụ / CI runs HW06 | Full suite 151 case (API-A 48 + API-B 52 + API-C 51); 2 run CI mẫu + 1 run mở rộng API-A + 1 run full suite 151 case ([48170414535](https://github.com/vhthawng/software-testing-hw06/actions/runs/48170414535)) |
| Newman smoke hạ tầng riêng | 1 request, 2 assertions, 0 failures; không tính vào số case bài tập |

Các số 0 chỉ phản ánh chưa thực hiện, không phải hệ thống không có lỗi hoặc bài đã đạt yêu cầu. Các unit tests của audit logger không tính là test API HW06.

## Tự đánh giá — HUMAN điền cuối bài

| Tiêu chí | Điểm tối đa | Điểm SV tự chấm |
|---|---|---|
| API-A: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-B: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-C: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| AI-driven API test generator | 10 | Chưa chấm |
| Tổng | 100 | Chưa chấm |

Link repository theo cấu hình origin: [vhthawng/software-testing-hw06](https://github.com/vhthawng/software-testing-hw06). Đã xác minh PUBLIC và truy cập được bằng GitHub CLI trong Giai đoạn 1.
