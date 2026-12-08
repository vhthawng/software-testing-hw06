# Đính chính bàn giao diagram — A19

SV chỉ ra diagram đã có các bước. AI đã xem trực tiếp PNG và đọc labels Excalidraw: đủ năm nhánh, matrix, generation, AI review, revision limit và export. Checklist trước đó dựa vào hình cũ trong lịch sử chat, không dựa trên file hiện tại. Bỏ yêu cầu SV thêm các bước đã có. Không sửa file diagram hoặc snapshot giai đoạn 2 cũ; human review pseudocode/contract vẫn chờ.

## docs/phase-02-generator.md

````text
# Giai đoạn 2 — Hoàn thiện generator

Ngày: 08/12/2026, Asia/Bangkok. Trạng thái: **READY_FOR_HUMAN_REVIEW**. Chưa chuyển sang Giai đoạn 3; chưa commit/push mốc này.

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
- [ ] Review pseudocode, contract 1.1 và fixture/kết quả kiểm tra; nêu chỗ đồng ý hoặc cần sửa. Không cần duyệt lại từng artifact cũ chỉ vì đồng ý bàn giao.
- [ ] Sau review, commit/push mốc thiết kế generator; có thể giao AI thực hiện như giai đoạn 1.

Đính chính bàn giao: trước đó AI ghi diagram còn thiếu do dựa vào hình ban đầu trong lịch sử chat mà chưa kiểm tra file hiện tại. File hiện có đã thể hiện các bước yêu cầu; mục thiết kế diagram được ghi nhận đã có, không có thay đổi ảnh do AI ở lượt đính chính. Video demo và pseudocode PDF/báo cáo cuối được xử lý ở giai đoạn tương ứng trong plan.

````

## docs/progress.json

````text
{
  "current_phase": "2",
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
    "Review phase-02 pseudocode, contract 1.1 and synthetic integration results",
    "Commit/push phase-02 design after review"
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
    "api_calls_made": true,
    "dependencies_installed": true,
    "sut_seeded_or_reset": true,
    "test_cases_generated": 0,
    "test_cases_executed": 0,
    "ci_runs": 0,
    "original_sut_seeded_or_reset": false,
    "runtime_only": true
  },
  "phases": {
    "0": "COMMITTED_ON_ORIGIN",
    "1": "COMPLETED",
    "2": "READY_FOR_HUMAN_REVIEW",
    "3": "NOT_STARTED",
    "4": "NOT_STARTED",
    "5": "NOT_STARTED",
    "final_submission": "NOT_STARTED"
  },
  "course_reading": {
    "confirmed_by_student": true,
    "source_message_id": "M001100",
    "timestamp_utc": "2026-12-07T11:55:50.920Z"
  },
  "phase_00_review": {
    "approved": true,
    "source_message_id": "M001158",
    "timestamp_utc": "2026-12-07T12:02:18.065Z",
    "evidence": "docs/phase-00-review.json"
  },
  "phase_00_commit_authorization": {
    "executor": "AI",
    "delegated_by": "HUMAN",
    "scope": "Phase 0 documents only",
    "sha_source": "Git history; hash not embedded into the commit itself",
    "push": false
  },
  "phase_00_commit": {
    "sha": "729f896f7c8e43a1bb69b17db1c003e00aad330a",
    "present_on_origin": true,
    "evidence": "evidence/environment/phase-01-command-results.json"
  },
  "infrastructure_smoke": {
    "requests": 1,
    "assertions": 2,
    "failures": 0,
    "formal_test_cases_counted": 0,
    "evidence": "evidence/environment/smoke-summary.json"
  },
  "environment": {
    "base_url": "http://127.0.0.1:3000",
    "source_revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "verification": "evidence/environment/phase-01-verification.json",
    "private_environment": ".local/postman-environment.private.json",
    "postman_workspace_import": "OPTIONAL_NOT_REQUIRED_REPLACED_BY_CLI",
    "postman_cli_smoke": "PASSED_BY_AI_DELEGATION",
    "postman_cli_evidence": "evidence/environment/postman-cli-check.json"
  },
  "delegated_actions_completed": [
    {
      "task": "Verify phase-1 infrastructure collection/environment",
      "executor": "AI",
      "authorized_by_student": true,
      "method": "Postman CLI",
      "status": "PASSED",
      "evidence": "evidence/environment/postman-cli-check.json"
    }
  ],
  "phase_01_commit_authorization": {
    "executor": "AI",
    "delegated_by": "HUMAN",
    "scope": "Commit and push phase-01 baseline",
    "student_request": "oke, vậy commit và push cho giai đoạn 1 đi",
    "review_gate": "Student accepted handover and authorized commit/push",
    "delivery_verification": "Git history and origin/main; verify after push",
    "phase_2_started": false
  },
  "phase_01_commit": {
    "sha": "0e2cc379135656ae72286c65c06f1698ba98393f",
    "present_on_origin": true
  },
  "generator": {
    "contract_version": "1.1",
    "synthetic_design_cases": 10,
    "formal_hw06_cases_counted": 0,
    "api_execution": false,
    "evidence": "evidence/generator/synthetic-label-publish/manifest.json",
    "review_guide": "docs/phase-02-generator.md",
    "diagram_final_human": "PRESENT_VERIFIED_PNG_AND_EXCALIDRAW"
  }
}

````

## docs/requirements-checklist.md

````text
# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Ngày đối chiếu: 07/12/2026.

`Chưa thực hiện` không đồng nghĩa thiếu yêu cầu trong plan. Chỉ chuyển `Đạt` sau khi có artifact và bằng chứng tương ứng. `Có nền tảng` chưa phải hoàn tất yêu cầu. Các mục CI bên dưới ghi rõ phạm vi hai run mẫu theo quyết định của SV.

## Cách sử dụng

Đây là checklist **toàn bộ bài HW06**, không phải danh sách cần làm hết ở Giai đoạn 0. Đọc để kiểm tra kế hoạch có bỏ sót yêu cầu hoặc phân công sai; mỗi mục được cập nhật ở giai đoạn tương ứng khi có bằng chứng. Không đánh dấu hoàn thành các mục tương lai chỉ vì đã đọc checklist.

SV đã chốt bộ ba API và các quyết định trong [phạm vi Giai đoạn 0](phase-00-scope.md). Môi trường Giai đoạn 1 đã được kiểm chứng; SV đã yêu cầu AI commit/push mốc bàn giao. Giai đoạn 2 đã có pseudocode và kiểm tra giả lập, diagram hiện có đã được đối chiếu, đang chờ review. SV đã xác nhận đọc bài giảng API Testing; không cần xác nhận lại mục đó. Việc review checklist khác với human audit từng test case ở Giai đoạn 3.3.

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
| HW06-24 | Pseudocode của generator — §7, §14 | 2 — AI soạn, HUMAN review | Pseudocode .md/.py khớp thiết kế | Có docs/generator-pseudocode.md; chờ SV review |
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

````

## README.md

````text
# HW06 — API Testing

Sinh viên: **Võ Hữu Thắng — 23120355**. Lớp/khóa và deadline: sinh viên sẽ bổ sung sau.

## Trạng thái thực hiện

**Giai đoạn 2 — đã có pseudocode, contract 1.1 và kiểm tra tích hợp giả lập; diagram hiện có đã được đối chiếu; chờ sinh viên review phần bàn giao.** Giai đoạn 1 đã commit/push `0e2cc37`. Commit Giai đoạn 0 `729f896` đã có trên origin/main. Chưa sinh/chạy bộ test nghiệp vụ HW06.

| Pool | Tính năng | API mục tiêu |
|---|---|---|
| A | FR-04 Profile | `PUT /api/users/me` |
| B | FR-08 Checkout | `POST /api/checkout` |
| C | FR-15 Cập nhật sản phẩm | `PUT /api/products/:id` |

Sinh viên đã xác nhận bộ ba không trùng nhóm. Báo cáo HW02 chỉ được dùng để xác định tính năng/pool; HW06 thiết kế test mới từ SRS và API contract hiện tại.

## Tài liệu điều hướng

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
| Newman của bộ test nghiệp vụ / CI runs HW06 | Chưa chạy |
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

````

