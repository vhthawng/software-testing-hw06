# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Cập nhật mới nhất: Giai đoạn 5 (09/12/2026).

`Chưa thực hiện` / `Chờ HUMAN` được giữ trung thực cho tới khi có bằng chứng thật; không tự đánh dấu đạt cho các hạng mục cá nhân do sinh viên thực hiện.

## Danh sách yêu cầu

| ID | Yêu cầu / căn cứ đề | Giai đoạn / người thực hiện | Artifact hoặc bằng chứng nghiệm thu | Trạng thái hiện tại |
|---|---|---|---|---|
| HW06-01 | Bài cá nhân; hạn Moodle; không nộp trễ — §1, §17 | 0, cuối bài — HUMAN | Danh tính, deadline SV cung cấp, xác nhận nộp | Đã có tên/MSSV (`23120355`); lớp/deadline chờ SV điền trước khi nộp |
| HW06-02 | Chọn 3 API, một từ A/B/C; không dùng D — §5 | 0 — AI đối chiếu, HUMAN chốt | `PUT /api/users/me`; `POST /api/checkout`; `PUT /api/products/:id` | **Đạt** |
| HW06-03 | Bộ ba không trùng hoàn toàn với thành viên nhóm — §5 | 0 — HUMAN | Xác nhận của SV | **Đạt** (SV đã xác nhận) |
| HW06-04 | Đọc bài giảng API Testing trước thiết kế — §6 | 0/2 — HUMAN | Xác nhận đọc và nguồn bài giảng | **Đạt** (xác nhận ngày 07/12/2026) |
| HW06-05 | Làm việc với AI từng bước theo kỹ thuật, không một prompt làm hết — §2, §6 | Mỗi chặng — HUMAN dẫn dắt, AI thực hiện | Prompt/output thật, bảng phân tích, commit riêng từng chặng | **Đạt** (xem `git-commit-log.txt` và phụ lục audit) |
| HW06-06 | Mục tiêu ≥35 test case AI/API — §6.1 | 3.2 — AI, HUMAN review | API-A: 42 AI; API-B: 46 AI; API-C: 44 AI gốc (45 sau tách `C-024B`) | **Đạt** (tổng 132 gốc / 133 sau tách) |
| HW06-07 | Domain partitions trên mọi parameter — §6.1 | 3.1 — AI, HUMAN review | `api-tests/API-{A,B,C}/analysis/domain.md` và `coverage-matrix.md` | **Đạt** |
| HW06-08 | State transitions, FR-10 và cancellation rules — §6.1 | 3.1/3.5 — AI, HUMAN review | `api-tests/API-B/analysis/state-transition.md`, `B-035`–`B-044`, `B-051`–`B-052` | **Đạt** |
| HW06-09 | Security theo SEC-01–SEC-07 và rủi ro phù hợp — §6.1 | 3.1/3.5 — AI, HUMAN review | `analysis/security.md` trên cả 3 API + kiểm chứng IDOR/AuthN/AuthZ/role escalation | **Đạt** (phạm vi ghi rõ giới hạn UI XSS & white-box SEC-05) |
| HW06-10 | Response shape/schema theo spec — §6.1 | 3.1/3.5 — AI, HUMAN review | `analysis/response-schema.md`; giữ rõ spec gap `GAP-01` và kiểm nhất quán `C-044` | **Đạt** (trung thực spec gaps) |
| HW06-11 | Human audit từng case: VALID/INVALID/INCOMPLETE, lý do và sửa — §6.2 | 3.3 — HUMAN, AI ghi/chỉnh theo phản hồi | 132 case AI đã audit (`72 VALID / 0 INVALID / 60 INCOMPLETE`); giữ nguyên verdict lịch sử | **Đạt** |
| HW06-12 | ≥5 case tự bổ sung/API, giải thích AI bỏ sót — §6.3 | 3.4 — HUMAN; AI định dạng | 18 case HUMAN (`A-043`–`048`, `B-047`–`052`, `C-045`–`050`), mỗi API 6 case | **Đạt** |
| HW06-13 | Execute bằng Postman + Newman — §6.4 | 3.5/4 — AI chạy CLI, HUMAN kiểm chứng | 4 collections v2.1, Newman HTML/JSON reports cho 151/151 cases (`0 Blocked`) | **Đạt** |
| HW06-14 | Mọi request có `X-Student-Id` — §6.4 | 1/3.5/4 — AI thiết lập, HUMAN xác nhận | Pre-request script gắn `X-Student-Id: 23120355` trên mọi request + log Postman CLI | **Đạt** |
| HW06-15 | Ảnh console thật từ pre-request script chứng minh header — §11 | 3.5/5 — HUMAN | Screenshot Postman Desktop Console hiển thị `X-Student-Id: 23120355` | **Chờ HUMAN chụp trên Postman Desktop** |
| HW06-16 | Newman output thật, hostname khớp deployment; localhost hợp lệ — §11 | 3.5/4 — AI tạo qua chạy thật, HUMAN review | `evidence/full-suite/runs/1796766658278-faa9150c/` (`http://127.0.0.1:3000`) | **Đạt** |
| HW06-17 | Bug thật ghi Markdown và GitHub Issues, mỗi issue có ảnh — §6.5 | 3.6/5 — AI tái hiện/soạn, HUMAN review/chụp | `BUG-REPORT.md`, `bugs/API-*-*.md`, GitHub Issues `#1`–`#15` | **Đã có 15 issues + Markdown** (`#1`–`#2` đã có ảnh; `#3`–`#15` chờ SV bổ sung ảnh) |
| HW06-18 | Dùng nhiều tính năng Postman phù hợp và liệt kê thực tế — §6 | 1/3/4 — AI + HUMAN | `docs/POSTMAN-FEATURES.md` (9 tính năng có bằng chứng, gồm data-driven `iterationData`) | **Đạt** |
| HW06-19 | Tích hợp API tests vào CI/CD — §6 | 3/4 — AI + HUMAN | `.github/workflows/api-tests.yml` chạy SUT cô lập + Newman + upload artifact | **Đạt** |
| HW06-20 | Hai commit/run mẫu: all-pass và một case fail — §6 | 3 — HUMAN/AI | Run xanh `48114952562` (`5bedead`, 2 pass); run đỏ `48115249862` (`bdae8c7`, 2 pass + 1 fail) | **Đạt** |
| HW06-21 | Sau hai run, tiếp tục full suite và giữ kết quả bug thật | 4 — AI + HUMAN | Live CI run `48170414535` (`08bd680`, 151 cases: 44/65/42/0, artifact uploaded) | **Đạt** |
| HW06-22 | Báo cáo CI ngắn: config, hai runs, screenshots/links — §6, §14 | 4/5 — AI soạn, HUMAN review | `docs/CI-REPORT.md`, `docs/CI-REPORT.pdf`, `evidence/ci/green-run.png`, `red-run.png` | **Đạt** |
| HW06-23 | Thiết kế AI-driven test generator; diagram tự thiết kế/vẽ — §7, §11 | 2 — HUMAN diagram | `test-diagram.excalidraw`, `test-diagram.png` | **Đạt** |
| HW06-24 | Pseudocode của generator — §7, §14 | 2 — AI soạn, HUMAN review | `docs/generator-pseudocode.md` | **Đạt** |
| HW06-25 | Skill reusable được khuyến khích — §7 | 2/3 — AI tạo, HUMAN review | `.agents/skills/*` (6 skills + contract v1.1 + 12 unit tests PASS) | **Đạt** |
| HW06-26 | Video YouTube demo sinh test cho một API được khuyến khích — §7 | 5 — HUMAN quay/đăng | Kịch bản tại `docs/VIDEO-DEMO-SCRIPT.md` | **Chờ HUMAN quay & dán link YouTube** |
| HW06-27 | AI Audit Report bắt buộc; công cụ/thời gian/prompt/output từng tương tác — §2, §9 | Liên tục — AI sync, HUMAN review | `AI-Audit-Report.md/.pdf`, log Codex + Antigravity, bảng 41 artifacts | **Đạt về log & bảng** (SV review các artifact còn chờ & ký) |
| HW06-28 | AI Critique 200–300 từ, lỗi/thiếu/nguyên nhân/bài học — §10 | 5 — HUMAN nhận xét, AI biên tập | `AI-Critique.md/.pdf` (dự thảo 279 từ bám sát review thật) | **Chờ HUMAN rà soát & chốt** |
| HW06-29 | Commit riêng từng bước; git log file text — §12 | Mọi mốc — AI xuất log thật | `git-commit-log.txt` | **Đạt** (xuất lại lần cuối trước khi nén ZIP) |
| HW06-30 | Main report Markdown + PDF, có API testing và audit — §14 | 5 — AI soạn/render, HUMAN review | `REPORT.md`, `REPORT.pdf` | **Chờ HUMAN review & điền thông tin cá nhân** |
| HW06-31 | Excel test cases và test summary — §14 | 5 — AI tạo, HUMAN kiểm tra | `HW06-Test-Cases-and-Summary.xlsx` (6 sheets, 151 cases, công thức khớp raw data) | **Đạt** (SV điền mục tự chấm trong sheet 1) |
| HW06-32 | Public GitHub repository chứa collections/scripts/reports — §14 | 1/5 — HUMAN + AI | https://github.com/vhthawng/software-testing-hw06 | **Đạt** |
| HW06-33 | README có self-assessment và counts — §14 | 5 — AI tổng hợp, HUMAN tự chấm | `README.md` | **Đã cập nhật số liệu; chờ SV tự chấm** |
| HW06-34 | Thang điểm 30/30/30/10 và tổng 100 — §15 | Cuối bài — HUMAN | Bảng tự chấm trong `README.md`, `REPORT.md`, Excel | **Chờ HUMAN điền** |
| HW06-35 | ZIP đúng tên `23120355_HW06_AI_API_<000-100>.zip`, đủ hồ sơ — §14, §17 | Cuối bài — HUMAN kiểm tra/nộp | Đóng gói sau khi SV chốt điểm tự chấm & bổ sung ảnh/video | **Chờ HUMAN đóng gói** |
| HW06-36 | Disclosure, độc lập bài làm kể cả prompts; nộp Moodle đúng hạn — §9, §14, §17 | Cuối bài — HUMAN | Ký mục 6 trong `AI-Audit-Report.md`, xuất lại PDF & nộp Moodle | **Chờ HUMAN ký & nộp** |
| HW06-37 | Có thể vấn đáp: 30% SV, 5–7 phút tuần sau deadline — §13 | Sau nộp — HUMAN | Gợi ý Q&A trong `docs/VIDEO-DEMO-SCRIPT.md` | **Sẵn sàng tài liệu ôn tập** |
| HW06-38 | OpenAPI chuyển đổi tùy chọn — §14 | Tùy chọn | Không chọn | **Không áp dụng (tùy chọn)** |
| HW06-39 | LLM testing tools tùy chọn — §8 | Tùy chọn | Không chọn | **Không áp dụng (tùy chọn)** |
