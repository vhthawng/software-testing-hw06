**Khoa Công nghệ Thông tin (FIT) – Trường Đại học Khoa học Tự nhiên (HCMUS)**

**CS423 / CSC13003 – Kiểm chứng Phần mềm**

# AI Audit Report — HW06 API Testing

<!-- BEGIN AUDIT STATUS -->
**Trạng thái:** 41/41 artifact có verdict; VALID: 36, INVALID: 0, INCOMPLETE: 5, chờ đánh giá: 0. Verdict là review artifact, không xác nhận đã thực thi workflow/API.
<!-- END AUDIT STATUS -->

## 1. Thông tin Sinh viên

| Mục | Giá trị |
|---|---|
| Họ tên sinh viên (in hoa) | VÕ HỮU THẮNG |
| MSSV | 23120355 |
| Lớp / Khoá | Kiểm thử phần mềm - CQ2023/3 |
| Mã bài tập | HW06 — API Testing |
| Ngày thực hiện các tương tác trong phạm vi | 07/12/2026 – 09/12/2026, Asia/Bangkok |
| Công cụ AI đã dùng | Codex (Giai đoạn 0 → API-A); Antigravity (chốt API-A Issue #2 trở đi) |
| Có sử dụng AI | Có |

## 2. Phạm vi và cách đọc bằng chứng

Báo cáo ghi nhận thiết kế/tạo skills và toàn bộ các artifacts thực hiện HW06 từ Giai đoạn 0 đến Giai đoạn 5 (gồm thiết kế/kiểm chứng generator, phân tích–sinh test–audit–mở rộng–thực thi–báo cáo bug cho cả ba API-A/B/C và full regression suite 151 cases). Nhật ký là trích chọn theo phạm vi đã cấu hình, không phải toàn bộ lịch sử chat. Diagram ban đầu do sinh viên cung cấp; các đề xuất Mermaid sau đó có nguồn là AI. Không đưa các trao đổi biên soạn báo cáo vào chuỗi tương tác thiết kế skill.

- [Phụ lục A: prompt và output final nguyên văn](audit-evidence/conversation.md).
- [Phụ lục B: nội dung nguyên văn 12 file skill/references](audit-evidence/skill-outputs.md).
- [Phụ lục C: tool outputs kiểm tra thực tế](audit-evidence/checks.md).
- [Phụ lục D: review và xác nhận nguyên văn của sinh viên](audit-evidence/student-review.md), kèm [record có cấu trúc](audit-evidence/student-review.json).
- [Snapshot Giai đoạn 0](audit-evidence/phase-00-outputs.md) và [manifest](audit-evidence/phase-00-artifact-manifest.json).
- [Bản ghi trích chọn có timestamp](audit-evidence/conversation-records.json) và [manifest SHA-256 của các file skill](audit-evidence/artifact-manifest.json).
- [Phụ lục Antigravity: nhật ký liên tục nguyên văn cho chặng tiếp nối](audit-evidence/antigravity-conversation.md), kèm [JSONL](audit-evidence/antigravity-conversation.jsonl) và [manifest riêng](audit-evidence/antigravity-sync-manifest.json) (giữ nguyên bộ log Codex lịch sử).

Prompt không được viết lại cho trau chuốt. Thời gian được chuyển từ UTC trong bản ghi sang UTC+07:00. Lý do review A05–A09 được trích từ phát biểu của sinh viên lúc 17:35:14 07/12/2026 (UTC+07:00); ý kiến chấp nhận “oke” được ghi nhận thành VALID. Các căn cứ kỹ thuật bổ sung vẫn được phân biệt với lời review của sinh viên. A01–A04 đã được SV cập nhật VALID trực tiếp và xác nhận trong [bản ghi cập nhật verdict](audit-evidence/verdict-update.json).

<!-- BEGIN AUDIT LIVE LOG -->
[Nhật ký liên tục nguyên văn](audit-evidence/live-conversation.md): 160 message (45 từ người dùng, 115 từ AI), 41 lượt; 23 lượt chưa ánh xạ artifact. Message count không phải artifact count.
<!-- END AUDIT LIVE LOG -->

<!-- BEGIN ANTIGRAVITY LIVE LOG -->
[Nhật ký liên tục nguyên văn (Antigravity)](audit-evidence/antigravity-conversation.md): 70 message (15 từ người dùng, 55 từ AI), 15 lượt; 7 lượt chưa ánh xạ artifact. Message count không phải artifact count.
<!-- END ANTIGRAVITY LIVE LOG -->

## 3. Bảng Audit — Một hàng cho mỗi artifact

| (1) Prompt + Công cụ | (2) Output AI | (3) Verdict của SV | (4) Lý do review / căn cứ đối chiếu | (5) Bản SV sửa / quyết định thực tế |
|---|---|---|---|---|
| P01 — Codex; xem thời gian và nguyên văn tại [P01](audit-evidence/conversation.md#p01) | A01 — [Nhận xét diagram](audit-evidence/conversation.md#o01) | **VALID** | Kiểm tra vai trò từng kỹ thuật: Decision Table slide 3–8; State Transition slide 2, 6, 9, 15. Nhận xét phải phân biệt coverage có kế hoạch với coverage đã thực thi. | P02 cho thấy SV chọn bổ sung security/schema và AI review. Đây là quyết định phạm vi, chưa phải bản SV tự sửa skill. |
| P02 — Codex; [nguyên văn](audit-evidence/conversation.md#p02) | A02 — [Workflow có Human Review Checkpoint](audit-evidence/conversation.md#o02) | **VALID** | Yêu cầu workflow và phản hồi P03: checkpoint làm gián đoạn cách vận hành SV mong muốn. Đây là tiêu chí thiết kế do SV xác định, không gán cho ISTQB/RFC. | **SV bác bỏ checkpoint trong P03**, yêu cầu human review riêng và thảo luận lại sau. |
| P03 — Codex; [nguyên văn](audit-evidence/conversation.md#p03) | A03 — [Workflow không có human checkpoint](audit-evidence/conversation.md#o03) | **VALID** | Đối chiếu P03: xử lý gaps không dừng toàn workflow, giới hạn vòng sửa, xuất kết quả còn tồn đọng; không nhầm AI review với execution. | SV tiếp tục yêu cầu kiểm tra skill Domain ở P04; không có bản SV tự sửa diagram trong phần bằng chứng này. |
| P04 — Codex; [nguyên văn](audit-evidence/conversation.md#p04) | A04 — [Phân tích cấu trúc domain-testing](audit-evidence/conversation.md#o04) | **VALID** | Đối chiếu trực tiếp SKILL.md và report-template.md của Domain: analysis/test cards, oracle từng assertion, Not Run và cơ chế nhận contract từ orchestrator. | P05 ghi nhận SV đồng ý workflow và yêu cầu tạo các skill, kế thừa nền tảng hiện có. |
| P05 — Codex + skill-creator; [nguyên văn](audit-evidence/conversation.md#p05) | A05 — [decision-table-testing và reference](audit-evidence/skill-outputs.md#decision-table-testing) | **VALID** | **SV:** “oke vì chỉ cho phép rút gọn khi các tổ hợp có kết quả tương đương, giữ liên kết về bảng gốc và không nhầm coverage sau rút gọn với việc đã kiểm tra mọi tổ hợp.”<br>**Căn cứ bổ sung:** Decision Table slide 4: bốn bước; slide 6–8: bảng gốc/rút gọn và test theo cột. Kiểm tra feasibility, don't-care và mapping không làm mất luật. | SV chấp nhận nội dung, không yêu cầu sửa; [review nguyên văn](audit-evidence/student-review.md). AI đã tạo file và chạy validator; chưa có test end-to-end. |
| P05 — Codex + skill-creator | A06 — [state-transition-testing và reference](audit-evidence/skill-outputs.md#state-transition-testing) | **VALID** | **SV:** “oke vì phân biệt chuyển đổi hợp lệ, bị cấm và chưa có đặc tả; yêu cầu đường setup khả thi và kiểm tra cả trạng thái sau mỗi bước.”<br>**Căn cứ bổ sung:** State Transition slide 6: coverage; slide 9: N-switch là N+1 transitions; slide 15–19: bảng gồm cả chuyển đổi không hợp lệ và test theo trạng thái/event/action. | SV chấp nhận nội dung, không yêu cầu sửa; [review nguyên văn](audit-evidence/student-review.md). Chưa có sequence do SV tự chạy. |
| P05 — Codex + skill-creator | A07 — [security-testing và reference](audit-evidence/skill-outputs.md#security-testing) | **VALID** | **SV:** “oke vì có đối chứng giữa actors/quyền sở hữu, kiểm tra tác động lên dữ liệu và không coi HTTP error là bằng chứng đủ để kết luận an toàn.”<br>**Căn cứ bổ sung:** Đối chiếu security requirements và permission policy của API được chọn. Hai bài giảng resources chưa cung cấp căn cứ riêng cho security; chưa viện dẫn một điều khoản ISTQB/RFC chưa được xác minh. | SV chấp nhận nội dung, không yêu cầu sửa; [review nguyên văn](audit-evidence/student-review.md). Chưa thực thi security probes. |
| P05 — Codex + skill-creator | A08 — [response-schema-testing và reference](audit-evidence/skill-outputs.md#response-schema-testing) | **VALID** | **SV:** “oke vì phân biệt schema với response mẫu, xử lý rõ missing/null/optional và yêu cầu validator phù hợp với phiên bản schema.”<br>**Căn cứ bổ sung:** Đối chiếu API contract/dialect áp dụng. Kiểm tra required khác nullable, optional khác absent coverage và example không tự là schema. Cần dẫn điều khoản chính thức nếu dùng chuẩn làm oracle. | SV chấp nhận nội dung, không yêu cầu sửa; [review nguyên văn](audit-evidence/student-review.md). Trước review, AI bổ sung quy tắc coverage có điều kiện cho field optional. |
| P05 — Codex + skill-creator | A09 — [api-test-generator và các references](audit-evidence/skill-outputs.md#api-test-generator) | **VALID** | **SV:** “các skill dùng chung contract, trả kết quả phân tích qua analysis_only, tránh sinh nhiều bộ test cuối trùng nhau. xác định nghĩa vụ trước khi sinh test; chỉ tính phủ khi assertion thực sự kiểm chứng yêu cầu, không tính probe chỉ quan sát.”<br>**Căn cứ bổ sung:** Đối chiếu routing năm nhánh, contract/ID mappings, candidate reuse, coverage trước generation, vòng review có giới hạn và Not Run. Validator không chứng minh workflow thực thi đúng. | SV chấp nhận nội dung, không yêu cầu sửa; [review nguyên văn](audit-evidence/student-review.md). Trước review, AI bổ sung requirement nhiều mệnh đề và FULL/PARTIAL/UNCOVERED; chưa kiểm thử generation/export end-to-end. |
| Codex + skill-creator; [yêu cầu nguyên văn](audit-evidence/live-conversation.md#m000644) | A10 — [ai-audit-log cập nhật, adapters và cấu hình áp dụng](audit-evidence/logger-outputs.md) | **VALID** | Đối chiếu format báo cáo, mapping một turn nhiều artifacts, tính lại verdict, prefix/selection, backup/journal và kết quả [kiểm tra thực tế](audit-evidence/logger-validation.txt). | AI sửa skill và thêm rule áp dụng tại AGENTS.md theo yêu cầu; SV chấp nhận. |
| Codex; [yêu cầu thực hiện theo giai đoạn](audit-evidence/live-conversation.md#m000923) | A11 — [Bản lưu plan đã chốt](audit-evidence/phase-00-outputs.md#a11) | **VALID** | Đối chiếu nguyên văn plan trong source log; CI tăng dần 2 pass → thêm 1 bug case → full suite. | SV xác nhận đã review checklist và đồng ý kế hoạch; [nguyên văn và ủy quyền commit](docs/phase-00-review.json). AI chỉ thực hiện commit local tài liệu Giai đoạn 0. |
| Codex; [prompt và trao đổi trong lượt](audit-evidence/live-conversation.md#m000923) | A12 — [Checklist 39 yêu cầu HW06](audit-evidence/phase-00-outputs.md#a12) | **VALID** | Đối chiếu đủ 8 trang đề, vai trò HUMAN/AI, bằng chứng và các mục tùy chọn; chưa đánh dấu kết quả chưa thực hiện là đạt. | SV xác nhận đã review checklist và đồng ý kế hoạch; [nguyên văn và ủy quyền commit](docs/phase-00-review.json). AI chỉ thực hiện commit local tài liệu Giai đoạn 0. |
| Codex; [prompt và các xác nhận tiếp theo](audit-evidence/live-conversation.md#m000923) | A13 — [Hồ sơ phạm vi, tiến độ, baseline SUT và README](audit-evidence/phase-00-outputs.md#a13) | **VALID** | Pool lấy từ statement phạm vi HW02, endpoint từ contract hiện tại, C là PUT do SV chốt; source hash không thay bằng chứng chạy. | SV duyệt checklist/kế hoạch và ủy quyền AI commit local Giai đoạn 0: [729f896](audit-evidence/phase-00-commit.json). |
| Codex; [yêu cầu Giai đoạn 1](audit-evidence/live-conversation.md#m001221) | A14 — [Tooling, ignore rules và runtime helper](audit-evidence/phase-01-outputs.md#a14) | **VALID** | SUT nguyên trạng, runtime cô lập, đúng process ownership; Newman v2.1/lockfile; token ngoài public candidates. | SV chấp nhận bàn giao Giai đoạn 1 và ủy quyền commit/push (`0e2cc37`). |
| Codex; [yêu cầu Giai đoạn 1](audit-evidence/live-conversation.md#m001221) | A15 — [Bằng chứng environment/Newman smoke](audit-evidence/phase-01-outputs.md#a15) | **VALID** | Repo public, phiên bản, 66 hash/revision, fixture reuse, header thật, JSON/HTML và 0 failures. Smoke không tính thành test cases chính. | SV chấp nhận bàn giao Giai đoạn 1 và ủy quyền commit/push (`0e2cc37`). |
| Codex; [yêu cầu Giai đoạn 1](audit-evidence/live-conversation.md#m001221) | A16 — [Hướng dẫn môi trường, source pin và tiến độ](audit-evidence/phase-01-outputs.md#a16) | **VALID** | Đối chiếu khả năng tái lập, submodule revision, CRLF/LF có hash cụ thể và công việc HUMAN còn lại. | AI sửa scanner sau khi gặp nested Git directory; SV chấp nhận bàn giao Giai đoạn 1. |
| Codex; [SV giao chạy CLI](audit-evidence/live-conversation.md#m001535) | A17 — [Postman CLI smoke và cập nhật đầu việc](audit-evidence/postman-cli-check-outputs.md) | **INCOMPLETE** | Exit 0, 1 request/2 assertions pass, pre-request log có StudentID, nhưng ban đầu chỉ dẫn metadata mà chưa xuất trực tiếp nội dung body response cho SV kiểm chứng. | SV yêu cầu xem trực tiếp output response; AI bổ sung ở A18. |
| Codex; [SV yêu cầu xem output response](audit-evidence/live-conversation.md#m001614) | A18 — [Body response, viewer và nguồn log](audit-evidence/response-view-outputs.md) | **VALID** | Bỏ tiền tố hiển thị CLI, JSON parse thành công, 7 phần tử; stdout hash và input hashes khớp run đã lưu. Không thêm headers chưa thu được. | AI xuất response riêng theo yêu cầu SV và áp dụng cho các lần smoke CLI sau; SV chấp nhận. |
| Codex; [yêu cầu Giai đoạn 2](audit-evidence/live-conversation.md) | A19 — [Pseudocode và bàn giao Giai đoạn 2](audit-evidence/phase-02-outputs.md) | **INCOMPLETE** | Đối chiếu plan, routing năm nhánh, merge obligations, review có giới hạn, nhưng ban đầu AI nhận định nhầm diagram thiếu bước và cần làm rõ kiểm tra coverage targets. | SV phản hồi đính chính diagram đã đủ bước ([phase-02-diagram-correction.md](audit-evidence/phase-02-diagram-correction.md)) và yêu cầu làm rõ coverage targets ([phase-02-coverage-update.md](audit-evidence/phase-02-coverage-update.md)); chấp nhận sau khi sửa. |
| Codex; cùng yêu cầu Giai đoạn 2 | A20 — [Fixture và kiểm tra tích hợp](audit-evidence/phase-02-outputs.md), [manifest hashes](audit-evidence/phase-02-artifact-manifest.json) | **VALID** | 10 case giả lập Not Run, 13 obligations; 12 test tích hợp pass; 6 skill validators pass sau khi bổ sung dependency local. | Giữ PARTIAL do optional-value fixture gap; không tính vào case bài tập; SV chấp nhận. |
| Codex + skill-creator; cùng yêu cầu Giai đoạn 2 | A21 — [Contract 1.1 và diff skill](audit-evidence/phase-02-skill-changes.diff) | **VALID** | Bổ sung origin/human_review/revision_history và bảo toàn khi AI revision. Năm skill chuyên môn không thay đổi. | SV chấp nhận và ủy quyền commit/push Giai đoạn 2 (`1c5c084`). |
| Codex + api-test-generator; [yêu cầu giai đoạn 3](audit-evidence/live-conversation.md) | A22 — [Phân tích API-A và source/model snapshot](audit-evidence/phase-03-api-a-outputs.md) | **VALID** | FR-04 và SEC-01–07, 5 nhánh analysis_only; nghĩa vụ lưu trước generation, thêm SQL proof obligation có history. | Không dùng HW02 để tạo case/expected; gaps schema/presence giữ mở; SV chấp nhận. |
| Codex; cùng yêu cầu giai đoạn 3 | A23 — [42 case AI, initial snapshot, self-review và bảng human audit](audit-evidence/phase-03-api-a-outputs.md), [hash manifest](audit-evidence/phase-03-api-a-manifest.json) | **INCOMPLETE** | Qua Human Audit §6.2 của SV: 25 VALID / 0 INVALID / 17 INCOMPLETE (thiếu quy định/oracle, fixture expired JWT A-029 và cần siết assertion A-011/A-014/A-024–029). | SV gắn verdict từng case và yêu cầu sửa + bổ sung 6 case HUMAN `A-043`–`A-048` (áp dụng tại A24). |
| Codex; HUMAN cung cấp audit và 6 case bổ sung | A24 — [Áp dụng review/extension API-A](audit-evidence/api-a-human-review-applied.md), [bản sửa review lần hai](audit-evidence/api-a-review-2-outputs.md), [manifest](audit-evidence/api-a-human-review-manifest.json) | **VALID** | Giữ nguyên 25 VALID/0 INVALID/17 INCOMPLETE cho 42 case AI; tích hợp 6 HUMAN A-043–048 kèm lý do bỏ sót; sửa A-014 ASCII prefix và A-029 fixture expired JWT. | SV chấp nhận bản áp dụng review lần hai và chuyển sang thực thi API-A. |
| Codex; SV giao commit/push rồi tiếp tục công việc | A25 — [API-A execution ban đầu](audit-evidence/api-a-execution-initial.md), [48-case/CI actual results](audit-evidence/api-a-execution-final.json) | **VALID** | Newman chạy thật A-003/A-004 pass, A-002 fail vì persisted phone 9 chữ số; full 48 case API-A (19/14/15/0). Fixtures tách actor, pre-request MSSV, native HTML và trace redacted. | Giữ bug/SUT gốc; 2 mốc CI mẫu xanh/đỏ chạy thật; SV chấp nhận. |
| Antigravity; [SV giao chốt API-A và tạo Issue #2](audit-evidence/antigravity-conversation.md#ag0039) | A26 — [GitHub Issue #2 (API-A-002)](https://github.com/vhthawng/software-testing-hw06/issues/2), cập nhật [API-A-002](bugs/API-A-002-role-escalation.md), [báo cáo thực thi](docs/API-A-EXECUTION-REPORT.md), [CI report](docs/CI-REPORT.md), [README](README.md) và [progress.json](docs/progress.json) (`68df692`) | **VALID** | Đối chiếu định dạng Issue #1, ảnh `A-030-report.png` trên `main`, log CI run `48117255609` (19 Pass / 14 Fail / 15 Inconclusive / 0 Blocked) và kiểm tra JSON hợp lệ của `progress.json`. | SV ủy quyền thực hiện và đẩy lên `origin/main`; chấp nhận không yêu cầu sửa. |
| Antigravity + 6 skills (`.agents/skills/`); [SV yêu cầu tiếp tục theo plan](audit-evidence/antigravity-conversation.md#ag0096) | A27 — [Phân tích 5 nhánh API-B](api-tests/API-B/analysis.md), [snapshot chặng phân tích](api-tests/API-B/snapshots/analysis-stage.json) và [nghĩa vụ ban đầu](api-tests/API-B/obligations-initial.json) | **VALID** | Áp dụng đầy đủ Domain/BVA (biên phụ thuộc 3-point cho `total_amount`), Decision Table (8 tổ hợp → rút gọn có chứng minh), State Transition (FR-08 + FR-10), Security (`SEC-01`–`07`) và Response Schema (`GAP-B-01`). | Giữ mở 12 spec gaps/ranh giới (không tự bịa quy tắc); SV chấp nhận. |
| Antigravity + api-test-generator; cùng lượt thiết kế API-B | A28 — [46 test case AI API-B](api-tests/API-B/test-cases.md), [snapshot 43 case đầu](api-tests/API-B/snapshots/initial-test-cases.json), [AI self-review](api-tests/API-B/review-report.md), [validation 0 lỗi](api-tests/API-B/validation.json) và [bảng Human Audit](api-tests/API-B/human-review.md) | **INCOMPLETE** | Qua Human Audit §6.2 của SV: 20 VALID / 0 INVALID / 26 INCOMPLETE (thiếu assertion đối chứng actor B ở `B-026`/`B-029`/`B-031`, thiếu kiểm tra lỗi FR-10 ở `B-039`–`B-043`, bỏ sót `confirmed→canceled` của Admin và cần tính lại coverage). | SV gắn verdict từng case, đề xuất sửa 17 case AI và bổ sung 6 case HUMAN `B-047`–`B-052` (áp dụng tại A29). |
| Antigravity; [SV cung cấp Human Audit + 6 case bổ sung API-B](audit-evidence/antigravity-conversation.md#ag0154) | A29 — [Áp dụng Human Audit & Extension API-B](docs/phase-03-api-b-handover.md), [52 case cập nhật](api-tests/API-B/test-cases.md), [coverage tính lại](api-tests/API-B/coverage-matrix.md), [validation 0 lỗi](api-tests/API-B/human-integration-validation.json) | **VALID** | Ghi nhận nguyên văn 20 VALID / 0 INVALID / 26 INCOMPLETE, sửa 17 case AI theo đề xuất, tính lại tập AI ban đầu là 42/46 (91,30%) và tích hợp 6 case HUMAN `B-047`–`B-052`. | SV chấp nhận và giao đẩy mốc thiết kế + chạy thực thi API-B. |
| Antigravity; [SV giao đẩy mốc thiết kế và chạy thực thi API-B](audit-evidence/antigravity-conversation.md#ag0171) | A30 — [Collection Postman v2.1 API-B](postman/API-B.postman_collection.json), [runner cô lập](tools/run-api-b.mjs), [kết quả 52 case Newman (`1796764056746-6168fe43`)](evidence/api-b/runs/1796764056746-6168fe43/summary.json), [Postman CLI log](evidence/api-b/postman-cli-console.txt) | **VALID** | Chạy thật đủ 52 case trên SUT gốc `85af3ba`: **16 Pass, 23 Fail, 13 Inconclusive, 0 Blocked**; actor A/B riêng mỗi case, `X-Student-Id: 23120355` trên mọi request, credentials đã redact. | Giữ nguyên SUT và 23 case Fail thật; SV chấp nhận. |
| Antigravity; cùng lượt thực thi API-B | A31 — [Báo cáo thực thi API-B](docs/API-B-EXECUTION-REPORT.md), 7 bug report `bugs/API-B-001`–`007` và 7 GitHub Issues (`#3`–`#9`), cập nhật [progress.json](docs/progress.json) & [README](README.md) | **VALID** | Phân loại 23 failures vào 7 nhóm root-cause riêng biệt (không cộng dồn biến thể), trong đó 2 lỗi phát hiện trực tiếp nhờ case HUMAN `B-047`/`B-049`. | Giữ nguyên verdict audit lịch sử; SV chấp nhận và chuyển sang API-C. |
| Antigravity + 6 skills (`.agents/skills/`); [SV yêu cầu thực hiện API-C](audit-evidence/antigravity-conversation.md#ag0221) | A32 — [Phân tích 5 nhánh API-C](api-tests/API-C/analysis.md), [snapshot phân tích](api-tests/API-C/snapshots/analysis-stage.json) và [nghĩa vụ ban đầu](api-tests/API-C/obligations-initial.json) | **VALID** | Áp dụng Domain/BVA (`name` 0/1/255/256, `price` biên mở >0 3-point -1/0/1, `category_id` tồn tại), Decision Table, State Transition, Security (`FR-12`/`SEC-02`/`03`/`04`/`05`) và Response Schema (`GAP-C-01`). | Giữ mở 9 spec gaps; SV chấp nhận. |
| Antigravity + api-test-generator; cùng lượt thiết kế API-C | A33 — [44 test case AI API-C](api-tests/API-C/test-cases.md), [snapshot 41 case đầu](api-tests/API-C/snapshots/initial-test-cases.json), [AI self-review](api-tests/API-C/review-report.md), [validation 0 lỗi](api-tests/API-C/validation.json) và [bảng Human Audit](api-tests/API-C/human-review.md) | **INCOMPLETE** | Qua Human Audit §6.2 của SV: 27 VALID / 0 INVALID / 17 INCOMPLETE (`C-024` gộp 2 biến, `C-040` thiếu GET sau lần PUT 1, `C-044` chỉ quan sát thụ động kiểu `price`, `C-027`/`028`/`035`/`041` thiếu kiểm tra toàn vẹn). | SV gắn verdict từng case, yêu cầu tách `C-024`/`C-024B`, siết 11 case AI và bổ sung 6 case HUMAN `C-045`–`C-050` (áp dụng tại A34). |
| Antigravity; [SV cung cấp Human Audit + 6 case bổ sung API-C](audit-evidence/antigravity-conversation.md#ag0238) | A34 — [Áp dụng Human Audit & Extension API-C](docs/phase-03-api-c-handover.md), [51 case cập nhật](api-tests/API-C/test-cases.md), [coverage tính lại](api-tests/API-C/coverage-matrix.md), [validation 0 lỗi](api-tests/API-C/human-integration-validation.json) | **VALID** | Ghi nhận nguyên văn 27 VALID / 0 INVALID / 17 INCOMPLETE, tách `C-024`/`C-024B`, sửa 11 case AI, tính lại tập AI ban đầu là 33/39 (84,62%) và tích hợp 6 case HUMAN `C-045`–`C-050`. | SV chấp nhận và giao đẩy mốc thiết kế + thực thi API-C. |
| Antigravity; [SV giao đẩy mốc thiết kế và thực thi API-C](audit-evidence/antigravity-conversation.md#ag0255) | A35 — [Collection Postman v2.1 API-C](postman/API-C.postman_collection.json), [runner cô lập có tự phục hồi sau crash](tools/run-api-c.mjs), [kết quả 51 case Newman (`1796765725143-60ee21fb`)](evidence/api-c/runs/1796765725143-60ee21fb/summary.json), [Postman CLI log](evidence/api-c/postman-cli-console.txt) | **VALID** | Chạy thật đủ 51 case trên SUT gốc `85af3ba`: **9 Pass, 28 Fail, 14 Inconclusive, 0 Blocked**; phát hiện 3 case (`C-016`/`C-017`/`C-047`) làm sập tiến trình backend; credentials đã redact. | Giữ nguyên SUT gốc và 28 case Fail thật; SV chấp nhận. |
| Antigravity; cùng lượt thực thi API-C | A36 — [Báo cáo thực thi API-C](docs/API-C-EXECUTION-REPORT.md), 6 bug report `bugs/API-C-001`–`006` và 6 GitHub Issues (`#10`–`#15`), cập nhật [progress.json](docs/progress.json) & [README](README.md) | **VALID** | Phân loại 28 failures vào 6 nhóm root-cause riêng biệt (gồm crash DoS `null.toString()` và lỗi kiểu `price` ID chẵn/lẻ phát hiện từ phản hồi SV tại `C-044`). | Giữ nguyên verdict audit lịch sử; SV chấp nhận và chuyển sang Giai đoạn 4. |
| Antigravity; [SV yêu cầu thực hiện Giai đoạn 4](audit-evidence/antigravity-conversation.md#ag0302) | A37 — [Full Regression Collection](postman/HW06-Full-Regression.postman_collection.json), [runner full suite](tools/run-full-suite.mjs), [demo data-driven Newman](evidence/full-suite/data-driven/summary.json) và [danh sách Postman features](docs/POSTMAN-FEATURES.md) | **VALID** | Chạy thật full suite cục bộ (`1796766658278-faa9150c`): 151 case (44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked); demo `iterationData` (4 iterations, 12 assertions, 3 fail thật ở `C-011`–`C-013`, không đếm trùng). | Liệt kê trung thực tính năng đã dùng; SV chấp nhận. |
| Antigravity; cùng lượt Giai đoạn 4 | A38 — [Workflow CI full suite](.github/workflows/api-tests.yml), [metadata CI run 48170414535](evidence/ci/full-suite-run.json) và cập nhật [CI-REPORT.md](docs/CI-REPORT.md) | **VALID** | GitHub Actions run `48170414535` (commit `08bd680`) chạy đủ 151 case trên `ubuntu-latest` trong 42 giây, khớp 100% số liệu (44/65/42/0) và upload artifact `newman-full-suite-48170414535`. | Phân biệt rõ 4 mốc CI (2 xanh → 3 đỏ → 48 API-A → 151 full suite); SV đã giải đáp thắc mắc và chấp nhận. |
| Antigravity; [SV yêu cầu thực hiện Giai đoạn 5](audit-evidence/antigravity-conversation.md#ag0324) | A39 — [Excel tổng hợp 151 case](HW06-Test-Cases-and-Summary.xlsx) và [script sinh OOXML](tools/generate-excel-workbook.mjs) | **VALID** | 6 sheets (`Test Summary`, `API-A (48)`, `API-B (52)`, `API-C (51)`, `Bug Summary (15)`, `Human Extensions (18)`), công thức Excel khớp 100% dữ liệu thực thi gốc (44/65/42/0) và xác minh XML hợp lệ toàn bộ entry. | SV review và chấp nhận. |
| Antigravity; cùng lượt Giai đoạn 5 | A40 — [Main Report](REPORT.md), [Consolidated Bug Report](BUG-REPORT.md), [exporter PDF](tools/export-pdfs.mjs) và 5 bản PDF | **VALID** | Đầy đủ các mục bắt buộc theo §14, nhúng diagram tự vẽ, ảnh Postman Console §11 và ảnh CI thật, xuất PDF chuẩn UTF-8; cập nhật checklist và `git-commit-log.txt`. | SV bổ sung ảnh Postman Console, link YouTube, tự chấm 100 điểm và bỏ kịch bản demo khỏi gói nộp; chấp nhận. |
| Antigravity; SV yêu cầu soạn nháp AI Critique từ review thực tế | A41 — [AI Critique (279 từ)](AI-Critique.md) và bản PDF `AI-Critique.pdf` | **VALID** | Tổng hợp đúng các lỗi/thiếu sót AI đã được SV chỉ ra trong Human Audit & Extension của API-A/B/C và Giai đoạn 2; kiểm tra độ dài đạt đúng 279 từ (trong khung 200–300 từ §10). | SV đã review, đồng ý nội dung và chốt bỏ phần note/bảng căn cứ phụ. |


Phản hồi review pseudocode ở Giai đoạn 2: SV nhận xét phù hợp diagram và orchestration hợp lý, yêu cầu làm rõ kiểm tra coverage targets ([nguyên văn và nguồn](audit-evidence/phase-02-coverage-feedback.json); [bản AI sửa A19/A21](audit-evidence/phase-02-coverage-update.md)). Toàn bộ verdict bảng trên đã được SV chốt đầy đủ (41/41).

### 3.1. Phân biệt quyết định của SV và thay đổi do AI thực hiện

| Nội dung | Bằng chứng / tác giả | Tình trạng |
|---|---|---|
| Diagram ban đầu | SV cung cấp PNG/Excalidraw trong P01 | Có file gốc |
| Bổ sung security, schema và review | SV nêu trong P02 | Quyết định đã ghi nhận |
| Bỏ human checkpoint khỏi workflow | SV phản biện trong P03 | AI cập nhật ở O03 |
| Tái sử dụng cấu trúc Domain | SV yêu cầu kiểm tra ở P04, đồng ý ở P05 | AI tạo adapter/contract |
| Tạo file skill và supporting references | AI thực hiện sau P05 | Có file và snapshot |
| Kiểm tra validator/liên kết | AI thực hiện | Có tool output thật |
| Review nội dung năm skill bởi SV | [Phụ lục D](audit-evidence/student-review.md), review có lý do cho từng skill | VALID cho A05–A09; chấp nhận không yêu cầu sửa |
| Cập nhật verdict A01–A04 bởi SV | [Xác nhận cập nhật trực tiếp](audit-evidence/verdict-update.json) | VALID; cả 9 artifact hiện có verdict |
| Chạy workflow và thực thi 3 API | Full suite 151 cases (`1796766658278-faa9150c`), CI run `48170414535` và video demo YouTube | Đã hoàn tất (44 Pass, 65 Fail, 42 Inconclusive, 0 Blocked) |
| Chạy workflow generation/export đầy đủ | Áp dụng đầy đủ cho API-A (48), API-B (52), API-C (51); `validate-generator-design.mjs` đạt 0 lỗi | Đã hoàn tất và xác minh trên cả 3 API |

### 3.2. Quyết định sau review và cách ghi bản sửa

Trong lần review này, SV chấp nhận cả năm skill, không yêu cầu chỉnh sửa file. Hash của các file vẫn khớp baseline trong manifest.

Giữ phiên bản AI làm baseline. Sau khi SV thực sự sửa, thêm đoạn before/after hoặc diff; tô đậm hoặc dùng `<mark>` cho phần thay đổi. Nếu SV yêu cầu AI sửa thì ghi “SV đề xuất, AI thực hiện”, không nhận là SV tự viết. Không thay snapshot lịch sử bằng bản mới mà không cập nhật manifest và version.

## 4. Tổng kết Độ chính xác AI

Các verdict được lấy từ bảng artifact do SV cập nhật. [Xác nhận của SV](audit-evidence/verdict-update.json) ghi nhận việc cập nhật VALID; tỷ lệ verdict tính trên artifact đã review.

<!-- BEGIN AUDIT SUMMARY -->
| Chỉ số | Số lượng | Tỉ lệ |
|---|---|---|
| Artifact đưa vào audit | 41 | 100% danh sách |
| Artifact đã được SV gắn verdict | 41 | 100,00% danh sách |
| VALID | 36 | 87,80% artifact đã review |
| INVALID | 0 | 0,00% artifact đã review |
| INCOMPLETE | 5 | 12,20% artifact đã review |
| Artifact chờ verdict | 0 | 0,00% danh sách |
<!-- END AUDIT SUMMARY -->

Verdict phản ánh review artifact, không quy đổi thành kết quả thực thi workflow hoặc API.

Kết quả kỹ thuật đã có: năm skill qua validator, 12 file Markdown được kiểm tra, không có liên kết nội bộ hỏng. Đây là kết quả kiểm tra cấu trúc, không phải tỉ lệ test API pass hoặc tỉ lệ skill đúng về hành vi.

## 5. Kết luận — Khi nào nên / không nên dùng AI?

Trong HW06, AI phát huy hiệu quả rõ nhất ở các việc có cấu trúc rõ như phân tích đặc tả theo 5 kỹ thuật, tạo khung 132 test case ban đầu, xây dựng collection Newman, cấu hình CI và bảng truy vết. Tuy nhiên, AI bộc lộ giới hạn lặp lại: dễ tự báo phủ cao khi assertion còn lỏng, né tránh quyết định trước khoảng trống đặc tả, và bỏ sót các kịch bản đa điều kiện, đồng thời hoặc vòng đời liên endpoint (`B-047`, `B-049`, `C-044`, `C-048`). Do đó, nên dùng AI như trợ lý triển khai từng bước theo contract rõ ràng, nhưng không giao quyền kết luận chất lượng; con người phải kiểm toán từng assertion, giữ minh bạch `INCOMPLETE`/`Inconclusive` và tự bổ sung các ca kiểm thử biên quan trọng.

## 6. Mandatory Disclosure

_"Bộ test case, collection Postman/Newman, kịch bản CI và báo cáo của bài tập HW06 này được sinh phiên bản đầu bởi Codex (Giai đoạn 0 đến API-A) và Antigravity (từ hoàn thiện API-A đến Giai đoạn 5); tôi đã rà soát, gắn verdict toàn bộ 132 test case AI (72 VALID, 0 INVALID, 60 INCOMPLETE) cùng 41/41 artifact trong bảng audit và chỉnh sửa assertions cho các ca bảo mật, trạng thái, nhất quán kiểu dữ liệu; tôi tự bổ sung 18 test case mới (`A-043`–`A-048`, `B-047`–`B-052`, `C-045`–`C-050`) về phân quyền, tổ hợp đa điều kiện, concurrency và vòng đời dữ liệu; sơ đồ kiến trúc generator (`test-diagram.excalidraw`/`test-diagram.png`), các quyết định thiết kế, đánh giá Human Audit, ảnh chụp Postman Console (`X-Student-Id: 23120355`), video demo YouTube và phần tự đánh giá 100 điểm do tôi trực tiếp thực hiện. AI Audit Report chi tiết đính kèm ở Phụ lục A cùng nhật ký nguyên văn. Tôi cam đoan không dùng AI để sinh bất kỳ artifact nào thuộc danh mục bị cấm."_

## Chữ ký

| Mục | Giá trị |
|---|---|
| Họ tên sinh viên (in hoa) | VÕ HỮU THẮNG |
| MSSV | 23120355 |
| Lớp / Khoá | Kiểm thử phần mềm - CQ2023/3 |
| Môn học | CS423 / CSC13003 – Kiểm chứng Phần mềm |
| Giảng viên | Lâm Quang Vũ |
| Ngày ký | 12/9/2026 |
| Chữ ký | Võ Hữu Thắng |

## Tham khảo và nguồn đối chiếu

1. [Mẫu AI Audit Report của FIT@HCMUS](template/%5BAI-02%5D%20-%20FIT%40HCMUS%20-%20AI%20Audit%20Report_Vn.md).
2. [Decision Table Testing](resources/S05_Decision%20Table%20Testing.pdf), slide 3–8.
3. [State Transition Testing](resources/S06.1_State%20Transition%20Tesing.pdf), slide 2, 6, 9, 15–19.
4. [Domain Testing](.agents/skills/domain-testing/SKILL.md) và [report template](.agents/skills/domain-testing/references/report-template.md).
5. Phụ lục A–D và manifest trong audit-evidence. Không coi nguồn chuẩn chưa đọc là căn cứ đã xác minh.
