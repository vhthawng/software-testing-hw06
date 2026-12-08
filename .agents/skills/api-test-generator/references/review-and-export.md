# AI review and export

## Review artifact quality

Không kết luận hành vi SUT khi chưa chạy.

| Check | Finding | Sửa ở đâu |
|---|---|---|
| Source/oracle | Assertion thiếu nguồn, sai scope, tự đặt status/limit/message | Requirement/model hoặc assertion |
| Model | Reduction sai, sequence đứt, guard sai, dialect sai | Skill phân tích |
| Coverage | Thiếu obligation, ID không resolve, assertion không kiểm chứng predicate | Model/matrix/test |
| Executability | Data sai rule/guard, thiếu fixture/auth/recipe, không kích hoạt variant | Candidate/setup/test |
| Independence | Thứ tự ngầm, không reset, cleanup phá fixture chung | Dependencies/setup/steps |
| Duplicates | Cùng mục đích/setup/sequence/assertions | Gộp case, giữ truy vết |
| Readiness | READY dù thiếu oracle/data | Status/gaps |
| Integrity | Summary/card/JSON khác nhau, actual/evidence giả, secrets trong file | Export |

Finding: `id, category, severity, affected_ids, evidence, recommended_action, status, resolution`. Severity là mức lỗi artifact, không là severity lỗ hổng SUT. Status OPEN/RESOLVED/DEFERRED; deferred có lý do, không coi đã sửa. Lưu version/history. Kiểm tra origin, human_review và revision_history theo contract; AI revision không ghi đè review của người dùng hoặc chuyển nguồn tác giả.

Validity của input/attempt, AI review status và execution status là ba trục riêng. Negative test tốt có validity INVALID nhưng execution Not Run. Không AI tự điền human audit labels như đã được người đánh giá.

## Export tối thiểu

- manifest.json: run/config/scope/sources, routes, versions, file list, completion/limitations.
- analysis.json và analysis/<module>.md: models, candidates, obligations, risks/oracles/gaps, handoffs, sources đọc thật.
- coverage-matrix.md: mọi nghĩa vụ và test links, trạng thái designed và summary tách loại.
- test-cases.json: canonical suite; test-cases.md: summary/cards theo contract, cùng một nguồn dữ liệu.
- review-report.md: findings, vòng sửa, phần chưa giải quyết, AI review status.
- unresolved-questions.md: gaps/conflicts/fixtures thiếu và IDs bị ảnh hưởng; không có ghi không có.
- audit-log.md: tasks/prompts, thời gian/model/tools nếu biết, output/artifact references và thay đổi; không bịa metadata hoặc reasoning nội bộ. Bản generation đầu lưu snapshots/initial-test-cases.json.

Đường dẫn báo phải tồn tại. Chưa chạy: actual null, execution Not Run, evidence/bugs rỗng. Case thiếu input/request/fixture là BLOCKED hoặc NEEDS_CLARIFICATION, không ép READY.

## Optional execution artifacts

Chỉ xuất khi formats được yêu cầu/configured; generation không là execution. Postman: Collection v2.1, environment mẫu, giữ thứ tự setup/sequences/cleanup và variable dependencies. Map oracle assertions thành checks; observations thu thập/log, không biến thành assertions luôn đúng.

Base URL/credentials/required headers lấy từ config/variables, không hardcode danh tính hoặc secret. Header chung áp dụng cả setup nếu scope yêu cầu. Exclusions cho BLOCKED/NEEDS_CLARIFICATION ghi manifest, không âm thầm xóa khỏi coverage.

Ghi validator/version/dialect/dependencies và limitation; không làm yếu schema để hợp tool. Không tuyên bố collection sẵn sàng chạy đầy đủ nếu thiếu dependencies. Không tạo CI runs/screenshots/reports hay bug evidence giả; execution/publish là tác vụ riêng.
