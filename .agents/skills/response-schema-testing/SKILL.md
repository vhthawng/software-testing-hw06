---
name: response-schema-testing
description: Thiết kế hoặc review assertions cho status, headers và response body theo API contract hoặc schema; phân biệt schema chính thức, ví dụ minh họa và cấu trúc quan sát.
---

# Response Schema Testing

Tạo nghĩa vụ kiểm tra response contract cho từng operation/variant. Chưa có kết quả chạy thật thì không kết luận API tuân thủ. Mặc định viết tiếng Việt.

## Đầu vào và nguồn

Nhận API contract/OpenAPI/JSON Schema hoặc đặc tả văn bản, version/dialect, operation scope và schema refs. Đọc [schema-rules.md](references/schema-rules.md) khi diễn giải constraints hoặc xuất validators.

JSON example không tự quy định mọi field required, cấm field thừa hoặc định nghĩa enum/nullability. Chỉ trích những ràng buộc được mô tả chắc chắn, ghi gaps cho phần còn lại. Không lấy response SUT làm schema đúng cho chính nó; schema suy từ sample chỉ là đề xuất chưa xác nhận.

## Quy trình

1. **Inventory variants.** Liệt kê operation, trigger/setup, status/range/default theo contract, media type, headers, body/schema ref; gồm success, error và empty body. Thiếu definition ghi gap, không tự đặt status.
2. **Resolve semantics.** Xác định OpenAPI version/JSON Schema dialect và validator capabilities. Resolve refs có kiểm soát; thiếu refs/vòng lặp không hỗ trợ phải báo, không bỏ constraints âm thầm. Không tự tải remote refs nếu môi trường không cho phép.
3. **Extract constraints.** ID `SC-*` gắn field path/predicate/nguồn: required, type, nullable, enum, bounds, items, object properties, combinators, extras khi được quy định. Phân biệt missing/null/empty; không siết contract bằng suy đoán.
4. **Candidates/assertions.** Chọn request/setup kích hoạt đúng variant. Gắn assertions vào response thật tương ứng operation/variant. Response mutants kiểm tra validator không là API test chứng minh server sinh lỗi.
5. **Review.** Kiểm tra dialect, reachability của variant, paths, assertion granularity và coverage. Business invariants liên field ghi riêng với nguồn; schema validation không thay kiểm thử logic.

## Output

Standalone: `analysis.md` gồm nguồn, variants, constraints, refs/dialect decisions, gaps, assertion plan và coverage; `test-cases.md` gồm summary/cards. Card có ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, variant/constraint IDs, preconditions, request/data, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug. Chưa chạy giữ `Not Run`.

Constraint table: `ID | Operation/variant | Response path | Predicate | Source/schema pointer | Oracle | Candidate/TC IDs`. Coverage tách variants và selected constraints; sample hợp lệ không chứng minh mọi response đúng. Constraint không kích hoạt được giữ lý do/gap, không âm thầm xóa khỏi mẫu số.

Với field optional, assertion có điều kiện phải ghi rõ điều kiện hiện diện và fixture để kiểm tra value. Field vắng mặt không vi phạm required, nhưng không chứng minh type/nullability đã được kiểm tra. Tách các tình huống absent/null/non-null khi phù hợp; không ép field phải xuất hiện và không báo coverage cho nhánh chưa thể kích hoạt.

Oracle types `SPEC/STANDARD/INVARIANT/OBSERVATION` có nguồn/lập luận độc lập. Unknown assertion chỉ quan sát, không gán Pass/Fail.

Khi orchestrator gọi, đọc contract được truyền; trả models, candidates, obligations, sources và gaps thay vì bộ test cuối trùng lặp. Nếu xuất assertion code, ghi validator/version/dialect/dependencies/limitations; không làm yếu schema để hợp tool. Human evaluation và API execution nằm ngoài thiết kế.
