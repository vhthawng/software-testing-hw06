# Giai đoạn 2 — Hoàn thiện generator

Ngày: 08/12/2026, Asia/Bangkok. Trạng thái: **COMPLETED**. Chưa chuyển sang Giai đoạn 3. SV đã ủy quyền AI commit/push mốc này; SHA và kết quả push được xác minh qua Git sau khi thực hiện.

## Đối chiếu phương pháp và skills

| Thành phần | Căn cứ đã đọc | Kết quả / giới hạn |
|---|---|---|
| Decision Table | resources/S05_Decision Table Testing.pdf, trang 3–4, 6–8 | Đúng luồng causes/effects → bảng gốc → rút gọn → test theo cột. Skill bổ sung feasibility, nguồn oracle và mapping; mapping không phải coverage mọi tổ hợp. |
| State Transition | resources/S06.1_State Transition Tesing.pdf, trang 2, 6, 9, 15–19 | Phân biệt states/transitions; N-switch gồm N+1 edges; bảng xét cả invalid attempts. Skill giữ UNSPECIFIED và đường setup/guards. |
| Domain/BVA | domain-testing/SKILL.md, boundary-rules.md, report-template.md | Giữ input/context khác postcondition; on/off-point đảo predicate, biên phụ thuộc có nền dữ liệu; adapter giữ local IDs và oracle. Không có bài giảng Domain riêng trong resources để xác nhận cách trình bày môn học. |
| Security | security-testing/SKILL.md và analysis-guide.md | Đối chứng actor/owner, status lẫn side effects; taxonomy chỉ chọn rủi ro. Không viện dẫn tuân thủ chuẩn bên ngoài hoặc thực thi payload. |
| Response Schema | response-schema-testing/SKILL.md và schema-rules.md | Tách schema/ví dụ, missing/null/optional, dialect và fixture kích hoạt constraint. Fixture thử không phát hành response validator nên không tuyên bố đã kiểm tra dialect bằng tool. |
| Orchestrator | contract.md, workflow.md, review-and-export.md | Có analysis_only, coverage trước generation, review có giới hạn và export gaps. Bổ sung provenance vào contract 1.1. |

Nguồn phương pháp không trở thành yêu cầu nghiệp vụ. Security/schema hiện được review theo nội dung skill và đặc tả giả lập, không gọi là đã đối chiếu bài giảng security/schema chưa được cung cấp.

## Thay đổi thiết kế

[Pseudocode](generator-pseudocode.md) mô tả routing năm nhánh, handoff có ngân sách, merge obligations/aliases, generation một lần, review lỗi model quay về skill sở hữu và lỗi case quay về case. Không có human-in-the-loop bên trong workflow.

Contract `1.0 → 1.1` thêm `origin`, `human_review`, `revision_history`. AI sửa test của HUMAN không đổi origin; HUMAN sửa test AI cũng không trở thành test HUMAN tự bổ sung. Giữ snapshot đầu và review có nguồn; import cũ thiếu provenance phải giải quyết gap. Thay đổi chỉ ở contract/workflow/review references của orchestrator; không sửa nội dung năm skill chuyên môn đã được SV duyệt.

## Kiểm chứng bằng dữ liệu độc lập

[Fixture Synthetic Label Publish](../evidence/generator/synthetic-label-publish/spec.md) do AI tạo mới, không lấy endpoint, test hay bug của HW02/ba API chính. Đây là thử workflow thiết kế trong ngữ cảnh AI hiện tại, không phải independent subagent evaluation hay LLM pipeline tự chạy.

- Năm kết quả `analysis_only`, một canonical suite, 10 case AI, 13 obligations.
- 11/12 nghĩa vụ feasible có thiết kế assertion; probe null nằm trong mẫu số nhưng không tăng tử số. Một constraint optional-value còn UNKNOWN vì thiếu fixture, được báo riêng. Requirement R4 là PARTIAL.
- Decision table: 4 tổ hợp gốc, 3 reduced rules, 3 tổ hợp cụ thể được chọn; không tuyên bố đã kiểm tra tổ hợp thứ tư.
- Security có owner control ở resource riêng và non-owner attempt, kiểm tra trạng thái sau từ chối. State có setup độc lập và kiểm tra sau event.
- Tất cả `Not Run`; actual/evidence trống. Không gọi HTTP, không chạy SUT hoặc sinh thêm case HW06 trong giai đoạn này.

[Manifest](../evidence/generator/synthetic-label-publish/manifest.json), [cases/cards](../evidence/generator/synthetic-label-publish/test-cases.md), [matrix](../evidence/generator/synthetic-label-publish/coverage-matrix.md), [AI review](../evidence/generator/synthetic-label-publish/review-report.md).

Tool [validate-generator-design.mjs](../tools/validate-generator-design.mjs) kiểm tra một tập bất biến về IDs/references, designed coverage, execution rỗng và bảo toàn provenance khi revision. Đây không phải JSON Schema validator hoàn chỉnh của contract; không tự chứng minh oracle đúng, equivalence ngữ nghĩa, setup khả thi hay mọi nhánh skill đều quyết định đúng trên đầu vào bất kỳ. Các phần đó được AI review ở fixture này và cần SV review lại.

```powershell
node --test tools/test-generator-design.mjs
node tools/validate-generator-design.mjs evidence/generator/synthetic-label-publish/bundle.json
```

Kết quả đã lưu: [12/12 integration tests](../evidence/generator/integration-tests.txt) và [6/6 skill validators](../evidence/generator/skill-validation.json). Lần đầu validator chưa chạy được vì Python thiếu PyYAML; giữ [log lỗi môi trường](../evidence/generator/skill-validation-first-attempt.json), cài PyYAML 6.0.3 vào `.local/python-deps` đã ignore rồi chạy lại thành công.

Bộ kiểm tra gồm 12 tình huống: baseline, probe, dangling reference, duplicate ID, execution giả, blocked case, liên kết không có assertion, optional fixture gap, reduction mapping, provenance/review giả lập được giữ qua revision, xóa obligation/sửa thiếu history và mẫu số rỗng. Metadata HUMAN/VALID trong unit test chỉ là test stub, không được đưa thành review của sinh viên hoặc case tự bổ sung.

## Việc bạn thực hiện để chốt giai đoạn

- [x] Đối chiếu [diagram PNG](../test-diagram.png) và [Excalidraw hiện tại](../test-diagram.excalidraw): đã có cả năm nhánh, Unified Coverage Matrix, generation, AI review, revision limit và export. Không yêu cầu SV thêm lại các bước này.
Diagram biểu diễn vòng sửa ở mức tổng quát bằng “Revise Analysis or Test Cases” rồi quay về matrix; pseudocode/skill cụ thể hóa xử lý theo loại lỗi. Đây là mức chi tiết triển khai, không phải thiếu bước bắt buộc trên diagram. Human review đã nằm ngoài workflow.
AI đã tự kiểm tra pseudocode, contract 1.1 và fixture/kết quả kiểm tra. SV có thể đọc gộp thiết kế generator theo §2; không yêu cầu review riêng từng file hoặc dùng việc đó làm checkpoint chặn giai đoạn.
- [x] SV đã giao AI commit/push mốc thiết kế generator; không thêm điều kiện duyệt từng helper file.

Đính chính bàn giao: trước đó AI ghi diagram còn thiếu do dựa vào hình ban đầu trong lịch sử chat mà chưa kiểm tra file hiện tại. File hiện có đã thể hiện các bước yêu cầu; mục thiết kế diagram được ghi nhận đã có, không có thay đổi ảnh do AI ở lượt đính chính. Video demo và pseudocode PDF/báo cáo cuối được xử lý ở giai đoạn tương ứng trong plan.
