# Inter-skill data contract

Contract version `1.1`. Dùng JSON hoặc record tương đương trong phân tích; export JSON canonical theo cấu trúc dưới đây. Đây là contract ngữ nghĩa, không mặc định có runtime JSON Schema validator.

IDs là chuỗi duy nhất trong run, namespace theo operation/module; giữ ổn định khi sửa, giữ local IDs qua adapter. Mọi ID reference phải resolve. Không áp dụng dùng null/mảng rỗng, không giả tạo requirement/risk. Chuỗi dưới đây là tên field bắt buộc của record, giá trị theo mô tả.

## Analysis request

`contract_version, run_id, operation_ids, mode, sources, requirements, api_model, context, configuration, prior_analysis, feedback`.

- Mode `analysis_only/standalone`, orchestrator dùng analysis_only.
- Context chứa actors, nominal data, fixtures, setup/reset, environment và constraints.
- Configuration chứa scope/budget/coverage targets/N-switch/formats/headers/output path nếu có.
- Source: `id, location, version, locator, authority, read_status`.
- Requirement: `id, external_id, statement, source_ids, locator, certainty, rationale`; external_id null nếu nguồn không có mã, không gọi ID nội bộ là mã của nguồn. Certainty `explicit/derived/confirmed`, confirmed cần căn cứ xác nhận.
- API model gồm operation IDs, method/path, params theo vị trí, body/media types, auth, response variants, business rules, dependencies. Ghi unknown thay vì tự bù; không lưu secret thật.

## Analysis result

`module, operation_ids, applicability, model, candidates, obligations, risks, oracles, gaps, handoffs, sources_used, artifacts`.

Applicability có status/reason. Model riêng từng kỹ thuật: classes/boundaries; conditions/effects/rules/reduction mapping; states/events/guards/transitions/sequences; trust/permission checks; response variants/constraints.

Handoff: target module, source IDs, scope, rationale; orchestrator xử lý trong ngân sách, không để skill gọi nhau đệ quy. Artifacts chỉ liệt kê file thực sự được tạo.

### Coverage obligation

`id, local_id, operation_id, module, kind, predicate, source_ids, requirement_ids, risk_ids, oracle_ids, feasibility, disposition, rationale`.

- Kind: class, boundary_point, decision_rule, state, valid_transition, invalid_attempt, n_switch_sequence, security_check, response_variant, schema_constraint.
- Feasibility `FEASIBLE/INFEASIBLE/UNKNOWN`; disposition `IN_SCOPE/DEFERRED/NOT_APPLICABLE`. Đổi disposition cần lý do/history, không dùng để giảm mẫu số tùy ý.
- Predicate là điều cần kiểm tra; test chỉ liên kết coverage khi steps/assertions thực sự kiểm chứng predicate.

### Oracle, risk và gap

Oracle: `id, type, certainty, source_ids, locator, predicate, rationale, applicability_limits`. Type `SPEC/STANDARD/INVARIANT/OBSERVATION`. SPEC cần source; STANDARD cần điều khoản áp dụng; INVARIANT có lập luận độc lập; OBSERVATION nêu dữ liệu thu thập, không verdict.

Risk: `id, failure_mode, impact, likelihood, rationale, priority, disposition, requirement_ids, gap_ids`. Likelihood không biết dùng UNKNOWN.

Gap: `id, type, description, source_ids, affected_ids, question, status, resolution_source`. Type `SPEC_GAP/CONFLICT/MISSING_RESOURCE/METHOD_DECISION`; status OPEN/RESOLVED, resolved cần nguồn.

### Candidate

`id, operation_id, coverage_ids, design_basis, requirement_ids, risk_ids, preconditions, data, steps, assertions, cleanup, dependency_ids, readiness, gap_ids`.

Basis `SPEC/RISK/SPEC+RISK`; readiness `READY/NEEDS_CLARIFICATION/BLOCKED`. Candidate có thể chưa hoàn thiện data, phải đánh dấu thiếu; không chuyển thành test READY khi request chưa đủ. Assertions như canonical case.

## Canonical test case

| Field | Nội dung |
|---|---|
| id, title, operation_ids | ID duy nhất, mục tiêu, operations của chuỗi |
| design_basis, requirement_ids, risk_ids | Căn cứ chọn và truy vết |
| techniques, coverage_ids, candidate_ids | Kỹ thuật/nghĩa vụ và candidates gốc |
| validity | VALID/INVALID/UNKNOWN của input/attempt theo model; không là chất lượng test |
| preconditions, data, steps, cleanup | Tái lập được; steps có ID/order, method/path, auth/headers/body hoặc setup có căn cứ |
| assertions | Mỗi record: id, step_id, predicate, expected, observation, oracle_ids, coverage_ids |
| readiness, gap_ids | READY/NEEDS_CLARIFICATION/BLOCKED và phần còn mở |
| ai_review_status, review_finding_ids | PENDING/AI_REVIEW_PASSED/NEEDS_CLARIFICATION/UNRESOLVED_REVIEW_FINDINGS |
| origin, human_review, revision_history | Nguồn tạo ban đầu AI/HUMAN; review có bằng chứng của người đánh giá; lịch sử sửa chỉ nối thêm |
| actual, execution_status, evidence, bug_links | Chưa chạy: null, Not Run, [], [] |

Assertion OBSERVATION có expected=null và mô tả phép quan sát. Assertion có oracle có expected cụ thể/công thức/biến fixture tái lập. Không gộp observation chưa rõ vào verdict Pass của phần khác.

## Domain adapter và hiển thị

Map classes/candidates/boundaries của Domain thành obligations, giữ local IDs; risk register thành risks; oracle decisions thành oracles; matrix/test drafts thành candidates. Không yêu cầu Domain sinh bộ test lần hai hoặc sửa skill cũ để được điều phối.

Card/summary kế thừa [domain report template](../../domain-testing/references/report-template.md). Đổi Domain/Boundary thành Coverage References để chứa rule/transition/check/constraint IDs. Giữ oracle từng assertion và actual/status/cleanup. Đẳng thức thống kê chỉ Domain/BVA không áp dụng cho suite nhiều kỹ thuật; tổng suite là số IDs duy nhất.

## Provenance và review history

`origin` là `AI/HUMAN` của tác giả tạo mục tiêu test ban đầu, giữ nguyên khi người khác sửa. Human chỉnh test AI không chuyển origin thành HUMAN. Import 1.0 thiếu provenance phải ghi gap và tìm nguồn trước khi nâng sang 1.1, không tự điền tác giả.

`human_review = {verdict, reason, correction, source_ref}`. Chưa có review: tất cả null; verdict khi có bằng chứng là VALID/INVALID/INCOMPLETE. Không lấy ai_review_status làm human verdict. Giữ review nguyên văn khi AI sửa; review mới có nguồn được lưu thêm trong revision_history trước khi cập nhật review hiện hành.

`revision_history` là mảng append-only; mỗi thay đổi lưu version, author AI/HUMAN, source_ref, reason và changed_fields hoặc before/after reference. Giữ snapshot generation đầu. Mục tiêu test mới dùng ID mới; case retired giữ ID/lý do và truy vết, không xóa dấu vết. Không gộp case làm mất origin hoặc review riêng: dùng duplicate_of/related_ids hoặc lưu lineage đầy đủ.
